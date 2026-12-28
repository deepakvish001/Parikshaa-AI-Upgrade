Bahut si recipe books se humein pata hai ki har shabd har **context shabd** ke paas kitni baar dikha. Seedhi ginti dhokha deti hai: "namak" har cheez ke paas hota hai. Humein jaanna hai ki kaunse do shabd **sirf ittefaq se zyada** milte hain.

`C` ginti ki table hai, shape `(W, K)`. $C_{ij}$ batata hai ki shabd $i$ context $j$ ke paas kitni baar dikha. Maano $N$ saare cells ka sum hai, $R_i$ row $i$ ka sum aur $S_j$ column $j$ ka sum. Tab

$$P(i, j) = \frac{C_{ij}}{N} \qquad P(i) = \frac{R_i}{N}$$

Contexts ke shares ek diye hue power $\alpha$ se thode aur barabar kiye jaate hain:

$$P_\alpha(j) = \frac{S_j^{\alpha}}{\sum_k S_k^{\alpha}}$$

Sum saare contexts $k$ par chalta hai. Cell ki value dekhe hue ko ittefaq se milati hai, aur negative value 0 ban jaati hai:

$$M_{ij} = \max\left(0, \log_2 \frac{P(i, j)}{P(i) \, P_\alpha(j)}\right)$$

Logarithm ka base 2 hai. Jis cell ki ginti 0 hai uski value 0 hai, tab bhi jab uski poori row ya column 0 ho. Agar saari ginti 0 ho, to poora result 0 hai.

**`company_table(C, alpha)` likho.** `C` whole number array hai aur `alpha` float. `C` ki hi shape ka float array $M$ return karo. `C` ko mat badalna. Result mein koi infinite value ya not-a-number nahi aana chahiye.
