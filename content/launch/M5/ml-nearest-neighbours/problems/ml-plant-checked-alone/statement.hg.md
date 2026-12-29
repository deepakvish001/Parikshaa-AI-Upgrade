Aisa nearest-record classifier theek karo jo har measurement ko **records mein uske standard deviation** se scale karta hai. Paudha $q$ aur record $x_i$ ke liye:

$$r_i = \sqrt{\sum_{j:\ s_j > 0} \left(\frac{q_j - x_{ij}}{s_j}\right)^2}, \qquad s_j = \sqrt{\frac{1}{n} \sum_{i=1}^{n} (x_{ij} - \bar x_j)^2}$$

$\bar x_j$ `n` records par measurement $j$ ka mean hai aur $s_j$ uska standard deviation (`n` se bhaag). $s_j = 0$ wala measurement chhod diya jaata hai.

Program bina error ke chalta hai, par:

- **Akela** check kiya paudha, size kuch bhi ho, ek hi naam paata hai.
- Wahi paudha alag-alag doosre paudhon ke saath check karo to **alag naam** paata hai.

**`name_plants(X, name, Q)` theek karo.** `X` `(n, d)` shape ka integer array hai, `name` ki lambai `n`, aur `Q` `(m, d)` shape ka integer array jisme naam paane wale `m` paudhe hain. Har paudhe ke liye **sabse paas wale record ka naam aur doori $r$ return karo**, `m` lambai ke do arrays mein. Zyada se zyada `1e-9` ke farak wali dooriyan barabar hain: tab **sabse chhote index** wala record naam deta hai. Har measurement chhoot jaaye to saari dooriyan 0 hain. Inputs mat badalna.
