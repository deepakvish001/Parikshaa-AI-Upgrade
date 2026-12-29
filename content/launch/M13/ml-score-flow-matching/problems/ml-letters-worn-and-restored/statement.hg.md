Step-step karke kharaab hote akshar (discrete diffusion) ke liye model ka ek step peeche wala distribution aur uska KL loss nikaalo.

**`step_back(kind, betas, t, clean, worn, scores)` likho.** `betas` `(T,)`, `betas[0]` $\beta_1$ hai. `t`, `clean`, `worn` whole numbers `(n,)` hain: har akshar ka **apna** step `t` (1 se `T`). `scores` `(n, K)`.

Codes `0` se `K - 1` hain. Steps $1, \dots, T$ mein se step $s$ mein har akshar chance $\beta_s$ se hit hota hai, warna waisa hi. Hit par:

- `mix`: akshar saare `K` codes mein se barabar chance se ek ban jaata hai, khud bhi shaamil.
- `blank`: wo hamesha ke liye blank, code `K - 1`, ban jaata hai. Is type ke **clean** block mein blank nahi hota.

$c_s$ step $s$ ke baad ka code hai, $c_0$ saaf akshar. Ghise $c_t$ aur saaf akshar $i$ ke liye:

$$q_i(j) = P(c_{t-1} = j \mid c_t, \, c_0 = i)$$

Network ke scores $\ell_0, \dots, \ell_{K-1}$ saaf akshar ke liye hain. Jo $i$ $c_t$ ke peeche ho hi nahi sakta uska $\pi_i = 0$; baaki par softmax se $\pi_i$. Phir

$$p(j) = \sum_i \pi_i \, q_i(j)$$

$$L = \sum_j q_{c_0}(j) \, \log \frac{q_{c_0}(j)}{p(j)}$$

Natural log; $q_{c_0}(j) = 0$ wala term 0.

**`p` `(n, K)` aur losses `(n,)` return karo.** `p` ka koi chance 0 print ho sakta hai jabki loss aam number ho, jaise 900. Inputs ko mat badalna.
