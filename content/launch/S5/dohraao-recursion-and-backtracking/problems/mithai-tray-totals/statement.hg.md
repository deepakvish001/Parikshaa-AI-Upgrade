Diye gaye row aur column totals se match karne wali trays gino.

Tray me `r` rows aur `c` columns hain, aur **har slot me 1 se 9 pieces**. Har row aur column ka total diya hai. Trays alag hain agar kisi slot ka number alag ho.

**Har total se match karne wali trays ki ginti print karo.** Koi na ho (jaise row aur column totals ka jod same na ho) to `0`.

Jaise 2 × 2 tray, rows `3 4`, columns `4 3`:

```text
1 2        2 1
3 1        2 2
```

aur kuch nahi: 2.

Recursive `fill(cell)` likho jo slots row-by-row bhare (slot `cell` row `cell / c`, column `cell % c` me, 0 se) aur baaki bharne ke tareeke lautaye.

Tests me zyada se zyada `2 · 10^5` **partial trays** hain: row-by-row kisi slot tak bhari, khaali se poori tak, jinme har row aur column abhi bhi har khaali slot me 1 se 9 rakhkar total tak pahunch sake.
