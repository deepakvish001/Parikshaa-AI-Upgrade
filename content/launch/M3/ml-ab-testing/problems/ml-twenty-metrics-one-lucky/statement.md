A food app changed its home screen and measured `m` things at once: orders, tips, search time and so on. Each gave a p-value, the chance of so large a change by luck alone. Measure enough things and one looks good by luck, so a team uses one of two stricter rules. Both put the p-values in rising order and take a level $a$ from 0 to 1:

- **Rule H** walks from the smallest p-value up. The 1st must be at most $\frac{a}{m}$, the 2nd at most $\frac{a}{m-1}$, and so on; the last at most $a$. It stops at the first one that fails. All before it are **wins**.
- **Rule F** looks for the largest place $i$ whose p-value is at most $\frac{i \cdot a}{m}$. The metrics on places 1 to $i$ are all **wins**, whatever happened in between.

The **fair value** of a metric under a rule is the smallest level $a$ at which that rule calls it a win. If no level up to 1 does, it is 1.

The program in the editor should return the fair values of all metrics, but the report it makes is strange. Sometimes a metric with a **smaller** p-value gets a **larger** fair value than another one. And the team says that some numbers seem to stand next to the wrong metric.

**Repair `fair_values(p)`.** `p` is a 1-D float array. Return two arrays in the order of `p`: the fair values under rule H, then those under rule F. Do not change the input.
