## Problem

**For every section of a tree, count the ranges of consecutive numbers among all numbers in its subtree.**

```text
Input         Output
6             2 3 2 1 1 1
1 1 2 2 3
5 9 6 4 6 8
```

In sample 1, section 2 holds 9, 4 and 6, so it needs 3 ranges. The root holds 4, 5, 6, 8 and 9. Number 5 closes the hole between 4 and 6, so only `4-6` and `8-9` remain.

## Understand The Problem

- `num[i]` is the one number on the own shelf of section `i`; a collection also takes everything below.
- Copies of a number count once.
- A range ends where the next number is missing.

> **Note:** Parents have smaller numbers than their children, so walking from section `n` down to `1` finishes every child before its parent.

## Coming Up With The Solution

### Example 1: a number that closes a hole

Take a set with 2 and 4: two ranges. Now 3 arrives. It has both neighbours, so the count changes by 1 - 1 - 1 = -1, and one range `2-4` is left. Then 9 arrives with no neighbour, and the count goes back up to 2.

**Why this example?** One insertion can raise the count, keep it or lower it, depending only on two lookups.

### Brute force

Collect the numbers of each subtree, sort them and count the breaks. In a chain of 50000 sections the subtrees hold about 1.25 billion numbers in total, far too many for the limit.

### Optimal

A section's set is the union of its children's sets and its own number, so reuse the largest of these sets and insert the others into it. Before pouring, swap the two sets (and their counts) if the child's set is larger. With different numbers, a moved number lands in a set at least twice as large as its old one, so it moves at most about 16 times; repeated numbers only remove work later, and the total stays O(n log n). When a new number `x` enters, it first counts as its own range, then each existing neighbour `x - 1` or `x + 1` joins it and removes one range. A number that is already there changes nothing.

## Writing The Solution

Read the input, call `rangeCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:catalogue-sections-number-rang-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: swapping the sets but forgetting to swap the range counts that belong to them.

**Pour small into large, and fix the answer from what each new element touches.**
