Nayi bimar-paudha rows banao, par sirf wahan jahan bimar (label 1) aur swasth (label 0) paudhe milte hain. Har paudha `d` poore numbers ki ek row hai.

Do rows ki doori $\sum_j (a_j - b_j)^2$ hai. Do rows barabar door hon to **chhota index** zyada paas mana jaata hai. Row **kabhi apni neighbour nahi** hoti, par bilkul same numbers wali doosri row ho sakti hai.

**Step 1, seeds.** Har bimar row ke liye **saari** doosri rows mein se `k` sabse paas wali lo, aur unme $c$ swasth hon. Row **seed** hai jab unme kam se kam aadhi, par saari nahi, swasth hon: $2c \ge k$ aur $c < k$.

**Step 2, nayi rows.** Seeds ko badhte index mein likho aur gol ghoomo: nayi row number $j$ (0 se) seed number $j \bmod (\text{number of seeds})$ use karti hai. $q = \min(k, \text{sick rows} - 1)$ lo. Seed ki `q` sabse paas wali **doosri bimar rows** mein, paas wali pehle aur 0 se gini hui, number $\text{pick}_j \bmod q$ lo. Seed $x$, partner $y$ aur $g = \text{gap}_j$ ke saath nayi row hai

$$x + \frac{g}{100}\,(y - x)$$

Partner koi bhi bimar row ho sakti hai, seed ho ya na ho.

**`border_points(rows, sick, k, pick, gap)` likho.** `rows` ka shape `(n, d)` hai, `sick` mein 0 aur 1, `pick` aur `gap` ki lambai `m`. **Seed indices ka array aur nayi rows return karo**, shape `(m, d)`. Koi seed na ho to koi nayi row nahi: shape `(0, d)`. Inputs mat badalna. Case mein 10000 rows aur unme 500 bimar ho sakti hain, isliye function tez hona chahiye.
