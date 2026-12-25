## Problem

**Count the different number lists, read off the roll in order, whose neighbours differ by at least D.**

```text
Input     Output
4 2       11
3 1 3 5
```

The 11 lists are counted once each, even when 3 can be taken from two places.

## Understand The Problem

- A strip keeps the order of the roll but may skip numbers.
- Equal lists count once.
- D = 0 allows every strip.

> **Note:** Counting choices of positions is a different and larger number.

## Coming Up With The Solution

### Example 1: two values taking turns

Take 1 2 1 with D = 1. After 1 the strips are 1. After 2 they are 1, 2, 1 2. After the next 1 the group ending with 1 becomes 1, 2 1, 1 2 1, which includes the old 1. Total 5.

**Why this example?** It shows that the old count of a value must be replaced.

### Brute force

Store every different strip in a set and extend it. The set can double with each number, so it fails after about 25 numbers.

### Optimal

Let group[v] count the different strips ending with v. When v arrives, the group is v alone plus every strip whose last value differs from v by at least D, followed by v. This covers all earlier strips of the group, so assign it. The wanted strips are the total minus the groups of values strictly between v - D and v + D, a range sum in a Fenwick tree.

## Writing The Solution

Read the input, call `countStrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:different-lottery-strips-with-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding to the group instead of replacing it, or not handling D = 0, where the range is empty.

**For different subsequences, keep one count per last value and overwrite it.**
