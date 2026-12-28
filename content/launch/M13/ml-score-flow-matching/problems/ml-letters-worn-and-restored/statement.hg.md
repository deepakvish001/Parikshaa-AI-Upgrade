Ek chhapai block par akshar hain jinke code `0` se `K - 1` tak hain. Wo steps $1, \dots, T$ mein ghista hai. Step $s$ mein har akshar par, alag alag, $\beta_s$ chance se chot lagti hai; warna wo waisa hi rehta hai. Chot kya karti hai, ye `kind` par hai:

- `mix`: akshar saare `K` codes mein se barabar chance se chuna code ban jaata hai, wo khud bhi ho sakta hai.
- `blank`: akshar hamesha ke liye khaali ban jaata hai, yaani code `K - 1`. Is kind ke **saaf** block par khaali nahi hota.

Step $s$ ke baad akshar ka code $c_s$ hai; $c_0$ saaf akshar hai. Ghise akshar $c_t$ se humein ek step pehle ka code chahiye. Agar saaf akshar $i$ hai, to exact chances ye hain

$$q_i(j) = P(c_{t-1} = j \mid c_t, \, c_0 = i)$$

Network saaf akshar ke liye sirf scores $\ell_0, \dots, \ell_{K-1}$ deta hai. Jo $i$ is $c_t$ ka saaf akshar ho hi nahi sakta, uska $\pi_i = 0$ hai. Baaki codes ke scores par softmax unke chances $\pi_i$ deta hai. Model ka ek step peeche, aur asli $c_0$ ke saamne uska loss, ye hain

$$p(j) = \sum_i \pi_i \, q_i(j)$$

$$L = \sum_j q_{c_0}(j) \, \log \frac{q_{c_0}(j)}{p(j)}$$

Logarithm natural hai; jis term mein $q_{c_0}(j) = 0$ ho wo 0 gini jaati hai.

**`step_back(kind, betas, t, clean, worn, scores)` likho.** `betas` ka shape `(T,)` hai, aur `betas[0]` hi $\beta_1$ hai. Whole numbers `t`, `clean` aur `worn` ka shape `(n,)` hai: har akshar ka **apna** step `t` hai, 1 se `T` tak. `scores` ka shape `(n, K)` hai. `p` return karo, shape `(n, K)`, aur losses, shape `(n,)`.

`p` ka koi chance 0 chhap sakta hai jabki loss aam number ho, jaise 900. Inputs ko mat badalna.
