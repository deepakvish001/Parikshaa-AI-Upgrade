Word-context counts ki table ko PPMI values me badlo, jo batati hain ki kaunsi jodiyan **sirf kismat se hone wali ginti se zyada** milti hain.

`C` `(W, K)` shape ki counts table hai. $C_{ij}$ batata hai ki shabd $i$ context $j$ ke paas kitni baar dikha. $N$ saare cells ka sum, $R_i$ row $i$ ka sum aur $S_j$ column $j$ ka sum ho. Tab

$$P(i, j) = \frac{C_{ij}}{N} \qquad P(i) = \frac{R_i}{N}$$

Contexts ke shares diye power $\alpha$ se thode barabar kiye jaate hain:

$$P_\alpha(j) = \frac{S_j^{\alpha}}{\sum_k S_k^{\alpha}}$$

Sum saare contexts $k$ par chalta hai. Cell ki value dikhi hui cheez ko kismat wali cheez se compare karti hai, aur negative value 0 ban jaati hai:

$$M_{ij} = \max\left(0, \log_2 \frac{P(i, j)}{P(i) \, P_\alpha(j)}\right)$$

Logarithm ka base 2 hai. Count 0 wale cell ki value 0 hai, chahe uski poori row ya column 0 ho. Saare counts 0 hon to poora result 0 hai.

**`company_table(C, alpha)` likho.** `C` whole number array hai aur `alpha` float. `C` ki shape ka float array $M$ return karo. `C` ko mat badalna. Result me koi infinite value ya not-a-number nahi aana chahiye.
