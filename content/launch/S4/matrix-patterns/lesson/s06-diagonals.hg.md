Rows ko `i` aur columns ko `j` se number karo. Phir:

- `\` diagonal par (neeche aur right ki taraf), `i - j` same rehta hai.
- `/` diagonal par (neeche aur left ki taraf), `i + j` same rehta hai.

n × m grid me har tarah ke n + m - 1 diagonals hote hain. `i + j` 0 se n + m - 2 tak jaata hai. `i - j` -(m - 1) se n - 1 tak jaata hai, to index ki tarah use karne ke liye m - 1 jodo.

Isse 3 jaldi wale tools milte hain:

1. **Har diagonal ka sum:** ek pass, `sum[i + j] += a[i][j]` ya `sum[i - j + m - 1] += a[i][j]` ke saath.
2. **Same diagonal?** Cells `(r1, c1)` aur `(r2, c2)` ek diagonal share karti hain jab `r1 + c1 == r2 + c2` ya `r1 - c1 == r2 - c2` ho. Chess ka bishop inhi lines par chalta hai.
3. **Zig-zag kram:** `/` diagonals par d = 0, 1, 2 aur aage ke liye chalo. Har d ke liye rows `max(0, d - (m - 1))` se `min(d, n - 1)` tak jaati hain, aur `j = d - i`. Even d par upar jao aur odd d par neeche.

Nagpur ka ek chess club 3 × 4 practice board banata hai, squares row by row 1 se 12 tak numbered. Neeche ka program zig-zag kram `1 2 5 9 6 3 4 7 10 11 8 12` print karta hai. Phir har tarah ke saare 6 diagonals ke sums print karta hai. Main diagonal, `i - j = 0`, me 1, 6 aur 11 hain: sum 18. Aakhir me ye bishops ke 2 jode jaanchta hai.

> **Note:** Row bounds `max(0, ...)` aur `min(..., n - 1)` `j = d - i` ko grid ke andar rakhte hain. Inke bina jo grid square nahi hai wo apne kinare ke paar padhta hai.
