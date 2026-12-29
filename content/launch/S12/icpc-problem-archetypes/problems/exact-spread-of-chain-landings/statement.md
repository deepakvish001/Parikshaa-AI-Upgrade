**Find the variance of the tooth numbers hit, exactly, as a fraction `p / q` in lowest terms.**

- A sprocket has `m` teeth, numbered `0` to `m-1`. There are `n` events, numbered `i = 0` to `n-1`.
- Event `i` hits tooth number `(a * i + b) mod m`.
- Let `x_0, ..., x_(n-1)` be the tooth numbers hit, and let `mean` be their average. The **variance** is the average of `(x_i - mean)^2` over all `n` events.
- Repeated teeth count every time they are hit.
- There are `t` independent test runs.

Write the function `wearSpread(n, m, a, b)` (in Python and C: `wear_spread`) that returns `p` and `q`.
