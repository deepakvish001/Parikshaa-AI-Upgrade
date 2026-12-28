## Problem

**From a table of counts, work out the agreement and two measures that take the luck out of it.**

```text
Input   Output
1       0.666667 0.500000 0.507093
3
4 1 1
2 3 1
1 0 5
```

The two agree on 12 of 18 photos, 0.666667. Luck alone gives 1/3, so half of the open room is filled: kappa is 0.5.

## Understand The Problem

- Rows belong to the doctor and columns to the app.
- The luck uses the habits of both sides, not one in K.
- A denominator of 0 makes that measure `0`.

> **Note:** The counts are whole numbers, but only shares matter. A table with every count doubled has the same three answers.

## Coming Up With The Solution

### Example 1: an app that has a habit

Take the table with rows 8, 0 and 1, 1. They agree on 9 of 10. Row totals are 8 and 2, column totals 9 and 1. Luck is (72 + 2) / 100 = 0.74. Kappa is 0.16 / 0.26 = 0.615. For mcc the denominator is the root of 0.32 · 0.18, which is 0.24, so mcc is 0.667.

**Why this example?** An agreement of 0.9 sounds great, and luck alone already gives 0.74 of it.

### Brute force

Add up the cells one by one with numbers that never overflow. It is right, but slow in plain Python when many large tables come.

### Optimal

Sum along the rows, along the columns and over the diagonal. Divide each sum by the total at once. The luck is then one dot product of the two share vectors, and the two spreads are 1 minus the dot product of each vector with itself. Check for a zero denominator before dividing.

## Writing The Solution

Read the input, call `beyond_luck`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(K^2) and the extra space is O(K).

Common mistake: Squaring the total as a 64-bit whole number. With 250 names and counts near a million the total is about 60 billion and its square does not fit; NumPy gives a wrong number without any error.

**Turn counts into shares first, then ask what luck would have done.**
