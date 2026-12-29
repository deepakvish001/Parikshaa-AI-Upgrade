Train with Adam, and also report how long the first `k` steps would be **without** bias correction.

Every weight keeps averages $m$ of its gradients and $v$ of their squares, both starting at 0. In step $t = 1, 2, 3, \dots$:

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) g_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) g_t^2$$

Because they start at 0, both are too small at first, so each is divided by the share it holds:

$$w_t = w_{t-1} - \eta \frac{\hat m_t}{\sqrt{\hat v_t} + \epsilon} \qquad \hat m_t = \frac{m_t}{1 - \beta_1^t} \qquad \hat v_t = \frac{v_t}{1 - \beta_2^t}$$

$\epsilon$ is added **after** the root. The $m$, $v$ carried to the next step stay uncorrected.

Without the two divisions, the length of step $t$ over all weights would be

$$s_t = \sqrt{\sum_i \left( \eta \frac{m_{t,i}}{\sqrt{v_{t,i}} + \epsilon} \right)^2}$$

**Write `train(w, grads, lr, beta1, beta2, eps, k)`.** `w` holds `d` starting weights. `grads` is `(T, d)`, row 0 the gradient of step 1. `lr` is $\eta$. Return the weights after all `T` steps **with** the divisions, shape `(d,)`, and $s_1, \dots, s_k$, shape `(k,)`. Both use the same averages. Do not change the inputs.
