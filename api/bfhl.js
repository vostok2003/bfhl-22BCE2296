// api/bfhl.js

module.exports = (req, res) => {
  if (req.method === "GET") {
    return res.status(200).json({ message: "API is running..." });
  }

  if (req.method === "POST") {
    try {
      const data = req.body.data;

      if (!data || !Array.isArray(data)) {
        return res
          .status(400)
          .json({ is_success: false, message: "Invalid input" });
      }

      let odd_numbers = [];
      let even_numbers = [];
      let alphabets = [];
      let special_characters = [];
      let sum = 0;

      data.forEach((item) => {
        if (!isNaN(item)) {
          let num = parseInt(item);
          sum += num;
          if (num % 2 === 0) {
            even_numbers.push(item.toString());
          } else {
            odd_numbers.push(item.toString());
          }
        } else if (/^[a-zA-Z]+$/.test(item)) {
          alphabets.push(item.toUpperCase());
        } else {
          special_characters.push(item);
        }
      });

      let concat_string = alphabets
        .slice()
        .reverse()
        .join("")
        .split("")
        .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
        .join("");

      res.status(200).json({
        is_success: true,
        user_id: "harshit_17112003",
        email: "harshitgumber420@gmail.com",
        roll_number: "22BCE2296",
        odd_numbers,
        even_numbers,
        alphabets,
        special_characters,
        sum: sum.toString(),
        concat_string,
      });
    } catch (err) {
      res.status(500).json({ is_success: false, message: err.message });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
};
