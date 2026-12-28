A network plays the judge at a dance contest. For each of `n` dances it gives `k` scores, one per class ("good", "fair" and so on). Softmax turns the scores $s_1, \ldots, s_k$ of one dance into shares that add up to 1:

$$p_c = \frac{e^{s_c}}{\sum_j e^{s_j}}$$

A human judge has named the right class $y$ of each dance. The loss of one dance is the **cross-entropy** $-\log p_y$ with the natural log: small when the right class has a large share. The loss $L$ of the batch joins the losses of the rows: `how` is `"sum"` for their sum or `"mean"` for their mean.

**Write `loss_and_push(S, y, how)`.** `S` is a float array of shape `(n, k)`, one row per dance. `y` is an integer array of shape `(n,)` with classes from 0 to `k - 1`. Return $L$, one number, and the gradient of $L$ for the scores, an array of shape `(n, k)`:

$$\frac{\partial L}{\partial S_{rc}}$$

Scores can be as large as 10000 in size. Loss and gradient must stay correct there. Do not change the inputs.

The program around your function reads the cases and prints the results.
