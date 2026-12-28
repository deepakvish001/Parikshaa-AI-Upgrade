## Problem

**Turn every entry into kilograms, and guess a missing unit from the usual weight of the item.**

```text
Input                        Output
2                            80.000000 0.500000 48.000000 60.000000
4 3 2                        2 1 0 2
1.000 0.001 40.000           0.700000
50.000 1.000                 1
2.000 500.000 48.000 1.500
2 -1 -1 -1
0 1 0 0
1 2 1
1.000 0.001
2.000
700.000
-1
0
```

The 500 without a unit is 500 kg, 0.5 kg or 20,000 kg. The item usually weighs 1 kg, so 0.5 kg is nearest: 2 times away.

## Understand The Problem

- A written unit is trusted, even when the weight looks silly.
- Nearness is a ratio: half and double are equally far.
- The second array tells which unit was used, so a guess can be checked later.

> **Note:** Plain subtraction favours small weights. No weight can be more than 50 kg below 50 kg, but a wrong unit can put it thousands of kilograms above.

## Coming Up With The Solution

### Example 1: the number 3

Usual weight 50 kg, units kg, gram and maund of 40 kg. The number 3 is 3 kg, 0.003 kg or 120 kg. The `far` values are 16.67, 16,666.67 and 2.4, so it was maunds: 120 kg.

**Why this example?** By subtraction 3 kg is 47 away and 120 kg is 70 away, so the other rule would choose wrongly.

### Brute force

For each entry without a unit, try all units and remember the best. With 20,000 entries and 6 units this is 120,000 steps, so it passes; the arrays do it without a loop.

### Optimal

Make a table with one row for each entry and one column for each unit: weight times factor, divided by the item's usual weight. Take the larger of each value and its reciprocal. In every row mark what ties with the smallest and take the first mark. Use that unit only where the written one is -1, then multiply by the factor once.

## Writing The Solution

Read the input, call `weights_in_kg`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · u) and the extra space is O(n · u).

Common mistake: Writing `factor[unit]` at once. At -1 it gives the last factor and no error.

**Use what was written, guess only what is missing, and keep a record of the guess.**
