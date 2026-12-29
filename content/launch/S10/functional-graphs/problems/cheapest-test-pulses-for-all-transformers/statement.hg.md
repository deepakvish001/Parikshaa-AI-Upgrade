Test pulses kahan se shuru karein ki har transformer sabse kam kharche me test ho jaaye.

- `n` transformers, `1` se `n`. Transformer `i` ki theek ek outgoing line hai, `to[i]` tak (khud tak bhi ho sakti hai).
- `i` se pulse shuru karne ka kharcha `cost[i]` rupaye. Wo `i`, phir `to[i]`, phir `to[to[i]]` test karti hai aur hamesha chalti hai.
- Kitni bhi pulses shuru kar sakte ho.

**Har transformer ko sabse kam total kharche me test karo. Kitni pulses shuru ki aur total kharcha batao.**

Function `cheapestPulses(n, to, cost)` likho (Python aur C me: `cheapest_pulses`) jo ye do numbers lautaye.
