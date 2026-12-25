Himachal ke ek orchard me `m` pits ki `n` rows hain. Nursery `k` kism ke paudhe bechti hai, aur har kism ke paudhe kaafi hain. Har pit me ek paudha lagta hai.

Row me ya column me side by side do pits **neighbours** hain. Neighbours ki har jodi ke liye maalik ne ek sign likha hai.

- `=` matlab dono paudhe ek hi kism ke hone chahiye.
- `!` matlab dono paudhe alag kism ke hone chahiye.
- `.` matlab is jodi ke liye koi niyam nahi hai.

**Orchard lagane ke wo tarike gino jo saare signs maante hain, modulo `10^9 + 7`.** Do tarike alag hain jab kisi pit me alag kism lagti hai. Saari kismein ek doosre se alag hain, aur ek tarike me kitni bhi kam ya zyada kismein aa sakti hain.

Function `plantingWays(n, m, k, right, down)` likho (Python aur C me: `planting_ways`) jo ye ginti lautaye. `right[i][j]` row `i` ke pits `j` aur `j + 1` ke beech ka sign hai, aur `down[i][j]` row `i` ke pit `j` aur row `i + 1` ke pit `j` ke beech ka sign hai.
