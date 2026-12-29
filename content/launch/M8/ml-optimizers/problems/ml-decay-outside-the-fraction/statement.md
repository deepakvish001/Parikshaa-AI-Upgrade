Compare no weight decay, decay **inside** the gradient (Adam with L2) and decay **outside** (AdamW).

For gradient $h_t$ in step $t = 1, 2, \dots$ (both averages start at 0):

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) h_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) h_t^2$$

$$S_t = \eta \frac{m_t / (1 - \beta_1^t)}{\sqrt{v_t / (1 - \beta_2^t)} + \epsilon}$$

With recorded gradient $g_t$ the three runs are:

- **none**: $h_t = g_t$, $w_t = w_{t-1} - S_t$.
- **inside**: $h_t = g_t + \lambda w_{t-1}$, $w_t = w_{t-1} - S_t$.
- **outside**: $h_t = g_t$, $w_t = w_{t-1} - \eta \lambda w_{t-1} - S_t$, with the weight from before the step; the decay never enters the averages.

Each run has its own weights and averages; $g_t$ is the same for all.

**Write `compare(w, grads, lr, beta1, beta2, eps, lam)`.** `w` holds the `d` starting weights, `grads` is `(T, d)` with row 0 for step 1, `lr` is $\eta$, `lam` is $\lambda$. Return two arrays of shape `(2, d)`, row 0 for **inside**, row 1 for **outside**: `final`, the weights after `T` steps, and `pull`, final weights of **none** minus those of the run. Do not change the inputs.
