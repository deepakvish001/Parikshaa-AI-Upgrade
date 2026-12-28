Ek studio purani photos theek karne ke liye model train karta hai. Har training photo apne din `t` tak kharab ki jaati hai, aur kam noise wale aasaan din mushkil dinon ko daba dete hain. Studio ko sab dinon ke liye ek barabar ka niyam chahiye.

**Schedule.** Kul `T` din hain. Chhote shift $s$ (`shift`) ke saath

$$f(t) = \cos^2\left(\frac{t/T + s}{1 + s} \cdot \frac{\pi}{2}\right), \quad \beta_t = \min\left(1 - \frac{f(t)}{f(t-1)},\ \text{top}\right)$$

jahan $t = 1, \ldots, T$. Din $t$ par saaf photo ka bacha hua share $\bar\alpha_t = (1-\beta_1)(1-\beta_2) \cdots (1-\beta_t)$ hai. Us din ka signal-to-noise ratio ye hai:

$$\text{SNR}_t = \frac{\bar\alpha_t}{1 - \bar\alpha_t}$$

**Niyam.** Ek photo ka loss uske **saaf photo** wale andaze ke mean squared error ka $\min(\text{SNR}_t, \gamma)$ guna hai; $\gamma$ yaani `cap`. Mean photo ke `D` numbers par hai. Batch ka loss uski `N` photos par seedha mean hai.

Par model kisi aur roop mein bhi jawab de sakta hai. $c$ saaf photo hai aur $e$ noise, to kharab photo $x = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$ hai, aur `kind` batata hai ki model kiska andaza lagata hai: `0` noise $e$, `1` saaf photo $c$, `2` velocity $v = \sqrt{\bar\alpha_t}\, e - \sqrt{1 - \bar\alpha_t}\, c$. $x$ pata hota hai, isliye aisa har andaza saaf photo ka bhi andaza hai. Aapko sirf **`kind` wale roop mein** andaze aur sahi values milte hain, `x` nahi. Har photo ka wo weight nikaalo jisse is roop ke mean squared error ko guna karne par loss wahi aaye jo niyam mein hai.

**`fair_loss(T, shift, top, cap, kind, days, guess, truth)` likho.** `days` `(N,)` shape ka integer array hai; `guess` aur `truth` ka shape `(N, D)` hai. `N` weights ka array aur batch ka loss return karo. Inputs ko mat badalna.
