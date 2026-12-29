Word vectors se batao ki har text pair ka matlab kitna paas hai, phir scores ko logon ke marks se correlation se check karo. `the coach departs shortly` aur `our bus leaves soon` me ek bhi shabd common nahi, par passengers ne unhe lagbhag ek jaisa mana.

0 se numbered $V$ shabd hain, aur shabd $w$ ka vector `vectors[w]` length $d$ ka hai. Texts ke $M$ pairs hain: ek original aur ek aasaan version, dono word numbers ki lists.

**Likeness.** Do shabdon ke liye $s(u, v)$ unke vectors ka cosine hai (dot product bhaag dono lengths). Cosine negative ho, ya koi vector poora zeros ho, to $s(u, v) = 0$; zero vector ka apne saath bhi yahi.

**Weights.** Aam shabd kam gine jaayein. $D_w$ un **originals** ki ginti hai jinme shabd $w$ hai, har original ek baar, shabd usme kitni bhi baar ho. Natural logarithm ke saath,

$$g_w = \log \frac{M + 1}{D_w + 1}$$

**Pair ka score.** $x$ original hai aur $y$ aasaan version. Har shabd doosri taraf apna sabse achha partner dhoondta hai; partner kai baar use ho sakta hai, aur shabd ki har copy gini jaati hai.

$$R = \frac{\sum_{u \in x} g_u \cdot \max_{v \in y} s(u, v)}{\sum_{u \in x} g_u}, \quad P = \frac{\sum_{v \in y} g_v \cdot \max_{u \in x} s(u, v)}{\sum_{v \in y} g_v}, \quad F = \frac{2 P R}{P + R}$$

Kisi line ke neeche wale weights ka sum 0 ho, to **us fraction** me upar neeche har shabd ka weight 1 lo, yaani saada mean. $y$ khaali ho ya $P + R = 0$, to $F = 0$.

**Logon se check.** `human[i]` pair $i$ ke liye passengers ka mark hai. $F$ values aur marks ka Pearson correlation return karo:

$$\rho = \frac{\sum_i (F_i - \bar{F})(h_i - \bar{h})}{\sqrt{\sum_i (F_i - \bar{F})^2} \cdot \sqrt{\sum_i (h_i - \bar{h})^2}}$$

jahan bar pairs par mean hai. Sabse bade aur sabse chhote $F$ ka farak $10^{-9}$ se kam ho, ya saare marks barabar hon, to $\rho = 0$.

**`meaning_scores(vectors, originals, simples, human)` likho.** `vectors` `(V, d)` shape ka array hai, `originals` aur `simples` $M$ integer arrays ki lists hain, aur `human` `(M,)` shape ka array. $M$ values $F$ ka array aur $\rho$ return karo. Inputs ko mat badalna.
