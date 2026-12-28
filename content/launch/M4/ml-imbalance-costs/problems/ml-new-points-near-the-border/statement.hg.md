Akola ka ek cotton office paudhe naapta hai: har paudha `d` whole numbers ki ek row hai. Kam paudhe bimar hain (label 1), zyada healthy hain (label 0). Office ko aur bimar rows chahiye, par sirf wahan jahan bimar aur healthy paudhe milte hain.

Do rows ka distance $\sum_j (a_j - b_j)^2$ hai. Do rows barabar door hon to **chhote index** wali paas maani jaati hai. Koi row **khud ki neighbour kabhi nahi** hoti, par bilkul unhi numbers wali doosri row ho sakti hai.

**Step 1, seeds.** Har bimar row ke liye **saari** doosri rows mein se `k` sabse paas wali lo, aur maano unmein se $c$ healthy hain. Row **seed** hai jab unmein se kam se kam aadhi, par saari nahi, healthy hon: $2c \ge k$ aur $c < k$.

**Step 2, nayi rows.** Seeds ko badhte index mein likho aur unpar ghoomte raho: nayi row number $j$ (0 se) seed number $j \bmod (\text{number of seeds})$ leti hai. Maano $q = \min(k, \text{sick rows} - 1)$. Seed ki `q` sabse paas wali **doosri bimar rows** mein se, paas wali pehle aur 0 se gini hui, number $\text{pick}_j \bmod q$ lo. Seed $x$, wo partner $y$ aur $g = \text{gap}_j$ ho to nayi row hai

$$x + \frac{g}{100}\,(y - x)$$

Partner koi bhi bimar row ho sakti hai, seed ho ya na ho.

**`border_points(rows, sick, k, pick, gap)` likho.** `rows` ka shape `(n, d)` hai, `sick` mein 0 aur 1 hain, `pick` aur `gap` ki length `m` hai. Seeds ke indices ka array aur nayi rows return karo, shape `(m, d)`. Agar koi seed nahi hai to koi nayi row nahi: shape `(0, d)`. Inputs ko mat badalna. Ek case mein 10000 rows ho sakti hain, jinmein 500 bimar, isliye function tez hona chahiye.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
