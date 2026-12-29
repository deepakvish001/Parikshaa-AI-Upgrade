LinUCB chalao: har darwaze par ghar ke `d` features se `K` snacks mein se ek suggest karo, aur ratings **der se** aati hain.

**`tip_run(X, ratings, alpha, ridge, lag)` likho.** `X` ka shape `(T, d)` hai: darwaze $t$ ka vector $x_t$. `ratings` ka shape `(T, K)`: `ratings[t, a]` wo hai jo wo ghar snack `a` ke baare mein bolta. Sirf suggest kiye snack ki rating dikhti hai.

Snack $a$ ke liye, un darwazon par jahan wo suggest hua **aur jinki rating aa chuki hai**:

$$V_a = \rho I + \sum_i x_i x_i^\top, \quad q_a = \sum_i r_i x_i, \quad \theta_a = V_a^{-1} q_a$$

$I$, `d` by `d` identity hai, $\rho$ = `ridge` > 0. Koi rating na ho to $V_a = \rho I$ aur $q_a = 0$.

Darwaze $t$ par har snack ko milta hai

$$U_a = \theta_a^\top x_t + \alpha \sqrt{x_t^\top V_a^{-1} x_t}$$

aur sabse bada jeetta hai. `1e-9` ke andar wale scores barabar hain; tab **sabse chhota snack number** jeetta hai.

**Der se ratings.** Darwaze 1, 2, 3, … numbered hain. Darwaze $t$ par chunne se pehle tumhare paas theek darwazon $1$ se $t - 1 - \text{lag}$ tak ki ratings hain (`lag = 0` par saare pehle wale). Tab tak us darwaze se **na** $V$ badalta hai **na** $q$. Aakhri darwaze ke baad saari bachi ratings aa jaati hain.

Har darwaze ka snack (**0 se gina**), aur shape `(K, d)` ka array **return karo** jisme saari ratings aane ke baad har $\theta_a$ ho.
