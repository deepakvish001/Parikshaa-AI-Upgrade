Rozana price guesses ke chaar error measures nikaalo. Din $i$ par asli price $y_i$, guess $p_i$, aur $n$ din hain.

$$\text{MAE} = \frac{1}{n} \sum_{i} |p_i - y_i|$$

$$\text{MSE} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

$$\text{RMSE} = \sqrt{\text{MSE}}$$

$$R^2 = 1 - \frac{\sum_{i} (p_i - y_i)^2}{\sum_{i} (y_i - \bar{y})^2}$$

$\bar{y}$ asli prices ka mean hai. $R^2$ guesses ko us insaan se compare karta hai jo har din $\bar{y}$ bolta hai: 1 perfect hai, 0 us insaan se behtar nahi, aur ye **0 se neeche** bhi ja sakta hai.

Saare asli prices barabar hon to fraction ke neeche 0 hai. Tab har guess bilkul sahi ho to $R^2$ `1.0` hai, warna `0.0`.

**`four_errors(truth, guess)` likho.** Dono poore rupees ke `int32` dtype wale 1-D arrays hain. **MAE, MSE, RMSE aur $R^2$ isi kram mein return karo.** Inputs mat badalna.
