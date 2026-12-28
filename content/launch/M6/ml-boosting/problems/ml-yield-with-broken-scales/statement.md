A block office knows some readings of many farms: rain, soil, slope and so on, each from 0 to 100. For the **training farms** it also has the yield from the weighing register. For other farms it wants a prediction. But the scales were often broken, and nobody noted when.

**Write `predict_yield(X, y, X_new)`.** `X` has shape `(n, p)`, `y` has length `n`, `X_new` has shape `(m, p)`. Return `m` predicted yields. How you do it is your choice.

What is known:

- The true yield $r$ of a farm depends on some of its readings, not always on all. No list says which ones matter, or how.
- A good scale writes the true yield plus a little luck, about 3 up or down (normal, standard deviation 3).
- About **one farm in four** was weighed on a broken scale. The register then shows a number that is wildly wrong, mostly far too large, sometimes 0. Some wrong numbers look quite normal: a poor farm can be written with the yield of a good one.
- District `0` is for practice: only 10 to 40 training farms, no luck, and few broken scales. All other districts have 1500 training farms or more.

**When is it accepted?** The judge knows the true yields $r_i$ of the `m` new farms; $\hat{y}_i$ is your prediction. In every case the mean absolute error must reach the bar:

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 3.5$$

One middle value for all farms misses by about 16. Use no random numbers without a fixed seed. Do not change the inputs.
