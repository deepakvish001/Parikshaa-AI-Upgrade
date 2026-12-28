Lakdi ke ek chhapai block par akshar hain jinke code `0` se `K - 1` tak hain. Block steps $1, \dots, T$ mein ghista hai. Step $s$ mein har akshar par, alag alag aur $\beta_s$ chance se, chot lagti hai; warna wo waisa hi rehta hai. Chot kya karti hai, ye block ke `kind` par hai:

- `mix`: akshar ki jagah saare `K` codes mein se barabar chance se chuna hua code aata hai, wo khud bhi ho sakta hai.
- `blank`: akshar code `K - 1` ban jaata hai, yaani khaali. Khaali hamesha khaali rehta hai. Is kind mein **saaf** block par khaali kabhi nahi hota.

$c_s$ ek akshar ka step $s$ ke baad ka code hai, to $c_0$ saaf akshar hai. Hum ghisa hua akshar $c_t$ dekhte hain aur ek step peeche jaana chahte hain. Agar pata hota ki saaf akshar $i$ hai, to sabse achha jawab ye exact chance hota

$$q_i(j) = P(c_{t-1} = j \mid c_t, \, c_0 = i)$$

Par network saaf akshar ke liye sirf scores $\ell_0, \dots, \ell_{K-1}$ deta hai. Pehle har wo $i$ kaat do jo is ghise akshar ka saaf akshar ho hi nahi sakta: aise $i$ ka chance $\pi_i = 0$ hai. Bache hue codes ke scores par softmax baaki $\pi_i$ deta hai. Tab model ka ek step peeche hai

$$p(j) = \sum_i \pi_i \, q_i(j)$$

Training mein asli saaf akshar $c_0$ pata hota hai, aur akshar ka loss hai

$$L = \sum_j q_{c_0}(j) \, \log \frac{q_{c_0}(j)}{p(j)}$$

natural logarithm ke saath; jis term mein $q_{c_0}(j) = 0$ ho wo 0 gini jaati hai.

**`step_back(kind, betas, t, clean, worn, scores)` likho.** `betas` ka shape `(T,)` hai aur `betas[0]` hi $\beta_1$ hai. Baaki `n` aksharon ka batch hai: `t`, `clean` aur `worn` whole numbers ke arrays hain, shape `(n,)`, har akshar ka **apna** step $1 \le t \le T$, aur `scores` ka shape `(n, K)` hai. `p` return karo, shape `(n, K)`, aur losses, shape `(n,)`.

Scores ek doosre se sainkdon door ho sakte hain, isliye `p` mein 0 aa sakta hai jabki loss phir bhi aam number ho, jaise 900. Jawab wahan bhi sahi hona chahiye. Inputs ko mat badalna.
