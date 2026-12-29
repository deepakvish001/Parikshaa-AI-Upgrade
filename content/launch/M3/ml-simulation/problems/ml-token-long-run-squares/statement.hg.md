Transition counts se long-run shares, goal tak ke expected steps aur expected return time lautao.

Token `n` squares par chalta hai. `counts[i][j]` batata hai ki wo $i$ se $j$ par kitni baar gaya:

$$P_{ij} = \frac{\text{counts}_{ij}}{\sum_{k} \text{counts}_{ik}}$$

Usi square par rehna allowed hai, aur har square se har doosre tak pahunch sakte hain.

- **Shares** $s_j$ ka jod 1 hai aur $s_j = \sum_i s_i P_{ij}$.
- **Steps:** har square $i$ se `goal` par pehli baar pahunchne tak ke mean moves (goal se 0).
- **Back:** goal se shuru karke dobara goal par aane tak ke mean moves. Pehla move gina jaata hai, aur goal se seedha goal 1 hai.

**`long_run(counts, goal)` likho.** `counts` `(n, n)` poore numbers ka array hai.

**`n` shares ka array, `n` average steps ka array aur `back` return karo.** Exact averages, simulation nahi. `counts` ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
