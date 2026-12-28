A rope that hangs freely over a river makes a bowl: going from left to right, it first drops steeply, then gently, then climbs, and **its slope never falls**. A shape like this is called **convex**. If something pulls the rope up at some place, the slope falls there.

Workers measured the rope at `n` places. Place $i$ is at the distance $x_i$ from a pole, and the rope is at the height $y_i$ there. The places go from left to right, but the gaps between them are **not equal**. The slope of the stretch from place $i$ to place $i+1$ is

$$s_i = \frac{y_{i+1} - y_i}{x_{i+1} - x_i}$$

Place $i$ is **pulled** when the slope after it is less than the slope before it by more than $10^{-9}$: $s_i < s_{i-1} - 10^{-9}$. This tiny number is there only for rounding: equal slopes mean a straight piece, and that is allowed. The first and the last place have a slope on one side only, so they are never pulled.

**Write `first_pull(x, y)`.** `x` and `y` are 1-D float arrays of length `n`, and `x` is strictly rising. Return two values: the index of the **first** pulled place, counted from 0, and the drop of the slope there, $s_{i-1} - s_i$. If no place is pulled, return `-1` and `0`.

Do not change the inputs. The program around your function reads the cases and prints the results.
