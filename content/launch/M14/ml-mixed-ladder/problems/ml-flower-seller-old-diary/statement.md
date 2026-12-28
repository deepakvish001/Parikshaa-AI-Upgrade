A flower seller writes one page a day. Page $i$ holds a **note** $x_i$ of `d` numbers (heat, rain, festival and so on) and the **sales** $v_i$ of `c` kinds of flowers. Each morning she reads her old pages: pages like today's note should count more, and a page loses a fixed price for every day it lies back.

For day $i$ and an **earlier** day $j < i$ the points are

$$s_{ij} = x_i \cdot x_j - \text{price} \cdot (i - j)$$

where $x_i \cdot x_j$ is the sum of the products of the two notes. The points of all earlier days become weights that add up to 1:

$$w_{ij} = \frac{\exp(s_{ij})}{\sum_{k < i} \exp(s_{ik})}$$

The answer for day $i$ is the mix $\sum_{j < i} w_{ij} v_j$, one number for every kind of flower. Today's own page is not used. The first day has no earlier page: its answer is all zeros.

Several helpers read the same diary, each with a price of their own.

**Write `old_days_mix(notes, sales, prices)`.** `notes` is a float array of shape `(n, d)`, `sales` one of shape `(n, c)` and `prices` one of shape `(h,)`. Return an array of shape `(h, n, c)`: for every price, the answers of all days. The points can be in the thousands. Do not change the inputs.

The program around your function reads the cases and prints the results.
