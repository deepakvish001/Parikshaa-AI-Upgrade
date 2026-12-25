## Problem

**Choose exactly k separated runs of plots on a ring with the largest total profit.**

```text
Input            Output
6 2              15
5 -2 4 -7 -1 6
```

Plots 6 and 1 are neighbours, so they make one run worth 11. Plot 3 makes the second run worth 4. Plot 2 and plot 4 keep them apart. The total is 15.

## Understand The Problem

- `a[i]` is the change in profit for plot `i`, and it can be negative.
- A run may pass from plot `n` to plot `1`.
- At least one plot stays empty, so the whole ring is never one run.

> **Note:** The count of runs is exact. Sometimes you must add a run that loses money.

## Coming Up With The Solution

### Example 1: a ring of five plots

Take profits 3, -9, 2, -9, 4 and one run. Plots 5 and 1 together give 7 across the ring. A straight line would only give 4.

**Why this example?** It shows the two traps: the ring, and the fixed number of runs.

### Brute force

Try every set of plots and count its runs. With 50000 plots this is impossible, and even a table over plot and run count needs about 1.25 billion steps.

### Optimal

Let `f(k)` be the best profit with exactly `k` runs. Each extra run helps less than the one before, so `f` is concave. Charge a fee for every run and maximise profit minus fees with two states, empty or inside a run. Among equal results keep fewer runs. Binary search the smallest fee whose run count is at most `k`, then add `fee * k`. For the ring make three passes: plot 1 empty, a run that starts at plot 1 while plot n is empty, and a run that joins plot n to plot 1.

## Writing The Solution

Read the input, call `bestRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exactly-k-runs-round-field-run]]

The time complexity is O(n log S), S is the sum of the absolute values and the extra space is O(1).

Common mistake: adding the fee times the run count that the pass returned. When several counts tie, you must multiply by `k`.

**Exact count plus concave profit means: put a price on the count.**
