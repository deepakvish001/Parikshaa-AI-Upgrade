Snack picks ke log aur har snack ke true average se har pick ke baad ka regret nikaalo.

**`regret_log(means, picks, rewards)` likho.** Teeno 1-D arrays hain. `means[a]` snack `a` ki true average khushi hai, `picks` chune gaye snacks (0 se), aur `rewards` har plate ke points (negative bhi ho sakte hain).

Ek pick ka regret = best true average minus chune snack ka true average. Ye choice ko jaanchta hai, ek plate ki kismat ko nahi. Best snack gina jaata hai chahe kabhi chuna na ho. $\mu_a$ snack $a$ ka average aur $a_i$ pick number $i$ ho to:

$$R_t = \sum_{i=1}^{t} \left( \max_a \mu_a - \mu_{a_i} \right)$$

**Length `n` ke do arrays return karo**: har plate ke baad total regret $R_t$, aur ab tak ka per plate regret, $R_t / t$. Inputs ko mat badalna.
