Nikaalo ki digit string ke do tukde kitne lambe ho sakte hain aur shift ke baad bhi match karein.

- `s` digits ki string hai.
- **Shift** har digit me wahi number `k` (`0` se `9`) jodta hai aur har jod ka sirf aakhri digit rakhta hai. `k = 3` ho to `8 9 0` ban jaata hai `1 2 3`.
- Position `a` par `L` length ka stretch matlab digits `s[a..a+L-1]`. Barabar length ke do stretch **match** karte hain agar koi `k` pehle ko doosre me badal de.

`q` sawaalon me se har `(a, b)` ke liye **sabse bada `L` batao jiske liye `a` aur `b` se shuru hone wale `L` length ke dono stretch `s` ke andar hon aur match karein.** Positions `1` se shuru hoti hain. Stretches overlap kar sakte hain.

Function `longestSame(s, queries)` likho (Python aur C me: `longest_same`) jo jawab order me lautaye.
