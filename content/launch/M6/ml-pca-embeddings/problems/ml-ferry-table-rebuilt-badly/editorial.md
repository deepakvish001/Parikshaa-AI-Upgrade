## Problem

**Repair a program that should rebuild a table from its column averages and its k strongest patterns.**

```text
Input         Output
1             24.000000 38.000000 40.000000 18.000000
3 4 1         20.000000 30.000000 40.000000 10.000000
26 37 40 18   16.000000 22.000000 40.000000 2.000000
16 32 40 10   1.581139
18 21 40 2
```

One pattern turns the averages 20, 30, 40, 10 into 24, 38, 40, 18 on day 1. The second pattern, (2, -1, 0, 0) and its multiples, is left out and makes the miss of 1.58.

## Understand The Problem

- With k = 0 only the averages remain, so they must be saved and added back.
- `Vt` has one row for each pattern and one column for each sailing.
- The miss is measured on the passenger counts, after the averages are back.

> **Note:** A square table hides the wrong axis, because both shapes agree. Testing with 3 days and 5 sailings shows it at once.

## Coming Up With The Solution

### Example 1: two days and two sailings

The table is (10, 4) and (6, 8). The averages are 8 and 6, and the differences are (2, -2) and (-2, 2). That is one single pattern with strength 4. With k = 1 the rebuilt table is already exact and the miss is 0.

**Why this example?** Without centring, one pattern would not be enough for this table.

### Brute force

Compare all days in pairs and find the patterns of that small table by turning axes. For 200 days the pure Python loops take millions of steps for each round.

### Optimal

There are two faults. The averages are never removed or put back, and `Vt[:, :k].T` cuts sailings where patterns should be cut. Centre with `mean(axis=0)`, take the thin SVD, use `Vt[:k]`, and add the mean at the end. Keep `full_matrices=False`: with 20,000 sailings the full `Vt` would need 3.2 GB.

## Writing The Solution

Read the input, call `rebuild`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d min(n, d)) and the extra space is O(n d).

Common mistake: Stopping after the shape is right. The program then runs, but its first pattern is spent on the averages.

**Take the averages off before, cut patterns along the right axis, and put the averages back after.**
