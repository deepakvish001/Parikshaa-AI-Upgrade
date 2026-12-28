A weather office tests its rain forecast by adding made-up errors to it. The errors must follow a bell curve with a given `mean` and `sd` (standard deviation). The office makes them from plain draws, numbers spread evenly from 0 to 1, two at a time. Its plan for one pair of draws $(u, v)$:

1. Think of a point on a flat map with its centre at $(0, 0)$. Its distance $R$ from the centre is the number $r \ge 0$ for which the chance $1 - e^{-r^2/2}$ equals $u$. So $u = 0$ puts the point on the centre.
2. The direction is the part $v$ of one full turn, counted from the positive x-axis towards the positive y-axis. So $v = 0.25$ points straight up.
3. The point's $x$ and $y$ are two plain errors, with mean 0 and sd 1. Stretch each to the wanted `sd`, then move it by `mean`.

**The function `rain_errors(u, v, mean, sd, n)` in the starter is meant to do this, but its errors are wrong. Repair it.** `u` and `v` are 1-D float arrays with one value a pair. Return `n` errors in the order $x$ of pair 1, $y$ of pair 1, $x$ of pair 2, and so on. If `n` is odd, the last $y$ is dropped.

What the office saw:

- with `mean` 0, the second error of a pair was never below 0;
- now and then an error came out as `inf` or `nan`;
- with another `mean`, the middle of the errors moved whenever `sd` was changed.

There may be more than one fault. Do not change the inputs. The program around the function is right.
