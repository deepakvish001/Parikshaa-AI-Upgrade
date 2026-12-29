From simulated A/A runs, measure false alarms with daily checks and find the line that limits them.

Each evening gives a **gain**: orders of page B minus page A. In `R` runs both pages are **the same**, so every alarm is false. Evening $d$'s gain has mean 0 and known variance $v_d$, and evenings are independent. After evening $d$:

$$z_d = \frac{g_1 + g_2 + \dots + g_d}{\sqrt{v_1 + v_2 + \dots + v_d}}$$

An evening gives an **alarm** when $|z_d|$ exceeds the `line` (one line for all evenings).

**Write `peeking_report(gains, var, line, percent)`.** `gains` `(R, D)`, one run per row; `var` `(D,)`.

**Return three numbers:**

1. the share of runs with an alarm on at least one evening;
2. the share with an alarm on the last evening;
3. the smallest line, 0 or more, with which at most `percent` percent of these runs alarm on any evening.

`percent` is a whole number. Do not change the inputs.
