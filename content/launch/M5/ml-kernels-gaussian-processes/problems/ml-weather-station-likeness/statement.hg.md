`n` naye aur `m` purane stations ke beech likeness ki table banao, har station `d` readings ki row, do mein se ek rule se:

$$\text{poly}: \quad k(a, b) = (\gamma \, a \cdot b + c)^{p}$$

$$\text{rbf}: \quad k(a, b) = \exp(-\gamma \|a - b\|^2)$$

$a \cdot b$ dot product hai, $\|a - b\|^2$ squared farkon ka jod, aur $\gamma > 0$, $c \ge 0$ aur poora number $p$ diye hain.

**`likeness(A, B, kind, gamma, c, degree)` likho.** `A` `(n, d)` shape ka float array hai, `B` `(m, d)` ka, `kind` `poly` ya `rbf`, aur `degree` $p$ hai. **`(n, m)` table return karo**: row `i`, column `j` `A[i]` ko `B[j]` se compare karta hai. `rbf` mein `c` aur `degree` ignore karo. Inputs mat badalna.

Tumhari `rbf` table ki **koi** value 1 se upar nahi honi chahiye, sabse chhoti rounding error se bhi nahi. Program aisi values ginta hai.

Table mein 7.5 million values ho sakti hain, isliye Python loop bahut slow hai, aur saare `n × m × d` differences ka array 512 MB memory limit mein nahi aata.
