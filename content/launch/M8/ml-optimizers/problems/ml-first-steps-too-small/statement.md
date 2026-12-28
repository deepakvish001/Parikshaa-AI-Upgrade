A training rule keeps two running averages for every weight: $m$ of the gradients and $v$ of their squares. Both start at 0. In step $t = 1, 2, 3, \dots$ with the gradient $g_t$ of that weight:

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) g_t^2$$

Because they start at 0, both are too small at first: after one step $m_1$ holds only the share $1 - \beta_1$ of the gradient. So each is divided by the share it holds, and the weight moves by

$$w_t = w_{t-1} - \eta \frac{\hat m_t}{\sqrt{\hat v_t} + \epsilon} \qquad \hat m_t = \frac{m_t}{1 - \beta_1^t} \qquad \hat v_t = \frac{v_t}{1 - \beta_2^t}$$

The small number $\epsilon$ is added **after** the root. The averages $m$ and $v$ that are carried to the next step stay uncorrected.

The team also asks: how long would the first `k` steps be **without** the two divisions? For step $t$ that is the length over all weights

$$s_t = \sqrt{\sum_i \left( \eta \frac{m_{t,i}}{\sqrt{v_{t,i}} + \epsilon} \right)^2}$$

**Write `train(w, grads, lr, beta1, beta2, eps, k)`.** `w` holds the `d` starting weights. `grads` has shape `(T, d)`: row 0 is the gradient of step 1. `lr` is $\eta$. Return two arrays: the weights after all `T` steps **with** the divisions, shape `(d,)`, and $s_1, \dots, s_k$, shape `(k,)`. The gradients are given, so both parts use the same averages. Do not change the inputs.
