A weight is measured in metres. Its gradient is then "loss per metre", so `rate · gradient` is not a length at all, and the right rate changes when the weight is written in centimetres. A team wants a rule whose step is a length by itself.

For every weight the rule keeps two running averages, both 0 at the start: $E$ of the squared **gradients** and $D$ of the squared **steps**. In step $t$ with gradient $g_t$ the move is

$$\Delta_t = -\frac{\sqrt{D_{t-1} + a}}{\sqrt{E_t + b}} \, g_t \qquad w_t = w_{t-1} + \Delta_t$$

and the averages are

$$E_t = \rho E_{t-1} + (1 - \rho) g_t^2 \qquad D_t = \rho D_{t-1} + (1 - \rho) \Delta_t^2$$

Look at the indices: $E$ already holds this step's gradient when the move is worked out, and $D$ holds only the **earlier** moves. The small numbers $a$ and $b$ stand inside the roots. They are two numbers because they have two units: $a$ is a squared length, like $D$, and $b$ is a squared gradient, like $E$.

**Write `train(w, grads, rho, a, b)`.** `w` holds the `d` starting weights and `grads` has shape `(T, d)`: row 0 is the gradient of step 1. `rho` is $\rho$. Return two arrays of shape `(d,)`: the weights after all `T` steps, and the **distance walked** by each weight, $\sum_t |\Delta_t|$. Do not change the inputs.
