const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use(express.json());

// 🔗 Replace this with your Discord webhook URL
const DISCORD_WEBHOOK = "YOUR_DISCORD_WEBHOOK_URL_HERE";

app.post("/donation", async (req, res) => {
  const { donor, receiver, amount } = req.body;

  console.log(`Received donation: ${donor} → ${receiver} (${amount})`);

  const embed = {
    title: `${donor} donated 💸 ${amount.toLocaleString()} to ${receiver}`,
    color: 0x9b59b6,
    timestamp: new Date(),
    footer: { text: "PLS DONATE Tracker" }
  };

  try {
    await fetch(DISCORD_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embeds: [embed] })
    });

    res.status(200).send("Donation sent to Discord!");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error sending donation.");
  }
});

app.get("/", (req, res) => res.send("✅ Donation server is running."));
app.listen(10000, () => console.log("🚀 Server online on port 10000"));

