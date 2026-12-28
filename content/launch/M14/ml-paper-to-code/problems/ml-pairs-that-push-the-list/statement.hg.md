Ek search team behtar lists chahti hai, par list ki quality tabhi badalti hai jab do rows jagah badlein, isliye uska koi kaam ka slope nahi hai. Neeche ka section, jo is problem ke liye likha gaya hai, phir bhi slope banata hai. Text padhkar use banao.

### Setup

Data mein $Q$ queries hain. Har ek ki apni rows ki list hai, aur row $i$ ka grade $l_i$ (0 se 4, zyada matlab behtar) aur score $s_i$ hai. Queries kabhi nahi miltin: ranks, pairs ke sums aur quality sab ek hi query ke andar rehte hain.

### Method

**Ranks.** Query ki rows ko ghatte score mein lagao; scores barabar hon to jo row **input mein pehle** hai uska rank pehle. Ranks $r_i$ 1 se shuru hote hain. Row ka gain $G_i = 2^{l_i} - 1$ hai aur discount

$$D_i = \frac{1}{\log_2(1 + r_i)}$$

par $r_i > k$ ho to $D_i = 0$: sirf upar ki $k$ jagah ginti mein hain.

**Quality.** $\text{DCG} = \sum_i G_i \cdot D_i$, aur $Z$ wo sabse bada DCG hai jo in rows ka koi bhi kram de sakta hai, usi $k$ ke saath. Quality $\text{NDCG} = \text{DCG} / Z$ hai. Agar $Z = 0$ ho, to NDCG 1 hai aur neeche ke saare push aur bend 0 hain.

**Pairs.** Har wo pair lo jisme $l_i > l_j$ hai; barabar grade wale pairs chhod do. Agar dono rows abhi jagah badlein, to NDCG itna badlega:

$$\Delta_{ij} = \frac{|G_i - G_j| \cdot |D_i - D_j|}{Z}$$

Steepness $\sigma$ ke saath, maano

$$p_{ij} = \frac{1}{1 + e^{\sigma (s_i - s_j)}}$$

jo 1 ke paas hai jab behtar row $i$ bahut neeche padi ho. Pair row $i$ ko upar aur row $j$ ko neeche barabar maatra se dhakelta hai, aur dono mein barabar bend jodta hai:

$$\lambda_{ij} = \sigma \cdot p_{ij} \cdot \Delta_{ij}, \qquad w_{ij} = \sigma^2 \cdot p_{ij} \cdot (1 - p_{ij}) \cdot \Delta_{ij}$$

Row ka push $g_i$ uske pairs par $\lambda$ ka sum hai, jahan wo behtar row hai wahan plus aur jahan kharab hai wahan minus. Uska bend $h_i$ uske saare pairs par $w$ ka sum hai.

**Trees.** Har round mein ek tree ne har row ko, chahe kisi bhi query ki ho, $M$ leaves mein se ek mein daala hai. Leaf ki value uski rows par ye hai:

$$\text{value} = \frac{\sum g_i}{\sum h_i + \text{reg}}$$

aur har row ka score $\text{rate}$ guna apni leaf ki value se badhta hai. Khaali leaf ki value 0 hai. Agla round naye scores ke saath phir ranks se shuru hota hai.

### Kya report hota hai

Round 1 ke pushes aur bends; har round mein leaves ki values; queries par mean NDCG, round 1 se pehle aur har round ke baad.

**Teen functions likho.** `quality(scores, labels, k)` ek query par chalta hai aur $D$ (input ke order mein), $Z$ aur NDCG return karta hai. `pushes(scores, labels, k, sigma)` ek query par chalta hai aur $g$, $h$ aur NDCG return karta hai. `boost(scores, labels, sizes, leaves, M, k, sigma, rate, reg)` ko saari rows milti hain, ek query ke baad doosri, aur har query ki rows ki ginti `sizes` mein; `leaves` mein har round ki ek row hai jisme 0 se shuru leaf numbers hain. Wo round 1 ke $g$ aur $h$, `(rounds, M)` shape ki values aur `rounds + 1` mean NDCG return karta hai. Inputs ko mat badalna.
