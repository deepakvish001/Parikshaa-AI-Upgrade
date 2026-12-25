## Problem

**Pick jars so that different strengths are more than d apart, with the largest total.**

```text
Input       Output
5 2         15
3 4 4 6 7
```

Strengths 4, 4 and 7 add up to 15. Strength 6 cannot join 4, and taking 3 with 6 gives only 9.

## Understand The Problem

- `s[i]` is the strength of one jar.
- Equal strengths never clash.
- Different strengths must differ by more than `d`.

> **Note:** If one jar of a strength is picked, all of them can be picked, since they clash with nothing new.

## Coming Up With The Solution

### Example 1: a gap that must be bigger than d

Take strengths 2, 2, 5, 6 and d = 2. Totals are 4 for value 2, 5 for value 5 and 6 for value 6. Value 2 and 5 differ by 3, so they join: 9. Value 2 and 6 give 10. Values 5 and 6 clash. The answer is 10.

**Why this example?** It shows that the values, not the jars, are what we decide on.

### Brute force

Try every set of jars and check every pair. With 100000 jars there are far too many sets.

### Optimal

Add the jars of each strength into `total[v]`. Then go through strengths from 1 up. Either skip `v` and keep `best[v - 1]`, or take it, and then the last allowed strength is `v - d - 1`. So `best[v] = max(best[v-1], total[v] + best[v-d-1])`.

## Writing The Solution

Read the input, call `strongestBlend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-jars-strength-clash-run]]

The time complexity is O(n + M), M is the largest strength and the extra space is O(M).

Common mistake: using `best[v - d]`, which lets strengths exactly `d` apart together.

**Turn jars into totals per value, then decide value by value.**
