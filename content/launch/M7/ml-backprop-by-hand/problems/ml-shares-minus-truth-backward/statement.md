Compute softmax cross-entropy for a batch and its gradient for the scores, staying correct for huge scores.

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

The loss of a row is $-\log p_y$ (natural log), $y$ the right class. The batch loss $L$ is the rows' sum when `how` is `"sum"`, their mean when `"mean"`.

**Write `loss_and_push(S, y, how)`.** `S` is a float array of shape `(n, k)`, `y` an integer array `(n,)` with classes `0` to `k - 1`. **Return $L$**, one number, **and the gradient** of shape `(n, k)`:

$$\frac{\partial L}{\partial S_{rc}}$$

Scores can be as large as 10000 in size; loss and gradient must stay correct. Do not change the inputs.
