On sports day a sensor writes down when each runner crosses the line. For every race we want the **variance**: the average squared distance of the times from their mean. A small variance means that the runners finished close together.

$$\text{variance} = \frac{1}{d} \sum_{j=1}^{d} (x_j - m)^2$$

Here $x_j$ is the time of runner $j$, $d$ is the number of runners and $m$ is the mean of the $d$ times.

The function `time_spread(times)` in the editor was tested with stopwatch times such as `12.5` and `14.0` seconds, and every answer was right. The new sensor uses clock times, counted in seconds from a day long ago, such as `1700000012.50`. The runners are the same seconds apart, but now the function says `0`, or `512`, or even a **negative** number. A variance can never be negative.

**Find the bug and repair `time_spread(times)`.** `times` is a 2-D float array with `n` rows (races) and `d` columns (runners). Return a 1-D array with the variance of each race. Divide by `d`, not by `d - 1`. Do not change the input.

The program around your function reads the cases and prints the results.
