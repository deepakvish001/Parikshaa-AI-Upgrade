Nashik ka ek vyapari har shaam kal ke pyaaz ka price guess karta hai. Season ke ant mein use jaanna hai ki guess kitne achhe the. Din $i$ ka asli price $y_i$ hai, guess $p_i$ hai, aur kul $n$ din hain. Use chaar numbers chahiye:

$$\text{MAE} = \frac{1}{n} \sum_{i} |p_i - y_i|$$

$$\text{MSE} = \frac{1}{n} \sum_{i} (p_i - y_i)^2$$

$$\text{RMSE} = \sqrt{\text{MSE}}$$

$$R^2 = 1 - \frac{\sum_{i} (p_i - y_i)^2}{\sum_{i} (y_i - \bar{y})^2}$$

Yahan $\bar{y}$ asli prices ka mean hai. $R^2$ guesses ko us insaan se compare karta hai jo har din $\bar{y}$ bolta hai: 1 matlab perfect, 0 matlab us insaan se behtar nahi, aur ye **0 se neeche** bhi ja sakta hai.

Agar saare asli prices barabar hon, to fraction ke neeche 0 aata hai. Tab $R^2$ `1.0` hai jab har guess bilkul sahi ho, warna `0.0`.

**`four_errors(truth, guess)` likho.** Dono poore rupayon ke 1-D arrays hain, dtype `int32`, jaise mandi ki file unhe rakhti hai. MAE, MSE, RMSE aur $R^2$ isi order mein return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
