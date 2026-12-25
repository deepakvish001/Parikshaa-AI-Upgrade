Ek data hall ko upar se dekho. Usme ek glass ka cold-air enclosure hai. Uska floor shape `n` corners wala **convex polygon** hai.

Team `q` cable runs plan karti hai. Har run point `(x1, y1)` se point `(x2, y2)` tak ek seedha segment hai.

**Har run ke liye batao ki segment aur enclosure ka kam se kam ek point common hai ya nahi.** Enclosure me uska andar ka hissa aur deewarein dono aate hain. To sirf ek corner ko chhoone wala run bhi gina jaata hai, aur poori tarah andar wala run bhi.

Function `cableHits(corners, runs)` likho (Python aur C me: `cable_hits`) jo har run ka ek jawab lautaye, haan ke liye `1` aur na ke liye `0`.
