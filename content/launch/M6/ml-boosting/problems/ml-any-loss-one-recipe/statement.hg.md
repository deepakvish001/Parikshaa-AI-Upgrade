Ek boosting round ke liye har row ka negative gradient aur har leaf ka best step nikaalo, paanch losses ke liye.

Row $i$ ka asli jawab $y_i$ aur abhi ka guess $F_i$ hai; rows pehle se leaves mein hain. $d_i = y_i - F_i$ ke saath ek row ka loss:

- `squared`: $\frac{1}{2} d^2$
- `absolute`: $|d|$
- `pinball`, `p` percent ke saath: $d \ge 0$ par $\frac{p}{100} d$, aur $d < 0$ par $(1 - \frac{p}{100}) \cdot (-d)$
- `huber`, $\delta$ = `p`: $|d| \le \delta$ par $\frac{1}{2} d^2$, bada ho to $\delta (|d| - \frac{\delta}{2})$
- `logistic`, $y$ 0 ya 1: $\log(1 + e^{F}) - y F$, natural log

**`one_round(kind, p, y, F, leaf, L)` likho. Do float arrays return karo.**

1. Har row ka **pull**:

$$r_i = -\frac{\partial\, \text{loss}(y_i, F_i)}{\partial F_i}$$

Kone par (`absolute` aur `pinball` mein $d = 0$) pull 0 hai.

2. Har leaf `0` se `L - 1` ka **step** $v$, jo uski saari rows ke $F$ mein judta hai:

- `squared`, `absolute`, `pinball`: wo $v$ jisse guess $F_i + v$ hone par leaf ka total loss sabse chhota ho. Jab poora hissa barabar achha ho to `absolute` mein uska **beech** aur `pinball` mein **sabse chhoti** value lo.
- `huber`: $m$ leaf ka best `absolute` step ho, to $v = m$ + $d_i - m$ ka mean, har ek pehle $-\delta$ aur $\delta$ ke beech kaata hua.
- `logistic`: $q_i = \frac{1}{1 + e^{-F_i}}$ ke saath,

$$v = \frac{\sum r_i}{\sum q_i (1 - q_i)}$$

aur neeche wala jod $10^{-12}$ se kam ho to $v = 0$.

Bina rows wale leaf ka step 0. `leaf` mein har row ka leaf number, `L` leaves ki ginti. Inputs mat badalna.
