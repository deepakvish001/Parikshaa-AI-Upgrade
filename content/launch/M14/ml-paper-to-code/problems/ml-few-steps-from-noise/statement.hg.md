Neeche diye sampler ko uske text se dobara banao. Wo pure noise se saaf points tak kuch hi steps mein chalta hai, aur steps barabar lambe nahi hain.

### Setup

Time $t$ (0 se 1) par ek saaf point $y$ badal kar $\alpha_t \cdot y + \sigma_t \cdot z$ ho chuka hota hai, jahan $z$ Gaussian noise hai. Do diye hue numbers $\beta_0 \le \beta_1$ ke saath:

$$\log \alpha_t = -\frac{\beta_1 - \beta_0}{4} \cdot t^2 - \frac{\beta_0}{2} \cdot t$$

$$\sigma_t = \sqrt{1 - \alpha_t^2}$$

$$\lambda_t = \log \frac{\alpha_t}{\sigma_t}$$

Log natural hain. $t$ badhne par $\lambda_t$ hamesha ghatta hai, isliye har $\lambda$ ka theek ek $t$ hota hai.

Yahan noise model bilkul sahi pata hai. Saaf data $K$ groups se aata hai jinke centres $\mu_k$ hain, weights $w_k$ (positive; sirf unka ratio maayne rakhta hai) aur ek hi saajha spread $s$. $v = \alpha_t^2 s^2 + \sigma_t^2$ ke saath, point $x$ par group $k$ ka hissa hai

$$p_k = \frac{w_k \cdot \exp(-\|x - \alpha_t \mu_k\|^2 / (2v))}{\sum_{j=1}^{K} w_j \cdot \exp(-\|x - \alpha_t \mu_j\|^2 / (2v))}$$

aur predicted noise hai

$$\hat{z}(x, t) = \frac{\sigma_t}{v} \cdot \sum_{k=1}^{K} p_k \cdot (x - \alpha_t \mu_k)$$

### Method

**Data prediction.** Solver noise ko seedha kabhi nahi lagata. Wo poochta hai ki ye noise kis saaf point ki baat kar raha hai:

$$g(x, t) = \frac{x - \sigma_t \cdot \hat{z}(x, t)}{\alpha_t}$$

**Times.** $t = 1$ par value $\lambda_a$ hai aur $t = t_{\text{end}}$ par $\lambda_b$. $i = 0, \dots, M$ ke liye $t_i$ wo time hai jiska $\lambda$ hai

$$\lambda_i = \lambda_a + (\lambda_b - \lambda_a) \cdot (i / M)^{\rho}$$

**Steps.** Safar ki shuruaat $x_0$ wahi diya hua noise hai, $t_0 = 1$ par; yahan se index steps ginta hai. $g_i = g(x_i, t_i)$, $h_i = \lambda_i - \lambda_{i-1}$ aur $r_i = h_{i-1} / h_i$ likho. $i = 1, \dots, M$ ke liye:

$$x_i = \frac{\sigma_i}{\sigma_{i-1}} \cdot x_{i-1} - \alpha_i \cdot (e^{-h_i} - 1) \cdot D_i$$

Pehle step ki koi history nahi: $D_1 = g_0$. Doosre step se ek purani prediction dobara kaam aati hai, isliye har step ab bhi model ko ek hi baar bulata hai:

$$D_i = (1 + \frac{1}{2 r_i}) \cdot g_{i-1} - \frac{1}{2 r_i} \cdot g_{i-2}$$

**Last step.** Step $M + 1$ $t_M$ se $t = 0$ tak jaata hai, jahan $\sigma = 0$ aur $\lambda$ infinite hai. Wahan $r$ ka koi matlab nahi, isliye is step ki bhi history nahi: wahi rule $D_{M+1} = g_M$ ke saath, apni limit mein.

### What is reported

Times $t_0, \dots, t_M$; $M + 1$ steps mein har ek ke baad saare points ke saare numbers ke squares ka mean; aakhri pehla point aur aakhri last point.

### Your task

**Chaar functions likho**, har ek baad wale mein kaam aata hai:

- `schedule(t, b0, b1)` $\alpha_t$, $\sigma_t$ aur $\lambda_t$ return karta hai.
- `times(M, b0, b1, t_end, rho)` $t_0, \dots, t_M$ return karta hai.
- `data_prediction(X, alpha, sigma, C, w, s)` `X` ki har row ke liye $g$ return karta hai; `C` ki rows centres hain.
- `sample(X, C, w, s, M, b0, b1, t_end, rho)` times, $M + 1$ means aur aakhri points return karta hai.

Aas paas ka program cases padhta hai aur report print karta hai.
