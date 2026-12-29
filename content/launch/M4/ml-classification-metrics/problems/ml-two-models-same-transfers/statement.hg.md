Same transfers par scored do models ke AUC compare karo, standard error aur z-score ke saath.

$m$ frauds aur $n$ sahi transfers hain. Ek model ke liye har ek ko 0 se 1 me **jagah** milti hai:

- fraud: **kam** score wale sahi transfers ka share;
- sahi: **zyada** score wale frauds ka share;
- tie aadha gina jaata hai.

Frauds ki mean jagah $\text{AUC}$ hai. $F$ $m$ fraud jagah pairs (A, B) ki $2 \times 2$ covariance, divisor $m - 1$, aur $H$ $n$ sahi pairs ki, divisor $n - 1$:

$$S = \frac{F}{m} + \frac{H}{n} \qquad v = S_{AA} + S_{BB} - 2 S_{AB} \qquad se = \sqrt{v} \qquad z = \frac{AUC_A - AUC_B}{se}$$

$v$ 0 ho to $z = 0$. Tests me $v$ theek 0 ya kam se kam $10^{-9}$ hai, to $10^{-12}$ se chhota 0 maano.

**`compare_models(a, b, fraud)` likho.** `a`, `b` 1-D integer score arrays, `fraud` 0 ya 1.

**$AUC_A$, $AUC_B$, $se$, $z$ return karo.** Inputs ko mat badalna. 50,000 transfers par har fraud-sahi pair nahi dekh sakte. Aas paas ka program cases padhta hai aur results print karta hai.
