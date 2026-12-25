## Problem

**Count the stretches of k days with at least w wet days and at most s millimetres of rain.**

```text
Input          Output
6 3 2 10       3
4 0 6 1 0 12
```

All four stretches have two wet days, but only the first three have at most 10 mm, so the answer is 3.

## Understand The Problem

- A wet day has any rain above 0.
- Both conditions must hold for the same k days.
- Stretches may overlap, and each start day counts on its own.

> **Note:** There are n - k + 1 stretches, and each differs from the one before it by only two days.

## Coming Up With The Solution

### Example 1: a short week

Take rain 2, 0, 3, 5 with k = 2, w = 1 and s = 4. Window (2, 0) has total 2 and one wet day, so it is good. Window (0, 3) has total 3 and one wet day, so it is good. Window (3, 5) has total 8, too much. The answer is 2.

**Why this example?** It shows a window that fails only because of the rain limit, while its wet days are enough.

### Brute force

Read all k days again for every start. With n = 100000 and k = 50000 this is about 2.5 billion steps.

### Optimal

Keep the total rain and the number of wet days of the window. For each new day, add it to both. If the window now has more than k days, remove the oldest day from both. Once the window has k days, test `wet >= w` and `total <= s`.

## Writing The Solution

Read the input, call `goodStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:camping-weeks-rainy-not-floode-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: updating the total when a day leaves but forgetting the wet-day count. The count then only grows.

**One day in, one day out: a fixed window can carry several numbers at once.**
