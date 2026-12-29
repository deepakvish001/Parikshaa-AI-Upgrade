Estimate a boat's position on every day from noisy, sometimes missing readings, using the whole record.

**Write `trace_boat(z, x0, v0, px, pv, q, r)`.** `z` is a 1-D float array, one per day, `nan` when nothing was seen. $N(c, s)$ is a normal with centre $c$ and **variance** $s$.

- Day 1: $x_1 \sim N(\text{x0}, \text{px})$, $v_1 \sim N(\text{v0}, \text{pv})$.
- Next days: $x_{i+1} = x_i + v_i$, $v_{i+1} = v_i + e_i$, $e_i \sim N(0, q)$.
- A sighting: $z_i = x_i + g_i$, $g_i \sim N(0, r)$.

All random parts are independent.

**Return two things:**

1. the expected $x_i$ for every day, given **all** sightings;
2. the natural log of the joint density of all sightings made, at the values seen (`0` if none). The density of $N(c, s)$ at $z$ is

$$\frac{1}{\sqrt{2 \pi s}} \exp\left(-\frac{(z - c)^2}{2 s}\right)$$

Do not change the inputs.
