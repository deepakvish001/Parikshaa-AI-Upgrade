A food app has run many experiments. Each one asked "does this change do anything?" and ended with a **p-value**: the chance that luck alone gives a result at least this strong when the change does nothing. The app says "it works" when the p-value is **at most** a line called `alpha`.

Years later the team knows the truth about each experiment, so it can count two different mistakes.

- **False alarm (type I error):** the change does nothing, but the app said "it works".
- **Missed win (type II error):** the change really works, but the app did not say so.

Each mistake has its own group, and its rate is a share **of that group only**:

$$\text{type I} = \frac{\#\{\text{no effect},\ p \le \alpha\}}{\#\{\text{no effect}\}} \qquad \text{type II} = \frac{\#\{\text{real effect},\ p > \alpha\}}{\#\{\text{real effect}\}}$$

The **power** is the share of the real effects that the app did find.

**Write `error_rates(p_values, real, alpha)`.** `p_values` is a 1-D float array and `real` a 1-D array of 0 (no effect) and 1 (real effect). Return the type I rate, the type II rate and the power, in this order. If a group is empty, its rates cannot be measured: return `-1` for the type I rate when there is no experiment without effect, and `-1` for both the type II rate and the power when there is none with a real effect.

The program around your function reads the cases and prints the results.
