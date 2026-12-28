## Problem

**Find the chance that two dice with `a` and `b` faces show a sum of `s` or more.**

```text
Input   Output
2       0.250000
6 4 8   0.000000
3 3 7
```

With 6 and 4 faces there are 24 pairs, and 6 of them have a sum of 8 or more, so the chance is 0.25.

## Understand The Problem

- Every pair (first number, second number) is one outcome, and there are `a` times `b` of them.
- A sum equal to `s` is also a success.
- A target of 2 or less gives 1, and a target above `a + b` gives 0.

> **Note:** The list of all outcomes is called the sample space. Most questions about chance become easy once that list is written correctly.

## Coming Up With The Solution

### Example 1: a die with 2 faces and a die with 3 faces

The pairs are (1,1), (1,2), (1,3), (2,1), (2,2), (2,3): six in all. For a target of 4 the good ones are (1,3), (2,2) and (2,3). The chance is 3/6 = 0.5.

**Why this example?** The possible sums are 2, 3, 4 and 5, and two of these four are good. That also gives one half here, by luck. For a target of 5 the sums would say 1/4, but only one pair of six is good.

### Brute force

For each first number, find the smallest second number that is enough and count the faces from there. This takes `a` steps, but the limits at both ends need care.

### Optimal

The limits are small, at most 10,000 pairs, so simply look at every pair. In NumPy, adding a column of first numbers to a row of second numbers gives the whole table of sums. Count the cells that are at least `s` and divide by `a * b`.

## Writing The Solution

Read the input, call `reach_chance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a * b) and the extra space is O(a * b).

Common mistake: Treating every sum as equally likely. The largest sum has only one pair, while a middle sum has many.

**First list the equally likely outcomes, then count.**
