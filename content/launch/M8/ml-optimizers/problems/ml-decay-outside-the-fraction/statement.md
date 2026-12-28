Large weights are often shrunk a little in every step, with a strength $\lambda$. There are two places to do it, and a team wants to see on its own gradients what each place does.

All runs use the same step. For a gradient $h_t$ in step $t = 1, 2, \dots$ (both averages start at 0):

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) h_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) h_t^2$$

$$S_t = \eta \frac{m_t / (1 - \beta_1^t)}{\sqrt{v_t / (1 - \beta_2^t)} + \epsilon}$$

With the recorded gradient $g_t$ the three runs are:

- **none**: $h_t = g_t$ and $w_t = w_{t-1} - S_t$. Nothing is shrunk.
- **inside**: $h_t = g_t + \lambda w_{t-1}$ and $w_t = w_{t-1} - S_t$. The shrinking is a part of the gradient.
- **outside**: $h_t = g_t$ and $w_t = w_{t-1} - \eta \lambda w_{t-1} - S_t$. The shrinking uses the weight from before the step and never enters the averages.

Each run has its own weights $w$ and its own averages. The recorded $g_t$ is the same for all three.

**Write `compare(w, grads, lr, beta1, beta2, eps, lam)`.** `w` holds the `d` starting weights of every run, `grads` has shape `(T, d)` with row 0 for step 1, `lr` is $\eta$ and `lam` is $\lambda$. Return two arrays of shape `(2, d)`, row 0 for **inside** and row 1 for **outside**: `final`, the weights after `T` steps, and `pull`, the final weights of **none** minus those of the run. Do not change the inputs.
