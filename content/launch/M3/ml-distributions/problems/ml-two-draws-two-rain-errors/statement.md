Repair `rain_errors(u, v, mean, sd, n)`, which makes normal errors from uniform draws.

For one pair, pair 1, pair 2, and so on, of draws $(u, v)$, with steps 1, 2 and 3:

1. A point's distance $R$ from $(0, 0)$ is the $r \ge 0$ with $1 - e^{-r^2/2} = u$ (so $u = 0$ is the centre).
2. Its direction is the part $v$ of a full turn, from the positive x-axis towards the positive y-axis ($v = 0.25$ is straight up).
3. The point's $x$ and $y$ are two errors with mean 0 and sd 1. Scale each by `sd`, then add `mean`.

`u` and `v` are 1-D float arrays, one value per pair. Return `n` errors in the order $x_1, y_1, x_2, \dots$; with odd `n` the last $y$ is dropped.

The starter's faults:

- with `mean` 0, the second error of a pair was never below 0;
- now and then an error is `inf` or `nan`;
- with another `mean`, the middle of the errors moved when `sd` changed.

**Repair `rain_errors(u, v, mean, sd, n)`.** There may be more than one fault. Do not change the inputs. The surrounding program is right.
