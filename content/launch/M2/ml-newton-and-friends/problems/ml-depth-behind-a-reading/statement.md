A sensor hangs in a water tank. At depth $x$ it shows the reading

$$p(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_m x^m$$

We have many readings and want the depth behind each one. For a reading $y$ we know a lower end `lo` and an upper end `hi`, and $y$ lies strictly between $p(\text{lo})$ and $p(\text{hi})$. The curve may rise, fall or wave in between.

Every reading has its own search. It keeps its own interval, which starts as `lo` to `hi`, and its own depth $x$, which starts at `x0`. Repeat these rules exactly `steps` times:

1. Take the miss $e = p(x) - y$. If $|e| \le 10^{-8}$, this search is finished: its $x$ never changes again.
2. Make the interval smaller. If $e$ has the same sign as the miss at the interval's lower end, $x$ becomes the new lower end. Otherwise $x$ becomes the new upper end.
3. Follow the tangent, the straight line that touches the curve at $x$: it says the next depth is $x - e / p'(x)$, where $p'(x)$ is the slope. If the slope is not 0 and this depth lies inside the new interval (an end counts as inside), go there. Otherwise go to the middle of the new interval. This is one **halving**.

**Write `depths_for(c, y, lo, hi, x0, steps)`.** `c` has shape `(m + 1,)` with $c_0$ first, `y` has shape `(n,)`, the other four are plain numbers. Return two arrays of shape `(n,)`: the depths after the last step, and how many halvings each search made. Do not change the inputs. The aim is to let NumPy move all searches together, without a loop over the readings.

The program around your function reads the cases and prints the results.
