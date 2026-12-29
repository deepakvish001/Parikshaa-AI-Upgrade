You get `t` labs. A lab is a grid with `n` rows (benches) and `m` columns (sockets). `1` is a working socket and `0` is a dead one. In **every row** the 0s come first and then the 1s. A row can also be all 0s or all 1s. **Which bench has the most working sockets?**

Write the function `rowWithMostOnes(g)`. It gets one lab as a grid `g` with `n` rows and `m` columns, and returns the bench number, counting the benches **from 1**. The program around it reads `t` labs and prints one answer for each.

- If two or more benches share the most working sockets, return the **first** of them (the smallest bench number).
- If the lab has **no working socket at all**, return `-1`.
