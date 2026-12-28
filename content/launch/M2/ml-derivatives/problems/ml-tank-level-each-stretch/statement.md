Rafiq looks at the hostel's water tank a few times a day. Each time he writes the clock time and the water level. He does not look at equal gaps: sometimes he comes back after 2 minutes, sometimes after 50.

Between two readings next to each other, the **slope** says how much the level changed for each minute that passed:

$$\text{slope} = \frac{\text{change in level}}{\text{change in time}}$$

If the level goes from 10 to 14 in 2 minutes, the slope is $4 / 2 = 2$: the level rose 2 units a minute. A falling level has a slope below 0, and a level that stays the same has slope 0.

**Write `stretch_slopes(times, levels)`.** Both are 1-D float arrays of the same length `n`, and `times` always goes up. Return the `n - 1` slopes in order: first the one from reading 1 to reading 2, then from reading 2 to reading 3, and so on. A list or an array is fine. Do not change the inputs.

The program around your function reads the cases and prints the results.
