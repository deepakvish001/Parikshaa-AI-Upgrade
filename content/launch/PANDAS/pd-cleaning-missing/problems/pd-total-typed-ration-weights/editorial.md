## Problem

**How do you add up typed weights and count the ones that are not numbers?**

```text
Input           Output
1               65.00 1
4
25 30 five 10
```

The entries 25, 30 and 10 are numbers and add to 65. The word five is not a number for the computer, so the bad count is 1.

## Understand The Problem

- Every entry is text, also the good ones.
- A good entry may be a fraction or negative.
- A bad entry adds nothing and is counted.

> **Note:** `12kg` looks useful, but guessing what was meant is not our job.

## Coming Up With The Solution

### Example 1: one typing slip in three entries

Take `3.5`, `4kg`, `-1`. Converting gives 3.5, `NaN` and -1. The sum skips `NaN`, so it is 2.5. One value is missing, so one entry was bad.

**Why this example?** it has a fraction, a negative number and a bad entry that contains a digit.

### Brute force

Test the shape of each entry with a pattern, then convert and add the good ones. It works, but you must get the pattern right for signs and dots.

### Optimal

`pd.to_numeric(weights, errors="coerce")` converts the whole Series and puts `NaN` where the text is not a number, in place of raising an error. `sum` leaves out `NaN` by itself, and `isna().sum()` counts the bad entries. An empty register gives 0 and 0.

## Writing The Solution

Read the input, call `total_weight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only entries for which `isdigit` is true, which loses fractions and negative numbers; or pulling digits out of bad text.

**Coerce first, then count what became missing.**
