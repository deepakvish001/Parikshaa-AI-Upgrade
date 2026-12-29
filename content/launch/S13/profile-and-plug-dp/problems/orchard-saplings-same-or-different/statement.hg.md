**Saare signs maante hue orchard lagane ke tareeke gino, modulo `10^9 + 7`.** `m` pits ki `n` rows hain aur `k` kism ke paudhe, har ek kaafi. Har pit me ek paudha.

Row ya column me bagal wale pits **neighbours** hain, har pair ka ek sign:

- `=`: same kism;
- `!`: alag kism;
- `.`: koi niyam nahi.

Kisi pit me alag kism ho to tareeke alag. Ek tareeke me kitni bhi kismein aa sakti hain.

`plantingWays(n, m, k, right, down)` likho (Python aur C me: `planting_ways`) jo ye ginti lautaye. `right[i][j]` row `i` ke pits `j` aur `j + 1` ke beech ka sign, `down[i][j]` row `i` ke pit `j` aur row `i + 1` ke pit `j` ke beech ka.
