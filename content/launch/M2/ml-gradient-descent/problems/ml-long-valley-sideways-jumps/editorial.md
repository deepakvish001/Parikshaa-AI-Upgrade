## Problem

**Count how often descent jumps across a valley, and find the step size, and the units, that make it fast.**

```text
Input      Output
1          4 0.200000000 0.800000000 0.384615385
2 0.15 4
1 9
2 0
5 1
1 0.5
```

On the steep axis one step leaves -0.35 of the distance, so it changes side 4 times in 4 steps, while the flat axis creeps down one side.

## Understand The Problem

- `jumps` counts single axes: two axes that jump in one step give 2.
- `best_step` does not depend on `s`, on `k` or on the start.
- `scaled_factor` near 0 means that the new units made the valley round.

> **Note:** This is why features are put on one scale before training: the change of unit does the work, not a cleverer step.

## Coming Up With The Solution

### Example 1: a small valley with two axes

Curvatures 2 and 6. Step 0.25 gives the numbers 1 - 0.5 = 0.5 and 1 - 1.5 = -0.5: both factors are 0.5. Step 0.3 gives 0.4 and -0.8, step 0.2 gives 0.6 and -0.2. Both are worse, so 0.25 is best, and it equals 2 / 8.

**Why this example?** It shows that moving the step either way helps one axis and hurts the other.

### Brute force

Walk every step on every axis. With a billion steps and 20,000 axes this never ends, and the distances overflow or vanish on the way.

### Optimal

On axis $i$ the slope is $a_i (w_i - b_i)$, so a step multiplies the distance by $1 - s a_i$. Below 0 means a jump on every step, unless the distance is 0. The largest factor comes from the smallest curvature $m$ or the largest $L$; making $1 - s m$ equal to $s L - 1$ gives $s = 2 / (m + L)$ and the factor $(L - m) / (L + m)$. With $w_i = c_i u_i$ the curvature becomes $a_i c_i^2$, and the same formula applies.

## Writing The Solution

Read the input, call `valley_report`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) and the extra space is O(d).

Common mistake: Multiplying the curvature by $c_i$ only once. The unit changes both the slope and the length of the step.

**The ratio of the steepest to the flattest curvature decides the speed, and better units change that ratio.**
