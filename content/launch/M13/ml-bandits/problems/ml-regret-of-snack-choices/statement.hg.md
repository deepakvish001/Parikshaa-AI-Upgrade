School ke mele mein `k` snacks bikte hain. Snack `a` **average mein** `means[a]` khushi ke points deta hai. Koi ek plate us average se achhi ya kharab nikal sakti hai: wo hissa kismat hai. Plate negative khushi bhi de sakti hai.

Meenu ne ek ke baad ek `n` plates khayi aur log rakha: kaunsa snack chuna, aur us plate ne kitne points diye. Ab school ko asli averages pata hain aur use Meenu ke **faislon** ko number dena hai, uski kismat ko nahi.

Ek pick ka **regret** hai mele ke sabse achhe snack ka average minus chune hue snack ka average. Sabse achha snack wo hai jiska asli average sabse bada hai, chahe Meenu ne use kabhi chakha hi na ho. $\mu_a$ snack $a$ ka average hai aur $a_i$ pick number $i$:

$$R_t = \sum_{i=1}^{t} \left( \max_a \mu_a - \mu_{a_i} \right)$$

**`regret_log(means, picks, rewards)` likho.** Teeno 1-D arrays hain; `picks` snacks ko 0 se ginta hai. `n` lambai ke do arrays return karo: har plate ke baad ka kul regret $R_t$, aur ab tak ka per plate regret, $R_t / t$. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
