Ek bus station har announcement ko aasaan words mein dobara bolta hai. `the coach departs shortly` aur `our bus leaves soon` mein ek bhi word common nahi, par yaatriyon ne unhe lagbhag ek jaisa bataya. Hum word vectors se ek score banate hain jo ye dekh sake, aur phir jaanchte hain ki wo yaatriyon ke marks ke saath chalta hai ya nahi.

$V$ words hain, 0 se numbered, aur word $w$ ka vector `vectors[w]` hai, lambai $d$. Texts ki $M$ jodiyan hain: ek original aur ek aasaan version, dono word numbers ki lists.

**Samaanta.** Do words ke liye $s(u, v)$ unke vectors ka cosine hai (dot product, dono lambaiyon se divide). Cosine negative ho, ya koi ek vector poora zero ho, to $s(u, v) = 0$; zero vector ke khud ke saath bhi yahi hai.

**Wazan.** Aam words kam gine jaane chahiye. Maan lo $D_w$ un **originals** ki ginti hai jinmein word $w$ hai, har original ek hi baar gina jaata hai chahe word usmein kitni bhi baar ho. Natural logarithm ke saath,

$$g_w = \log \frac{M + 1}{D_w + 1}$$

**Ek jodi ka score.** Maan lo $x$ original hai aur $y$ aasaan version. Har word doosri taraf apna sabse achha saathi dhoondta hai; ek saathi kai baar use ho sakta hai, aur word ki har copy gini jaati hai.

$$R = \frac{\sum_{u \in x} g_u \cdot \max_{v \in y} s(u, v)}{\sum_{u \in x} g_u}, \quad P = \frac{\sum_{v \in y} g_v \cdot \max_{u \in x} s(u, v)}{\sum_{v \in y} g_v}, \quad F = \frac{2 P R}{P + R}$$

Agar line ke neeche ke wazan ka jod 0 ho, to **usi fraction** ke upar aur neeche dono mein har word ka wazan 1 lo, yaani wo seedha mean ban jaata hai. Agar $y$ khaali ho ya $P + R = 0$ ho, to $F = 0$.

**Logon se jaanch.** `human[i]` jodi $i$ ke liye yaatriyon ka mark hai. $F$ values aur marks ka Pearson correlation return karo:

$$\rho = \frac{\sum_i (F_i - \bar{F})(h_i - \bar{h})}{\sqrt{\sum_i (F_i - \bar{F})^2} \cdot \sqrt{\sum_i (h_i - \bar{h})^2}}$$

jahan bar ka matlab jodiyon par mean hai. Agar sabse bade aur sabse chhote $F$ ka farq $10^{-9}$ se kam ho, ya saare marks barabar hon, to $\rho = 0$.

**`meaning_scores(vectors, originals, simples, human)` likho.** `vectors` shape `(V, d)` ka array hai, `originals` aur `simples` $M$ integer arrays ki lists hain, aur `human` shape `(M,)` ka array. $M$ values $F$ ka array, aur $\rho$ return karo. Inputs ko mat badalna.
