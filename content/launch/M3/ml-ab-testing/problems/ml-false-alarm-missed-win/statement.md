From p-values and the known truth, compute the two error rates and the power.

The app says "it works" when a p-value is **at most** `alpha`. The truth about each experiment is now known:

- **False alarm (type I):** no effect, but the app said "it works".
- **Missed win (type II):** a real effect, but the app did not say so.

Each rate is a share **of its own group only**:

$$\text{type I} = \frac{\#\{\text{no effect},\ p \le \alpha\}}{\#\{\text{no effect}\}} \qquad \text{type II} = \frac{\#\{\text{real effect},\ p > \alpha\}}{\#\{\text{real effect}\}}$$

**Power** is the share of real effects the app found.

**Write `error_rates(p_values, real, alpha)`.** `p_values` is a 1-D float array; `real` a 1-D array of 0 (no effect) and 1 (real effect).

**Return type I rate, type II rate and power, in this order.** If there is no experiment without effect, type I is `-1`; if none with a real effect, both type II and power are `-1`.

The surrounding program reads the cases and prints the results.
