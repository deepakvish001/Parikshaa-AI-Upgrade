## Problem

**For each number, find the first place and the length of that entry in a codebook sorted by length, then by dictionary order.**

```text
Input      Output
abac       1 2
4          3 2
4 5 3 10   4 1
           -1
```

For `abac` there are 3 entries of length 1, 3 of length 2, 2 of length 3 and 1 of length 4. Entry 4 is the first of length 2.

## Understand The Problem

- Each different block appears once.
- The answer is the smallest start of the block, not any start.
- Numbers can be far larger than the codebook.

> **Note:** Read the numbers as 64-bit values.

## Coming Up With The Solution

### Example 1: counting by length

Take `aab`. Sorted suffixes are `aab`, `ab`, `b` with LCP 0, 1, 0. Suffix `aab` is new for lengths 1 to 3, `ab` for length 2, and `b` for length 1. So the counts are 2, 2, 1. Number 4 is the second entry of length 2, which is `ab` at place 2.

**Why this example?** It shows that each suffix covers one range of lengths.

### Brute force

Write out every entry. For a message of 50000 letters this is far too many letters to copy.

### Optimal

The suffix at sorted place `p` gives a new block of length `L` exactly when `lcp[p] < L` and the suffix is at least `L` long. So it is switched on at `lcp[p] + 1` and off after its own length. Sort the numbers and raise `L`. The active suffixes, in sorted order, are the entries of this length. A Fenwick tree picks the one needed. The suffixes starting with the same block follow it while the LCP stays at least `L`; a sparse table finds where that ends, and another gives the smallest start.

## Writing The Solution

Read the input, call `lookUp`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:telegraph-codebook-shortest-en-run]]

The time complexity is O((n + q) log n + q log q) and the extra space is O(n log n + q).

Common mistake: returning the start of the picked suffix. It is only the first in dictionary order, not the earliest in the message.

**A suffix is new for one unbroken range of lengths.**
