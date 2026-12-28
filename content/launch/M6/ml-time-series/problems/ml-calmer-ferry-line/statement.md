A ferry ghat counts its passengers every day. The raw line jumps up and down, so the manager wants two calmer lines and a number that says how calm each one is.

Let $x_t$ be the count of day $t$, with days from 0.

- The **even line** $a_t$ is the mean of the last `window` days, day $t$ included. On the first days, when fewer days exist, it is the mean of those that do.
- The **fading line** $s_t$ starts at $s_0 = x_0$. After that it moves a part `alpha` of the way to the new count:

$$s_t = \alpha \cdot x_t + (1 - \alpha) \cdot s_{t-1}$$

The **wobble** of a line is the mean of the sizes of its daily steps. For a line $v$ of $n$ days:

$$\text{wobble}(v) = \frac{1}{n - 1} \sum_{t=1}^{n-1} |v_t - v_{t-1}|$$

A line of one day has wobble 0.

**Write `calm_lines(count, window, alpha)`.** `count` is a 1-D array of whole numbers. Return the even line, the fading line, the wobble of the even line and the wobble of the fading line, in this order. The lines are 1-D float arrays with as many values as `count`. Do not change the input.
