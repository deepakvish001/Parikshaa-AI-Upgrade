## Problem

**Count the stretches of days in which rainy days outnumber dry days.**

```text
Input   Output
5       8
RRDRD
```

For `RRDRD` the running totals are 0, 1, 2, 1, 2, 1. Each pair of an earlier total and a larger later total is one wet stretch, and there are 8 such pairs.

## Understand The Problem

- A stretch is a run of days with no gap.
- Equal numbers of `R` and `D` do not make it wet.
- The answer can reach about 20 billion, so it needs a 64-bit number.

> **Note:** The total before the first day is 0 and it takes part like any other total.

## Coming Up With The Solution

### Example 1: rain, dry, rain

For `RDR` the totals are 0, 1, 0, 1. After day 1 one earlier total is lower. After day 2 the total is 0 and no earlier total is lower. After day 3 the total is 1 and two earlier totals are 0. That gives 1 + 0 + 2 = 3.

**Why this example?** The total goes down and up again, so the number of lower totals has to shrink and grow correctly.

### Brute force

Start at every day and walk right, keeping rainy minus dry. That is about 20 billion steps for 200000 days.

### Optimal

Write `R` as +1 and `D` as -1. A stretch is wet when the total at its end is above the total before its start. So for each day count the earlier totals that are lower. When the total goes up by one, the totals equal to the old value become lower. When it goes down by one, the totals equal to the new value stop being lower. Both updates are one array look-up.

## Writing The Solution

Read the input, call `wetStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:monsoon-stretches-wet-days-ahe-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting the starting total 0, or keeping the answer in a 32-bit number.

**A balance that moves by one lets you update a count instead of searching.**
