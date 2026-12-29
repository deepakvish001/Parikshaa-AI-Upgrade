Repair `time_spread(times)` so that it returns the correct variance of each race.

$$\text{variance} = \frac{1}{d} \sum_{j=1}^{d} (x_j - m)^2$$

Here $x_j$ is the time of runner $j$, $d$ is the number of runners and $m$ is the mean of the $d$ times.

The function in the editor is right for stopwatch times such as `12.5` and `14.0` seconds. For clock times in seconds, such as `1700000012.50`, with runners the same seconds apart, it says `0`, or `512`, or even a **negative** number. A variance can never be negative.

**Find the bug and repair `time_spread(times)`.**

- `times` is a 2-D float array with `n` rows (races) and `d` columns (runners).
- **Return a 1-D array with the variance of each race.**
- Divide by `d`, not by `d - 1`.
- Do not change the input.

The surrounding program reads the cases and prints the results.
