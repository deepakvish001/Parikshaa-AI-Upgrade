Har point `(x, y)` par ek mast hai jahan `0 ≤ x < n` aur `0 ≤ y < m`. **`q` fields me se har ek ke liye wo wires gino jo theek `k` masts se guzarte hain, modulo `1000000007`.** Aisa koi wire na ho to jawab `0` hai.

- **Wire** do alag masts ko jodne wala seedha segment hai.
- Wire `{P, Q}` aur `{Q, P}` ek hi hai.
- Wo har us mast se **guzarta** hai jo uske dono ends ke strictly beech me hai.

Ek field ke liye function `countWires(n, m, k)` likho (Python aur C me: `count_wires`).
