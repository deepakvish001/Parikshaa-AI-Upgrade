**Rassiyon ke wo blocks `(L, R)` gino jinke liye dono toliyan khush hon.**

- `n` tree houses aur `m` rassiyan hain, rassiyan ek row me numbered hain. Rassi `i` houses `u[i]` aur `v[i]` ko jod sakti hai.
- Pehli toli row ka ek **block** leti hai: number `L` se number `R` tak ki saari rassiyan, jahan `1 ≤ L ≤ R ≤ m`. Doosri toli ko **baaki saari rassiyan** milti hain.
- Har toli apni rassiyan houses ke beech alag time par baandhti hai.
- Toli khush hoti hai agar sirf apni rassiyon se wo har house se har doosre house tak ja sake.

Function `countBlocks(n, ropes)` likho (Python aur C me: `count_blocks`) jo ginti lautaye. `ropes[i]` rassi `i + 1` ke do houses hain.
