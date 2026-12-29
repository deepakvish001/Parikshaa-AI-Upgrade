`order_costs(A, c, items, counts)` ko theek karo taaki costs sahi hon aur bhaari kaam har order ke liye dobara na ho.

`n` items aur kaam karne ke `n` tareeke hain. Tareeke $j$ ka ek ghanta item $i$ ke $A_{ij}$ piece banata hai (negative matlab wo unhe kha jaata hai) aur $c_j$ rupees lagta hai. Order har item ke $b_i$ piece maangta hai, aur ghante $x_j$ se theek wahi banna chahiye:

$$\sum_{j=0}^{n-1} A_{ij} \cdot x_j = b_i \qquad \text{cost} = \sum_{j=0}^{n-1} c_j \cdot x_j$$

Ghante fraction ya negative ho sakte hain. `A` har order ke liye hamesha theek ek plan deta hai.

Ready program ki do shikayatein hain: do items par bhi cost thodi galat aur sau items par kai rupees galat; aur teen orders turant aate hain, par 150 items wale 30000 orders bahut der lete hain, jabki `A` aur `c` sabke liye same hain.

**`order_costs(A, c, items, counts)` theek karo.** `A` `n × n` float array hai aur `c` ki lambai `n`. `items` aur `counts` `k × m` integer arrays hain, har order ki ek row: order `r` har `s` ke liye item `items[r, s]` ke `counts[r, s]` piece maangta hai. Ek order me item do baar aa sakta hai; uske piece jud jaate hain.

**`k` costs wala 1-D array return karo, round kiye bina.** Inputs ko mat badalna. Poora NumPy allowed hai, `np.linalg` bhi.

Aas paas ka program cases padhta hai aur results print karta hai.
