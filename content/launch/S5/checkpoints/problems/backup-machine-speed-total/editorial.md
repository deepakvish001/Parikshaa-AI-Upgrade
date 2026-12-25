## Problem

**Sum the second largest speed over every block of two or more machines.**

```text
Input     Output
4         22
5 2 7 4
```

The line 5 2 7 4 has six blocks, with backups 2, 2, 4, 5, 4 and 5. Their sum is 22.

## Understand The Problem

- A block has at least two neighbouring machines.
- Two equal largest speeds give a backup equal to the largest.
- The total is up to about 5 · 10^15, so use a 64-bit type.

> **Note:** Treat equal speeds as ranked by position, so that every block has exactly one backup machine.

## Coming Up With The Solution

### Example 1: one fast machine between two slow ones

Take 3 9 4. The slowest is 3: the block 3 9 has exactly one faster machine, so 3 counts once. Delete it. Now 4: the block 9 4 and the block 3 9 4 use it, so it counts twice. The sum is 11.

**Why this example?** Deleting the 3 makes the longer block still countable through positions, not only through list neighbours.

### Brute force

Extend every block from its left end and keep the two largest. There are about 5 · 10^9 blocks, which is too many.

### Optimal

Sort machines by speed, then position. Keep all machines in a doubly linked list with sentinels at positions 0 and n+1. For the current one x, every machine still listed is stronger. With the stronger neighbour a on the left, the block may start after left[a] up to a, and end from x up to before b. This gives (a-left[a])·(b-x) blocks; the right side is symmetric. Add their count times the speed, then delete x.

## Writing The Solution

Read the input, call `backupTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:backup-machine-speed-total-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: multiplying two large gaps in 32-bit arithmetic.

**Deleting in sorted order turns a linked list into a finder of larger neighbours.**
