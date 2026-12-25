## Problem

**Decide whether all the tags can be split into pairs where one number is double the other.**

```text
Input         Output
6             YES
4 0 1 2 0 2
```

The two zeros pair with each other. The tag 1 takes one 2, and the other 2 takes the 4, so every tag is used.

## Understand The Problem

- A pair is `x` and `2x`, so the two numbers always have the same sign, or both are zero.
- Every tag is used exactly once, so the counts of numbers matter, not only which numbers exist.
- Only `YES` or `NO` is asked.

> **Note:** With negative numbers the double is the smaller value: the double of -3 is -6.

## Coming Up With The Solution

### Example 1: a chain with negatives

Take -4, 2, -2, 1. By absolute value the order is 1, then 2 and -2, then -4. The 1 takes the 2. The -2 takes the -4. Nothing is left, so the answer is YES.

**Why this example?** Sorting by plain value would start at -4 and look for -8, which fails although a pairing exists.

### Brute force

Take the first free tag and try every partner that fits, then solve the rest the same way. The number of ways grows like a factorial, so it stops working after about 20 tags.

### Optimal

Look at the unused number with the smallest absolute value, `x`. Its half is closer to zero, so no half is left, and `x` can only be paired with `2x`. That choice is forced. Count all numbers in a map, sort the tags by absolute value, and for each tag that is still unused remove one `x` and one `2x`. If no `2x` is left, stop with `NO`. Zero works by itself, since it takes another zero.

## Writing The Solution

Read the input, call `canPairAll`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mela-tags-double-pairs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by value. Negative numbers then come in the wrong order. Another one is to check only that a partner exists and forget the counts.

**Start from the element that has only one possible partner.**
