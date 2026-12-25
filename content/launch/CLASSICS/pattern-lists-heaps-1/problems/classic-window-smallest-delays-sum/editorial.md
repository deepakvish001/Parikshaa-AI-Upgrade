## Problem

**For every m trains in a row, add the x smallest delays.**

```text
Input         Output
6 4 2         7 5 3
9 7 2 5 3 1
```

The first stretch is 9, 7, 2, 5, whose two smallest are 2 and 5, so 7. The next is 7, 2, 5, 3, giving 5. The last is 2, 5, 3, 1, giving 3.

## Understand The Problem

- A stretch is `m` trains next to each other; there are `n - m + 1` of them.
- Equal delays are different trains.
- A score can reach about 50000000000000, so it needs 64 bits.

> **Note:** Only one train leaves and one joins between two stretches. So we should repair the chosen group, not build it again.

## Coming Up With The Solution

### Example 1: a falling and rising list

Take m = 3, x = 2 and delays 6, 1, 4, 8. The first stretch chooses 1 and 4, sum 5, while 6 waits. Then 6 leaves and 8 joins. It was not chosen, so the chosen group stays 1 and 4 and the score is again 5.

**Why this example?** The leaving train was outside the chosen group, so the sum must not change.

### Brute force

Sort every stretch and add the first x. With m near 25000 and about 25000 stretches, this is hundreds of millions of steps with a log on top.

### Optimal

Keep the x smallest in a max-heap with their sum and the others in a min-heap. Remember for each train whether it is chosen. When a train leaves, fix the count and sum if it was chosen. Put the new train on the correct side, then move tops across until exactly x are chosen. A train that left is thrown away only when it shows up on top.

## Writing The Solution

Read the input, call `smallestSums`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-window-smallest-delays-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the size of a heap as the number of chosen trains, although dead entries are still inside. Another is to guess the side of the leaving train from its value, which fails when delays are equal.

**Heaps cannot delete from the middle, so count the living ones yourself and clean only the top.**
