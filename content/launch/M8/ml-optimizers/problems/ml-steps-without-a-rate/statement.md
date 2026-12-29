Implement Adadelta and also report how far each weight walked.

For every weight keep two averages, from 0: $E$ of squared **gradients** and $D$ of squared **steps**. In step $t$ with gradient $g_t$:

$$\Delta_t = -\frac{\sqrt{D_{t-1} + a}}{\sqrt{E_t + b}} \, g_t \qquad w_t = w_{t-1} + \Delta_t$$

$$E_t = \rho E_{t-1} + (1 - \rho) g_t^2 \qquad D_t = \rho D_{t-1} + (1 - \rho) \Delta_t^2$$

Note: $E$ already holds this step's gradient when the move is computed, and $D$ holds only **earlier** moves. The small numbers $a$ and $b$ stand inside the roots.

**Write `train(w, grads, rho, a, b)`.** `w` holds `d` starting weights and `grads` is `(T, d)`, row 0 for step 1. `rho` is $\rho$. Return two arrays of shape `(d,)`: the weights after all `T` steps, and the **distance walked** by each weight, $\sum_t |\Delta_t|$. Do not change the inputs.
