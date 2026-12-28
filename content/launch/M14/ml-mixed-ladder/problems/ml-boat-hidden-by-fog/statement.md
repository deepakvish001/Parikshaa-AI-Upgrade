A cargo boat goes along a long river. Once a day a man on the bank notes how far it is, in kilometres, but his reading is rough, and on foggy days he sees nothing. Later the owner wants the most believable position for **every** day, using the whole diary: the days before and the days after.

Here is what is known. $N(c, s)$ means a normal (bell) curve with centre $c$ and **variance** $s$.

- On day 1 the position is $x_1 \sim N(\text{x0}, \text{px})$ and the speed is $v_1 \sim N(\text{v0}, \text{pv})$.
- Each next day $x_{i+1} = x_i + v_i$ and $v_{i+1} = v_i + e_i$, where $e_i \sim N(0, q)$.
- A sighting on day $i$ is $z_i = x_i + g_i$, where $g_i \sim N(0, r)$.

All these random parts are independent.

**Write `trace_boat(z, x0, v0, px, pv, q, r)`.** `z` is a 1-D float array with one place for each day, and `nan` on a day without a sighting. Return two things:

1. an array with the expected value of $x_i$ for every day, given **all** sightings in `z`;
2. the natural logarithm of the joint density of all sightings that were made, at the values seen. If there is none, it is `0`.

The density of $N(c, s)$ at $z$ is

$$\frac{1}{\sqrt{2 \pi s}} \exp\left(-\frac{(z - c)^2}{2 s}\right)$$

Do not change the inputs. The program around your function reads the cases and prints the results.
