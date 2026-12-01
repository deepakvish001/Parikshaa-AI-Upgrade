The school computer lab has `n` benches in a row, and every bench has `m` power sockets. Ramesh bhaiya, the electrician, repairs the sockets of a bench **from the right end**. So on every bench, the sockets that work form one block at the right end, and the dead ones are on the left.

Write a bench as `m` numbers: `0` is a dead socket and `1` is a working one. Because of the way Ramesh bhaiya works, every row of the lab is **some 0s followed by some 1s**. A row can also be all 0s or all 1s.

Before the practical exam, the lab teacher wants to seat the biggest group at one bench. **Which bench has the most working sockets?**

Write the function `rowWithMostOnes(g)`. It gets one lab as a grid `g` with `n` rows and `m` columns, and returns the bench number, counting the benches **from 1**. The program around it reads `t` labs and prints one answer for each.

- If two or more benches share the most working sockets, return the **first** of them (the smallest bench number).
- If the lab has **no working socket at all**, return `-1`.
