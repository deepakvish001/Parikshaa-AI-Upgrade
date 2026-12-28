A food app compares two order pages for `D` evenings. Each evening gives a **gain**: the orders of page B minus the orders of page A that day. To test the test itself, the team made `R` runs in which both pages were **the same**. So every alarm in these runs is a false one.

When the pages are the same, the gain of evening $d$ has mean 0 and a known variance $v_d$, the same in all runs. The evenings are independent, so variances add up. After evening $d$ the manager sees the total gain so far, divided by its own standard deviation:

$$z_d = \frac{g_1 + g_2 + \dots + g_d}{\sqrt{v_1 + v_2 + \dots + v_d}}$$

An evening gives an **alarm** when $|z_d|$ is greater than the `line`. One line serves all evenings.

**Write `peeking_report(gains, var, line, percent)`.** `gains` has shape `(R, D)`, one run in each row; `var` has shape `(D,)`. Return three numbers:

1. the share of runs with an alarm on at least one evening,
2. the share of runs with an alarm on the last evening,
3. the smallest line, 0 or more, with which at most `percent` percent of these runs have an alarm on any evening.

`percent` is a whole number. Do not change the inputs.
