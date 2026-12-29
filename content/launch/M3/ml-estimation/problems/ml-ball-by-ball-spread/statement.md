Repair the class `Spread`, which keeps a running count, mean and variance in a few numbers and can merge two records.

Readings can be near ten crore seconds. A record may keep only **a few numbers**, however many readings it saw.

- `add(values)`: note a 1-D float array of new readings (at least one).
- `absorb(other)`: take in all that another record saw, as if added here; `other` does not change.
- `report()`: return $n$, the mean $\bar{x}$ and the variance (divides by $n$). An empty record reports `0, 0.0, 0.0`.

$$\text{variance} = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

The class is **broken**:

- with a clock started at 0, a record using only `add` was right, but on the real clock the variance came out 0, negative, or many times too large;
- after a record with 200 balls absorbed one with 2, even the mean was wrong;
- a report from a new record stopped the program.

**Repair `Spread`**; you may change what it keeps. Records absorb each other again and again, so a count can reach $10^{15}$: storing readings is not possible. The surrounding program is right.
