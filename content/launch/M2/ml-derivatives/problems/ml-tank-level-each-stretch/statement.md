Return the rate of change between each two neighbouring readings, taken at unequal times.

The **slope** of a stretch is

$$\text{slope} = \frac{\text{change in level}}{\text{change in time}}$$

From 10 to 14 in 2 minutes the slope is $4 / 2 = 2$. A falling level has a slope below 0, a steady one 0. The gaps between readings are unequal: sometimes 2 minutes, sometimes 50.

**Write `stretch_slopes(times, levels)`.** Both are 1-D float arrays of length `n`, and `times` always goes up.

**Return the `n - 1` slopes in order:** reading 1 to 2, then 2 to 3, and so on, as a list or array. Do not change the inputs. The surrounding program reads the cases and prints the results.
