## Problem

**Find all listed entries of a sparse Jacobian with a limited number of trials.**

```text
Input     Output
1         5.000000 -2.000000 4.000000 7.500000
2 3 4 2
0 0 5
0 1 -2
1 1 4
1 2 7.5
```

Valves 0 and 2 touch different gauges, so one trial shows a column of each; valve 1 shares a gauge with both and gets its own trial.

## Understand The Problem

- A gauge shows a sum, so it helps only when one opened valve reaches it.
- The places are known beforehand, only the values are not.
- A valve without gauges fits into any group.

> **Note:** Finding the smallest possible number of groups is hard in general, which is why the limit follows a simple plan.

## Coming Up With The Solution

### Example 1: three gauges, four valves

Gauge 0 feels valves 0 and 1, gauge 1 feels 1 and 2, gauge 2 feels 2 and 3. Valve 0 goes to group A. Valve 1 is blocked there by gauge 0: group B. Valve 2 is blocked in B: group A. Valve 3 is blocked in A by gauge 2: group B. Two trials instead of four.

**Why this example?** The band stays two wide however long it gets, and so does the number of trials.

### Brute force

One trial per valve is always right, but 10,000 valves need 10,000 trials. Trying all ways of grouping is hopeless for more than a few valves.

### Optimal

Walk over the valves in order. For each gauge remember the groups that use it, as the bits of one number. The or of these numbers over a valve's gauges gives the blocked groups; take the lowest free one and mark it on those gauges. Then open each group in one trial. Entry (r, c) is what gauge r shows in the trial of c's group.

## Writing The Solution

Read the input, call `read_slopes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + limit·(m + n)) and the extra space is O(p + limit·(m + n)).

Common mistake: Comparing a valve only with the last one in the group. Any earlier member can share a gauge with it.

**Columns that never meet in a row can be measured together.**
