Compare the AUCs of two models scored on the same transfers, with a standard error and z-score.

There are $m$ frauds and $n$ honest transfers. For one model, each gets a **place** from 0 to 1, where 1, the highest, is best:

- fraud: the share of honest with a **lower** score;
- honest: the share of frauds with a **higher** score;
- ties count one half.

The mean place of the frauds is the $\text{AUC}$. Let $F$ be the $2 \times 2$ covariance of the $m$ fraud place pairs (A, B), divisor $m - 1$, and $H$ that of the $n$ honest pairs, divisor $n - 1$:

$$S = \frac{F}{m} + \frac{H}{n} \qquad v = S_{AA} + S_{BB} - 2 S_{AB} \qquad se = \sqrt{v} \qquad z = \frac{AUC_A - AUC_B}{se}$$

If $v$ is 0, set $z = 0$. In tests $v$ is exactly 0 or at least $10^{-9}$, so treat below $10^{-12}$ as 0.

**Write `compare_models(a, b, fraud)`.** `a`, `b` are 1-D integer score arrays, `fraud` 0 or 1.

**Return $AUC_A$, $AUC_B$, $se$, $z$.** Do not change the inputs. With 50,000 transfers you cannot look at every fraud-honest pair. The surrounding program reads the cases and prints the results.
