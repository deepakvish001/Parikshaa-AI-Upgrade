$n$ shoppers ki clustering unke asli types se kitni milti hai, teen tareekon se score karo.

$c_{ij}$ banaye group $i$ mein asli type $j$ wale, $a_i$ banaye group $i$ ka size aur $b_j$ type $j$ ke shoppers.

**Rand index.** Shoppers ke har jode mein se wo hissa jis par dono grouping sehmat hain (dono saath rakhein, ya dono alag). Ek shopper ho to jawab 1.

**Purity.** Har banaye group ka naam uska sabse aam asli type:

$$\text{purity} = \frac{1}{n} \sum_i \max_j c_{ij}$$

**NMI**, natural logs; $c_{ij} = 0$ wale cells kuch nahi jodte:

$$I = \sum_{i,j} \frac{c_{ij}}{n} \log \frac{n \cdot c_{ij}}{a_i \cdot b_j}$$

$$H_a = -\sum_i \frac{a_i}{n} \log \frac{a_i}{n}, \quad H_b = -\sum_j \frac{b_j}{n} \log \frac{b_j}{n}$$

$$\text{NMI} = \frac{2 \cdot I}{H_a + H_b}$$

$H_a + H_b = 0$ ho (dono mein sab ek group mein) to NMI 1.

**`compare_groups(made, true)` likho.** Dono `n` lambai ke 1-D integer arrays hain. Label sirf naam hai: koi bhi poora number, negative bhi. **Rand index, purity aur NMI isi kram mein return karo.** Inputs mat badalna.
