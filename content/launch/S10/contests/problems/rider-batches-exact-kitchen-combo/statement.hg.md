Orders ki list ko batches me aise kaato ki profit sabse bada ho.

- `n` orders aane ke kram me hain. Order `i` kitchen `c[i]` banata hai.
- **Batch** padosi orders ka group hai. Har order theek ek batch me hai, aur batch me zyada se zyada `L` orders.
- Kitchen batch me **combo** deta hai agar us batch ke **theek `k`** orders uske hon. Kam ya zyada par kuch nahi.
- Har combo `R` rupaye kamata hai, aur har batch ka kharcha `F` rupaye hai. Wahi kitchen kai batches me combo de sakta hai.

**Sabse bada total profit (combo ka paisa minus batch kharche) lautao.** Ye negative ho sakta hai.

Function `bestProfit(n, k, L, R, F, c)` likho (Python aur C me: `best_profit`).
