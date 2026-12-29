Diffusion batch ki har photo ka Min-SNR weight nikaalo, us model ke liye jo noise, saaf photo ya velocity predict karta hai.

**`fair_loss(T, shift, top, cap, kind, days, guess, truth)` likho.** `days` integer array `(N,)` hai; `guess` aur `truth` `(N, D)` hain.

**Schedule**, chhote shift $s$ (`shift`) ke saath, $t = 1, \ldots, T$ ke liye:

$$f(t) = \cos^2\left(\frac{t/T + s}{1 + s} \cdot \frac{\pi}{2}\right), \quad \beta_t = \min\left(1 - \frac{f(t)}{f(t-1)},\ \text{top}\right)$$

$\bar\alpha_t = (1-\beta_1)(1-\beta_2) \cdots (1-\beta_t)$, aur

$$\text{SNR}_t = \frac{\bar\alpha_t}{1 - \bar\alpha_t}$$

**Rule.** Ek photo ka loss $\min(\text{SNR}_t, \gamma)$ guna uske **saaf photo** guess ka mean squared error hai (uske `D` numbers par); $\gamma$ = `cap`. Batch loss `N` photos ka seedha mean hai.

Saaf photo $c$ aur noise $e$ ke saath $x = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$. `kind` batata hai `guess` aur `truth` mein kya hai: `0` noise $e$, `1` saaf $c$, `2` velocity $v = \sqrt{\bar\alpha_t}\, e - \sqrt{1 - \bar\alpha_t}\, c$. `x` nahi diya jaata. Wo weight nikaalo jisse har photo ka **isi form** wala mean squared error multiply karne par rule wala loss mile.

**`N` weights ka array aur batch loss return karo.** Inputs ko mat badalna.
