A test bench in a bicycle factory turns a wheel with `m` teeth on its sprocket, numbered `0` to `m-1`. It records `n` events, numbered `i = 0` to `n-1`. Event `i` hits tooth number `(a * i + b) mod m`.

The engineer wants to know how widely the hits are spread. Let `x_0, ..., x_(n-1)` be the tooth numbers hit, and let `mean` be their average. The **variance** is the average of `(x_i - mean)^2` over all `n` events.

**Find the variance exactly**, as a fraction `p / q` in lowest terms. Repeated teeth count every time they are hit. There are `t` independent test runs.

Write the function `wearSpread(n, m, a, b)` (in Python and C: `wear_spread`) that returns `p` and `q`.
