Ek town me `n` junctions aur `m` two-way roads hain. Ambulance second `0` par junction `1` se chalti hai aur use junction `n` wale hospital pahunchna hai.

Ek road chalne me `len` seconds lagte hain. Uske dono siron par signal hai. Dono second `0` se wahi cycle dohraate hain: **`g` seconds green, phir `r` seconds red**. To road me second `x` par tabhi ghus sakte ho jab `x mod (g + r) < g`. Andar ghusne ke baad ambulance bina ruke chalti hai. Junction par wo jitna chahe ruk sakti hai.

**Sabse pehla second batao jab wo junction `n` pahunchti hai,** ya `-1` agar pahunch hi nahi sakti. Function `earliestArrival(n, u, v, len, g, r)` likho (Python aur C me: `earliest_arrival`).
