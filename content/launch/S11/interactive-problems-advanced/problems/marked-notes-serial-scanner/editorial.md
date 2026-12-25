## Problem

**Find all k marked serial numbers within k(L + 3) questions.**

```text
Input   Output
16 2    6 7
6 7
```

With 16 notes and 2 marked, a block has 8 notes; the first yes leads to note 6 and the next to note 7.

## Understand The Problem

- A yes means one or more marked notes, never how many.
- The count `k` is known, so you can stop as soon as you have found them all.
- `L` comes from `n / k`, the average gap between marked notes.

> **Note:** A probe that is too large costs many halvings, and one that is too small finds mostly nothing.

## Coming Up With The Solution

### Example 1: three marked among forty

Take n = 40 and k = 3, so L = 3 and a block has 8 notes. Block 1 to 8 says no, one question. Block 9 to 16 says yes: three halvings find note 11. The next block is 12 to 19, not 17 to 24, because it starts right after the found note.

**Why this example?** It shows that the next block starts just after the found note.

### Brute force

Binary search the rest of the vault for each marked note. With n = 10^9 and k = 50000 that is 30 questions each, or 1.5 million, above the limit of 850000.

### Optimal

Let the block size be 2^L, the largest power of two with k times it at most n. Probe the block that starts after the last found note. If it says no, skip it for one question. If it says yes, halve inside it for at most L questions, record the first marked note and start right after it. Empty blocks do not overlap, so there are fewer than 2k of them, and each found note costs at most L + 1. The total stays within k(L + 3).

## Writing The Solution

Read the input, call `findMarked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:marked-notes-serial-scanner-run]]

The time complexity is O(k log(n / k)) questions and the extra space is O(k).

Common mistake: jumping to the next block after a find, which loses a second marked note in the same block.

**Pick the probe size from how dense the answers are.**
