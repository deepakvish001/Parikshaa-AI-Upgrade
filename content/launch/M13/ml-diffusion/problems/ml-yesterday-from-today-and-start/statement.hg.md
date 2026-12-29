Saaf photo $x_0$ aur uska noisy roop $x_t$ diya ho to ek din pehle wale $x_{t-1}$ ka Gaussian distribution nikaalo.

**`yesterday(today, start, days, betas)` likho.** `today` ($x_t$) aur `start` ($x_0$) float arrays `(N, D)` hain, har row ek photo. `days` `(N,)`: har photo ka apna din 1 se `T` tak. `betas` `(T,)`, `betas[0]` din 1 ka.

Har din:

$$x_t = \sqrt{1 - \beta_t} \cdot x_{t-1} + \sqrt{\beta_t} \cdot \epsilon_t$$

jahan $\epsilon_t$ har number aur din ke liye naya normal noise hai (mean 0, variance 1). $x_0$ aur $x_t$ diye hone par $x_{t-1}$ ke har number ka **mean aur variance nikaalo**. Ek photo ke saare numbers ka variance same hai.

Din 1 par mean $x_0$ aur variance theek 0 hai.

**Safe log variance** (natural log):

- din 2 aur baad: variance ka log;
- din 1: wahi value jo inhi betas ke din 2 ki hai;
- `T` 1 ho to: $\log \beta_1$.

**Means `(N, D)`, variances `(N,)` aur safe log variances `(N,)` return karo.** Beta $10^{-12}$ jitna chhota ho sakta hai, jawab wahan bhi sahi hone chahiye.
