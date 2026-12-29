Predict farm yields from readings, when about a quarter of the training yields are badly wrong.

**Write `predict_yield(X, y, X_new)`.** `X` has shape `(n, p)`, `y` length `n`, `X_new` shape `(m, p)`. **Return `m` predicted yields.** How you do it is your choice. Readings are from 0 to 100.

- The true yield $r$ depends on some readings, not always all. No list says which, or how.
- A good scale writes the true yield plus about 3 up or down (normal, standard deviation 3).
- About **one farm in four** was weighed on a broken scale: a wildly wrong number, mostly far too large, sometimes 0. Some wrong numbers look quite normal.
- District `0` is for practice: 10 to 40 training farms, no luck, few broken scales. All other districts have 1500 training farms or more.

**Acceptance:** with true yields $r_i$ of the `m` new farms and your $\hat{y}_i$, every case must satisfy

$$\frac{1}{m} \sum_{i=1}^{m} |\hat{y}_i - r_i| \le 3.5$$

One middle value for all farms misses by about 16. Use no random numbers without a fixed seed. Do not change the inputs.
