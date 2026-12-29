`n` diye ek circle par hain, 1 se `n` tak clockwise numbered, aur diya `i` ki brightness `b[i]` hai. Diya `n` ke baad phir diya 1 aata hai. Diya `s` ka **arc** clockwise lagaatar `k` diye hain: `s, s + 1, ..., s + k - 1`, `n` ke aage ghoom kar.

**Har start `s` (1 se `n`) ke liye uske arc ke sabse roshan diye ki brightness print karo.**

`arcMax(b, k)` function likho (Python aur C me: `arc_max`). Ye `n` values ki list lautaata hai: entry `s` (0-based) diya `s + 1` se shuru arc ki sabse badi brightness hai.
