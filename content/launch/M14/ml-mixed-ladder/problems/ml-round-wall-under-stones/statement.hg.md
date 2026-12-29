Bikhre pattharon mein circle dhundho: diye triples try karo, sabse zyada support wala circle rakho, phir refit karo.

**`find_wall(stones, triples, slack, widest)` likho.** `stones` `(n, 2)`, `triples` `(m, 3)`, stone numbers 0 se; dono whole numbers (centimetres).

Har triple ke teen pattharon se guzarne wala circle lo, centre $(a, b)$, radius $r$.

- Patthar ek seedhi line mein hon, ya do ek hi jagah: circle nahi, skip.
- `widest` se badi radius skip.
- Centre se doori $d$ wala patthar circle ko **support** karta hai jab $|d - r| \le$ `slack`.

Best circle ke sabse zyada supporters hain (tie: pehle aane wala triple). Uska triple bhool jao aur **saare supporters** $(x_j, y_j)$ par naya circle fit karo, wo $a$, $b$, $r$ jo ye minimise kare:

$$\sum_j \left((x_j - a)^2 + (y_j - b)^2 - r^2\right)^2$$

**Naye circle ke $a$, $b$, $r$ aur best circle ke supporters ki ginti return karo.** Saare triples skip hon to `0, 0, 0, 0`.

Coordinates origin se das lakh (a million) centimetre door ho sakte hain; jawab tab bhi `0.000002` tak exact ho, absolute ya relative.
