A model that guesses the onion price for the next day trains with small batches, so its weights jump about. The lab keeps a second copy, the **shadow**, which follows the weights slowly. The shadow is the copy that will be used.

`run` is a float array of shape `(T, k)`. Row 1 holds the `k` weights after training step 1, row 2 after step 2, and so on up to step `T`. The shadow $s_0$ starts as all zeros. After step $t$ (from 1 to $T$), with the weights $w_t$ of that step:

$$d_t = \text{the smaller of } \text{decay} \text{ and } \frac{1 + t}{10 + t}$$

$$s_t = d_t \cdot s_{t-1} + (1 - d_t) \cdot w_t$$

So the shadow keeps the share $d_t$ of itself, and in the first steps it keeps little.

In the end $s_T$ is a sum of the rows of `run`, each multiplied by some share. The start of zeros also holds a share, so the shares of the rows add up to a little less than 1. The **corrected shadow** is $s_T$ divided by the sum of the shares of the rows.

**Write `shadow_of_run(run, decay)`.** Return two arrays of shape `(k,)`: the shadow $s_T$ and the corrected shadow. Runs have up to 3 million steps: try to work on the whole run at once, without a loop over the steps.

The program around your function reads a short log of `n` rows and lays it `laps` times one after the other to make `run`, so `T = n · laps`.
