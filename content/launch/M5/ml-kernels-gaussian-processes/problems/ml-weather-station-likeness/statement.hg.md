Ek mausam office ke paas `n` naye stations aur `m` purane stations hain. Har station `d` readings ki ek row hai. Har naye station $a$ aur har purane station $b$ ke liye office ko ek number chahiye jo bataye ki dono kitne milte julte hain. Do rule chalte hain:

$$\text{poly}: \quad k(a, b) = (\gamma \, a \cdot b + c)^{p}$$

$$\text{rbf}: \quad k(a, b) = \exp(-\gamma \|a - b\|^2)$$

Yahan $a \cdot b$ dot product hai, $\|a - b\|^2$ readings ke farq ke squares ka sum hai, aur $\gamma > 0$, $c \ge 0$ aur poora number $p$ diye hue hain.

**`likeness(A, B, kind, gamma, c, degree)` likho.** `A` float array hai, shape `(n, d)`, `B` ka shape `(m, d)` hai, `kind` shabd `poly` ya `rbf` hai, aur `degree` hi $p$ hai. Shape `(n, m)` ki table return karo: row `i`, column `j` mein `A[i]` aur `B[j]` ka comparison hai. `rbf` mein `c` aur `degree` ko ignore karo. Inputs ko mat badalna.

`rbf` value kabhi 1 se upar nahi hoti, aur office ke agle steps isi par tike hain: tumhari `rbf` table ki **koi bhi** value 1 se upar nahi honi chahiye, sabse chhoti rounding error se bhi nahi. Program aisi values ginta hai.

Table mein 7.5 million values ho sakti hain, isliye us par Python loop bahut dheema hai, aur saare `n × m × d` differences ka array 512 MB ki memory limit mein nahi aata.
