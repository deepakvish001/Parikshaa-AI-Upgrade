## Problem

**Count the ways to cut a digit string into codes that lie between `lo` and `hi`.**

```text
Input   Output
5 120   3
1156
```

With codes 5 to 120, a single 1 is not allowed. The slip 1156 can be read as 11 5 6, 11 56 or 115 6, so there are 3 readings.

## Understand The Problem

- A code is a number from `lo` to `hi`.
- A code cannot begin with 0.
- Since `hi` is at most 999, a code has at most three digits.

> **Note:** A table over prefixes works, because only the last code matters when you extend a reading.

## Coming Up With The Solution

### Example 1: codes 1 to 20 and the slip 1201

The prefix 1 has 1 way. The prefix 12 has 2 ways. The prefix 120 must end with 20, so it has the 1 way of prefix 1. The prefix 1201 ends with 1 alone, because 201 is too large and 01 starts with 0, so it has 1 way.

**Why this example?** A zero and a small largest code both remove readings, and the table handles them by itself.

### Brute force

Cut one, two or three digits from the front and try again. A string of ones gives an enormous number of cuts, far too many to walk through.

### Optimal

Let `ways[i]` be the readings of the first i digits. Look at the last one, two and three digits. If that piece does not start with 0 and its value lies in the range, add the ways of the prefix before it. The empty prefix has 1 way. Each position checks only three pieces.

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:saree-colour-code-readings-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: checking only the largest code and forgetting the smallest one.

**Look at the last piece and check that it is allowed before you add.**
