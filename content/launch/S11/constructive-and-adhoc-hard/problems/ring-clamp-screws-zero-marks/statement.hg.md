Gol frame ke har screw ko nishaan `0` par sabse kam turns me lao, ya batao ki ye nahi ho sakta.

- `n` screws ring me hain: `i` aur `i+1` padosi, aur `n` aur `1` bhi.
- Har dial par `0, 1, ..., m−1` nishaan hain; screw `i` abhi `a_i` dikhata hai.
- **Ek turn do padosi screws ko ek-ek nishaan aage ghumata hai.** `m−1` ke baad `0`.

Har jodi kitni baar ghumani hai batao: jodi `i` screws `i` aur `i+1`, jodi `n` screws `n` aur `1`. Koi bhi sabse achha jawab chalega.

Function `screwTurns(n, m, a)` likho (Python aur C me: `screw_turns`). **`n` ginti return karo, ya na ho sake to empty list (C me: `NULL`).**
