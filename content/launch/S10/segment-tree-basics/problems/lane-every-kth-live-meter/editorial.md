## Problem

**For many walks, total the readings of every k-th connected meter, while meters are cut, connected and read again.**

```text
Input         Output
6 6 2         9
5 3 8 2 7 4   15
3 1 6         17
1 2 0
3 1 6
2 3 10
3 1 5
1 6 0
```

In the first walk all six meters count, so the 2nd, 4th and 6th give 3 + 2 + 4 = 9. Cutting meter 2 shifts every later meter one place forward, and the audited meters change to 8 and 7.

## Understand The Problem

- A walk starts counting at `l`, not at the first meter of the lane.
- A cut meter is not counted and is never audited.
- A new reading does not connect a cut meter.

> **Note:** One cut changes the rank of every meter after it, so ranks must not be stored per meter.

## Coming Up With The Solution

### Example 1: two blocks joined

Take k = 3, a left block with 4 live meters and a right block whose readings are 2, 6, 5. Inside the whole, the right meters are the 5th, 6th and 7th. Only the 6th is audited, which is the 2nd of the right block.

**Why this example?** It shows that the right block is not read with its own ranks. They move by the size of the left block.

### Brute force

Walk from l to r for every event of type 3 and count. That is up to 30000 steps for each of 30000 walks, about 900 million.

### Optimal

Each node keeps how many meters are live and `k` sums: the readings at local ranks 0, 1, ..., k-1 modulo k. When two children join, a right rank `j` becomes `j + leftCount` modulo `k`. So rotate the right sums and add. A change rebuilds the path to the root. A walk visits its blocks from left to right. With `before` meters already counted, each block gives exactly one of its sums: the one at local rank `k - 1 - before` modulo `k`.

## Writing The Solution

Read the input, call `inspectionTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lane-every-kth-live-meter-run]]

The time complexity is O((n + q · log n) · k) and the extra space is O(n · k).

Common mistake: adding the blocks of a query in any order. The shift depends on what stands to the left, so the order matters.

**When a rank shifts, keep one answer per possible shift inside each node.**
