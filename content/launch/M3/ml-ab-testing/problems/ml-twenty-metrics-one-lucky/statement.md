Repair `fair_values(p)` so that it returns the adjusted p-values of two multiple-testing rules.

`m` metrics each have a p-value. Both rules sort them in rising order and use a level $a$ from 0 to 1:

- **Rule H** walks from the smallest up: the 1st must be at most $\frac{a}{m}$, the 2nd at most $\frac{a}{m-1}$, and so on, the last at most $a$. It stops at the first failure; all before are **wins**.
- **Rule F** finds the largest place $i$ with p-value at most $\frac{i \cdot a}{m}$; places 1 to $i$ are all **wins**.

A metric's **fair value** under a rule is the smallest $a$ at which the rule calls it a win, or 1 if none up to 1.

The starter's output is strange: a metric with a **smaller** p-value sometimes gets a **larger** fair value, and some numbers seem to stand next to the wrong metric.

**Repair `fair_values(p)`.** `p` is a 1-D float array.

**Return two arrays in the order of `p`:** fair values under H, then under F. Do not change the input.
