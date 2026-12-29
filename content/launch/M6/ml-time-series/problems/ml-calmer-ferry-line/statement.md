Smooth daily passenger counts two ways and measure how calm each line is. Let $x_t$ be the count of day $t$, days from 0.

- The **even line** $a_t$ is the mean of the last `window` days, day $t$ included; on the first days, the mean of those that exist.
- The **fading line** starts at $s_0 = x_0$, then

$$s_t = \alpha \cdot x_t + (1 - \alpha) \cdot s_{t-1}$$

The **wobble** of a line $v$ of $n$ days is the mean size of its daily steps (a one-day line has wobble 0):

$$\text{wobble}(v) = \frac{1}{n - 1} \sum_{t=1}^{n-1} |v_t - v_{t-1}|$$

**Write `calm_lines(count, window, alpha)`.** `count` is a 1-D array of whole numbers. **Return the even line, the fading line, the wobble of the even line and that of the fading line**, in this order. The lines are 1-D float arrays of the length of `count`. Do not change the input.
