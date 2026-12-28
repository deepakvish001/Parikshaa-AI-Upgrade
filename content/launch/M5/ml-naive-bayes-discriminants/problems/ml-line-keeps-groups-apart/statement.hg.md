Tumhare paas `n` rows hain, har ek mein `d` numbers, aur row `i` group `group[i]` ki hai, jo 0 se `K - 1` tak hai. Har row ke liye tum sirf **ek** number rakh sakte ho: direction $w$ wali line par uski parchhai $w^\top x$. Achhi direction groups ki parchhaiyon ko door door rakhti hai, jabki ek group ke andar ki parchhaiyan paas rehti hain.

Maano $n_k$ group $k$ ka size hai, $\mu_k$ uski mean row aur $\mu$ **saari** rows ka mean. Do matrices in do ichchhaon ko naapte hain:

$$B = \sum_{k} n_k (\mu_k - \mu)(\mu_k - \mu)^\top$$

$$A = r \cdot I + \sum_{k} \sum_{i \in k} (x_i - \mu_k)(x_i - \mu_k)^\top$$

Yahan $i \in k$ ka matlab group $k$ ki rows hai, $I$ identity matrix hai, aur $r > 0$ (`ridge`) ek chhota number hai jo $A$ ko invertible rakhta hai, chahe rows numbers se kam hon. Direction ki quality ye hai

$$J(w) = \frac{w^\top B w}{w^\top A w}$$

**`best_line(X, group, K, ridge)` likho.** Sabse bade $J(w)$ wali direction $w$ dhoondho. Teen cheezein return karo:

- `w`, jiski length 1 ho, aur sign aisa ki sabse bade absolute value wali entry **positive** ho;
- `J(w)`;
- group means ki `K` parchhaiyan, $w^\top \mu_k$, group 0 se `K - 1` tak.

Sums ko kisi ginti se divide mat karna, aur inputs ko mat badalna. Jawab hamesha saaf hai. Agar $v$ jawab hai, to $w^\top A v = 0$ wali har doosri direction $w$ sabse bade $J$ ke 0.9 guna tak hi pahunchti hai. Aur ulte sign wali koi entry sabse bade absolute value ke 0.1 percent ke andar nahi aati.
