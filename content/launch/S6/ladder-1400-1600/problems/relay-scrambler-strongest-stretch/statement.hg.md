**Tower 2 se `n` tak har tower `v` ke liye uske stretches me sabse badi power batao.**

- Tower `1` main station hai. Baaki har tower `i` pehle wale tower `p[i]` se juda hai, aur us link ka number `m[i]` hai.
- Tower `v` ka **stretch** `v` se shuru hokar tower `1` ki taraf upar jaata hai. Usme kam se kam `1` aur zyada se zyada `L` links hote hain.
- Uski **power** uske links ke numbers ka XOR hai, jaise signal `signal = signal XOR m[i]` se badalta hai.

`bestStretch(n, L, parent, mask)` likho (Python aur C me: `best_stretch`) jo ye values lautaye.
