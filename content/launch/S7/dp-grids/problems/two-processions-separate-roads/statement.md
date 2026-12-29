Choose two grid paths from the top-left to the bottom-right that share no cell in between, so that their total is as large as possible.

The grid has `n` rows and `m` columns of crossings. Each crossing has a number of rupees: positive is a **donation** received there, negative is a **fee** paid there.

- **Two** processions start together at the top-left crossing and end at the bottom-right crossing.
- Each moves only **right** or **down**.
- The two routes must **not share any crossing** except the start and the end.
- A procession takes the number of every crossing on its route. The numbers at the start and at the end are counted **only once** in total.

**Print the largest possible total of all these numbers.** It can be negative.

Write the function `bestDonations(boxes)` (in Python and C: `best_donations`) that returns it.
