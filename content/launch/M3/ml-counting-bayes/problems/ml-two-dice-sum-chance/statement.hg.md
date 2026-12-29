`a` aur `b` faces wale do dice ka sum `s` ya zyada hone ka chance lautao.

Pehla die 1 se `a`, doosra 1 se `b` dikhata hai, saare faces barabar aur independent. **Outcome** ek pair hai; $a \cdot b$ outcomes barabar likely hain, to

$$P(E) = \frac{\text{number of outcomes in } E}{\text{number of all outcomes}}$$

**`reach_chance(a, b, s)` likho.** Teen poore numbers.

**Sum `s` ya zyada hone ka chance, 0 se 1 tak, return karo.**

Pairs jagah se gine jaate hain: (2, 5) aur (5, 2) alag outcomes hain. `s` itna chhota ho ki har pair pahunche to jawab 1; koi na pahunche to 0. Aas paas ka program cases padhta hai aur results print karta hai.
