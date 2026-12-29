Batch ka softmax cross-entropy aur scores ke liye uska gradient nikaalo, bahut bade scores par bhi sahi.

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

Ek row ka loss $-\log p_y$ (natural log), $y$ sahi class. Batch ka loss $L$: `how` `"sum"` ho to rows ka jod, `"mean"` ho to mean.

**`loss_and_push(S, y, how)` likho.** `S` `(n, k)` shape ka float array, `y` `(n,)` shape ka integer array jisme classes `0` se `k - 1`. **$L$** (ek number) **aur `(n, k)` shape ka gradient return karo**:

$$\frac{\partial L}{\partial S_{rc}}$$

Scores size mein 10000 tak ho sakte hain; loss aur gradient sahi rehne chahiye. Inputs mat badalna.
