Naye SMS ko `C` folders mein se ek mein daalo: `k` sabse paas wale stored messages vote karein, aur paas wale ka vote bhaari ho. SMS `d` counts ki row hai.

$r_i$ naye message se stored message $i$ ki Euclidean doori ho to uske vote ka weight hai

$$w_i = \frac{1}{r_i}, \qquad r_i = \sqrt{\sum_{j=1}^{d} (x_{ij} - q_j)^2}$$

Folder $c$ ka hissa use mila weight hai, bhaag $k$ voters ka kul weight.

- Voters sabse chhoti doori wali `k` rows hain. Do barabar door hon to **chhota row index** pehle.
- **Exact match:** ek ya zyada voters ki doori 0 ho to sirf wahi gine jaate hain, har ek weight 1. Baaki ka weight 0.
- Jawab sabse bade hisse wala folder hai. Zyada se zyada `1e-9` ke farak wale hisse barabar hain, tab **sabse chhota folder number**.

**`folder_shares(X, folder, q, k, C)` likho.** `X` `(n, d)` shape ka integer array hai, `folder` ki lambai `n`, values 0 se `C - 1`, `q` ki lambai `d`. **Chuna folder aur `C` hisson wala float array return karo**, jinka jod 1 hai. Bina voter wale folder ka hissa 0 hai. Inputs mat badalna.
