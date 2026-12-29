Keep a slow moving average (**shadow**) of the weights, and correct it for its zero start.

`run` has shape `(T, k)`: row 1 holds the `k` weights after training step 1, row 2 after step 2, and so on. The shadow $s_0$ is all zeros. After step $t$ (1 to $T$):

$$d_t = \text{the smaller of } \text{decay} \text{ and } \frac{1 + t}{10 + t}$$

$$s_t = d_t \cdot s_{t-1} + (1 - d_t) \cdot w_t$$

$s_T$ is a sum of the rows of `run`, each times some share. The zero start also holds a share, so the rows' shares add to a little less than 1. The **corrected shadow** is $s_T$ divided by the sum of the rows' shares.

**Write `shadow_of_run(run, decay)`.** Return two arrays of shape `(k,)`: the shadow $s_T$ and the corrected shadow. Runs have up to 3 million steps: work on the whole run at once, without a loop over steps.

The program reads a short log of `n` rows and repeats it `laps` times to make `run`, so `T = n · laps`.
