## Problem

**Make one row of all baskets where no kind stands side by side more often than its limit.**

```text
Input   Output
2       1 1 2 1 1 2
4 2
2 1
```

There are 4 baskets of kind 1 and 2 of kind 2. The row 1 1 2 1 1 2 has runs of at most 2 and 1.

## Understand The Problem

- Every kind has its own limit.
- Any valid row is accepted.
- `-1` means some kind cannot be separated enough.

> **Note:** The question has two parts: when is it possible, and how to build it.

## Coming Up With The Solution

### Example 1: three of one kind between two others

Take counts 3 and 2 with limits 1 and 1. Kind 1 must go first, giving 1 2 1 2 1. Starting with kind 2 leaves three baskets of kind 1 and only one basket to separate them.

**Why this example?** A choice can look legal now and still end in a dead row.

### Brute force

Search all rows with memory of the counts left. With 100000 baskets the number of states is far too large.

### Optimal

If there are o other baskets, they cut kind i into at most o + 1 groups, so `c[i] ≤ lim[i] · (o + 1)` is needed, and it is enough. Build the row one basket at a time. While a run of kind x with length `now` is going, x has one group less than full: its room is `lim[x] · (o + 1) − now`. A choice is safe if every kind fits in its room. A safe choice always exists when the start was possible, so no step is ever undone.

## Writing The Solution

Read the input, call `buildRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:baskets-on-counter-run-limits-run]]

The time complexity is O(N · m²), N is the number of baskets and the extra space is O(N).

Common mistake: placing any kind that the current run allows, without checking the rest. The row then ends with one kind that cannot be separated.

**Find the exact bound first, then keep it true after every step.**
