## Problem

**Rebuild a trained rule from its multipliers and say what role each day plays in it.**

```text
Input          Output
1              -1.000000000 1.000000000 -1.000000000
5 2            1 1 2 3 0
2 0 1 1 2
0 0 -1 1 2
1.5 0 1 1 1
2.5 1 -1 1 1
4 1 1 0 1
```

Two free days lie on the edges and give b = -1. The dry full day scores 0.5, so it is on the wrong side: kind 3.

## Understand The Problem

- Idle days add nothing to $w$: without them the rule is the same.
- Free days lie exactly on the edge of the street.
- Full days are inside the street or on the wrong side; they do not fix $b$ alone.

> **Note:** Labels are 1 or -1, so $1 / y_i = y_i$. That turns every condition into one about $b$ alone, with the value $e_i = y_i - w \cdot x_i$.

## Coming Up With The Solution

### Example 1: one number a day, no free day

Here $w$ is 1. A full rain day at 0.5 gives $b \le 0.5$. A full dry day at -0.5 gives $b \ge -0.5$. An idle rain day at 1.2 gives $b \ge -0.2$. The interval is -0.2 to 0.5 and $b$ is 0.15.

**Why this example?** The full days alone would give the middle 0; the idle day moves it.

### Brute force

Try the own value of every day as $b$ and test it on all days. That is 400 million tests for 20,000 days.

### Optimal

Compute `w` with one product and `X @ w` with another. Build three masks. With free days, $b$ is the mean of their $e_i$. Otherwise split the days: idle with label 1 and full with label -1 say $b \ge e_i$, all others say $b \le e_i$. The answer is the middle of the largest lower end and the smallest upper end. The sign of $y_i f(x_i)$ then splits the full days.

## Writing The Solution

Read the input, call `rebuild_line`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d) and the extra space is O(n).

Common mistake: Averaging $e_i$ over all days with a multiplier above 0. A full day may be far inside the street, and its $e_i$ is only a limit for $b$.

**Free rows say where the line is; idle and full rows only say where it cannot be.**
