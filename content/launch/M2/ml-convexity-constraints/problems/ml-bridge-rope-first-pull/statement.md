Find the first place where the slope of a curve falls.

A hanging rope is measured at `n` places: place $i$ is at distance $x_i$ and height $y_i$. Places go left to right with **unequal** gaps. A shape whose slope never falls is **convex**. The slope from place $i$ to $i+1$ is

$$s_i = \frac{y_{i+1} - y_i}{x_{i+1} - x_i}$$

If something pulls the rope up, the slope falls there. Place $i$ is **pulled** when $s_i < s_{i-1} - 10^{-9}$. The tiny number is only for rounding: equal slopes are a straight piece, which is allowed. The first and last places have a slope on one side only, so they are never pulled; their count of pulls is 0, always.

**Write `first_pull(x, y)`.** `x` and `y` are 1-D float arrays of length `n`; `x` is strictly rising.

**Return two values:** the index of the **first** pulled place (counted from 0), and the drop of slope there, $s_{i-1} - s_i$. If no place is pulled, return `-1` and `0`.

Do not change the inputs. The surrounding program reads the cases and prints the results.
