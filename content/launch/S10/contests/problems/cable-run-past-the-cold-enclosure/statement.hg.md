`q` seedhe segments me se har ek ke liye batao ki uska `n` corners wale **convex polygon** se kam se kam ek point common hai ya nahi.

- Polygon ek enclosure ka floor hai. Har segment point `(x1, y1)` se point `(x2, y2)` tak ek cable run hai.
- Polygon me uska andar ka hissa aur deewarein dono aate hain. To sirf ek corner ko chhoone wala run bhi gina jaata hai, aur poori tarah andar wala run bhi.

Function `cableHits(corners, runs)` likho (Python aur C me: `cable_hits`) jo har run ka ek jawab lautaye, haan ke liye `1` aur na ke liye `0`.
