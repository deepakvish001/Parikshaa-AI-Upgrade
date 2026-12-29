Noisy, kabhi missing readings se, poori diary use karke, har din naav ki position estimate karo.

**`trace_boat(z, x0, v0, px, pv, q, r)` likho.** `z` 1-D float array hai, har din ek, kuch na dikha to `nan`. $N(c, s)$ centre $c$ aur **variance** $s$ wala normal hai.

- Din 1: $x_1 \sim N(\text{x0}, \text{px})$, $v_1 \sim N(\text{v0}, \text{pv})$.
- Agle din: $x_{i+1} = x_i + v_i$, $v_{i+1} = v_i + e_i$, $e_i \sim N(0, q)$.
- Sighting: $z_i = x_i + g_i$, $g_i \sim N(0, r)$.

Saare random hisse independent hain.

**Do cheezein return karo:**

1. har din ka expected $x_i$, **saari** sightings dekhkar;
2. hui saari sightings ki joint density ka natural log, dikhi values par (koi na ho to `0`). $N(c, s)$ ki $z$ par density:

$$\frac{1}{\sqrt{2 \pi s}} \exp\left(-\frac{(z - c)^2}{2 s}\right)$$

Inputs ko mat badalna.
