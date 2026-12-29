Har gaon ki readings ka andaaza uske **`k` sabse paas wale stations ki readings ke mean** se lagao.

$N(v)$ in $k$ stations ka set hai aur $y_{ic}$ station $i$ ki reading $c$:

$$\hat y_{vc} = \frac{1}{k} \sum_{i \in N(v)} y_{ic}$$

Paas hona jagahon ke beech Euclidean doori se tay hota hai. Do stations barabar door hon to **chhota index** zyada paas mana jaata hai.

**`village_weather(S, Y, V, k)` likho.** `S` `(n, d)` shape mein stations ki jagahon ka integer array hai, `Y` `(n, p)` shape mein unki readings ka float array (rain, temperature wagairah), aur `V` `(m, d)` shape mein gaon ki jagahon ka integer array. **`(m, p)` shape ka array return karo**: har gaon ki row, har reading ka column. Inputs mat badalna.

Gaon aur station ke das lakh jode ho sakte hain, isliye NumPy se saare gaon par ek saath kaam karwao.
