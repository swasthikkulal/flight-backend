const mongoose = require("mongoose");

const Location = new mongoose.Schema(
  {
    source: { type: String, required: true },
    destination: { type: String, required: true },
  },
  { collection: "location-data" }
);

const model = mongoose.model("LocationData", Location);

module.exports = model;
