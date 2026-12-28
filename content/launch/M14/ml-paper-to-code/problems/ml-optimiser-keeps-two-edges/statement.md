Many optimisers keep a running average of the squared gradient for every weight, and for a big model this table is as large as the model itself. The section below, written for this problem, describes an optimiser that keeps far less. Build it from the text.

### Setup

$X$ is a parameter and $G_t$ is its gradient at step $t = 1, 2, \ldots$ The shape of $X$ is `(n,)`, `(m, n)`, or `(h, m, n)`, a stack of $h$ separate matrices that share one learning rate. $\text{RMS}(A)$ is the root of the mean of the squares of **all** entries of $A$. Square, root and division below act entry by entry.

### Method

**Memory.** Let $S_t = G_t^2 + \epsilon_1$, with $\epsilon_1$ added to every entry. The decay changes with the step:

$$\beta_t = 1 - t^{-0.8}$$

For a matrix only two short vectors are stored, both 0 at the start: $R$ has one number per row and $C$ one per column.

$$R_t[i] = \beta_t \cdot R_{t-1}[i] + (1 - \beta_t) \cdot \sum_j S_t[i, j]$$

$$C_t[j] = \beta_t \cdot C_{t-1}[j] + (1 - \beta_t) \cdot \sum_i S_t[i, j]$$

The full table is rebuilt only when it is needed:

$$V_t[i, j] = \frac{R_t[i] \cdot C_t[j]}{\sum_k R_t[k]}$$

In a stack every matrix has its own $R$ and $C$ and is rebuilt alone. A parameter of shape `(n,)` is not factored: $V_t = \beta_t \cdot V_{t-1} + (1 - \beta_t) \cdot S_t$ with $V_0 = 0$.

**Clipping.** The raw update is $U_t = G_t / \sqrt{V_t}$. It is made smaller when its RMS over the whole parameter is above a threshold $d$, and never made larger:

$$\hat U_t = \frac{U_t}{\max(1,\ \text{RMS}(U_t) / d)}$$

**Relative step.** The learning rate follows the size of the parameter before the step:

$$\alpha_t = \min\left(\text{cap},\ \frac{1}{\sqrt t}\right) \cdot \max(\epsilon_2,\ \text{RMS}(X_{t-1})), \qquad X_t = X_{t-1} - \alpha_t \cdot \hat U_t$$

There is no momentum and no bias correction.

### What is reported

For every step $\alpha_t$ and $\text{RMS}(U_t)$, the RMS **before** clipping; after the last step the parameter.

**Write three functions.** `rebuild(R, C)` takes arrays of shapes `(..., m)` and `(..., n)` and returns $V$ of shape `(..., m, n)`. `clipped(U, d)` returns $\hat U$ and $\text{RMS}(U)$. `train(X, grads, cap, d, eps1, eps2)` gets the start parameter and the `T` gradients in an array of shape `(T,) + X.shape`; it returns the array of the `T` rates, the array of the `T` RMS values and the last parameter. Do not change the inputs.
