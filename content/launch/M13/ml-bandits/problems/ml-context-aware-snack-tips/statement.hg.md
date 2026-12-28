Ek colony mein delivery robot har darwaze par `K` snacks mein se ek suggest karta hai. Darwaze $t$ par use ghar ke baare mein `d` numbers pata hain, vector $x_t$ (bachche, shaam hai ya nahi, kitna teekha pasand hai, ...). Ghar ki rating ek kaagaz ki slip par aati hai, aur slips **late** aati hain.

**Ek snack ke baare mein use kya pata hai.** Wo darwaze lo jahan snack $a$ suggest hua **aur jinki slip aa chuki hai**. Unke vectors $x_i$ aur ratings $r_i$ se

$$V_a = \rho I + \sum_i x_i x_i^\top, \quad q_a = \sum_i r_i x_i, \quad \theta_a = V_a^{-1} q_a$$

Yahan $I$ `d` by `d` identity matrix hai aur $\rho$ `ridge` hai, ek positive number. Bina slip wale snack ka $V_a = \rho I$ aur $q_a = 0$ hai.

**Darwaze $t$ par choice.** Har snack ko ye score milta hai

$$U_a = \theta_a^\top x_t + \alpha \sqrt{x_t^\top V_a^{-1} x_t}$$

aur robot sabse bade score wala snack suggest karta hai. Jin scores mein `1e-9` tak ka farq ho wo barabar hain, aur tab **sabse chhote number** wala snack jeetta hai.

**Late slips.** Darwazon ke number 1, 2, 3, ... hain. Darwaze $t$ par chunne se pehle robot ke paas theek darwaze $1$ se $t - 1 - \text{lag}$ tak ki slips hain. `lag = 0` ho to pehle ki saari hain. Jab tak slip na aaye, us darwaze se **na** $V$ badalta hai **na** $q$. Aakhri darwaze ke baad saari bachi hui slips aa jaati hain.

**`tip_run(X, ratings, alpha, ridge, lag)` likho.** `X` ka shape `(T, d)` hai aur `ratings` ka `(T, K)`: `ratings[t, a]` wo hai jo ghar snack `a` ke baare mein kehta. Robot sirf suggest kiye hue snack ki rating dekhta hai. Har darwaze ka snack return karo, **0 se gin kar**, aur shape `(K, d)` ka array jisme saari slips aane ke baad ke $\theta_a$ hain. Function ke aas paas ka program snacks mein 1 jodta hai aur print karta hai.
