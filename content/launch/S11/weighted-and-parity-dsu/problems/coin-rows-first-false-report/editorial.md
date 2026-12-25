## Problem

**Answer the questions until the first report that cannot be true, and name that report.**

```text
Input        Output
6 8          10
1 1 4 3 10   ?
2 2 5        12
2 1 2        7
1 1 2 2 1
2 1 6
1 5 6 1 1
1 4 6 1 3
2 1 2
```

Line 1 puts coins 4, 5, 6 at 10 above coins 1, 2, 3. Line 4 adds steps of 1, so coins 4 and 6 differ by 2. Line 7 says 3, so it is false.

## Understand The Problem

- A report is `len` separate facts, all with the same `d`.
- A false report only has to fail at one of its places.
- Reading stops at the first false report, so its half-done joins do no harm.

> **Note:** Overlapping stretches such as places 1 and 2 with a long `len` describe an arithmetic progression.

## Coming Up With The Solution

### Example 1: two stretches of four

The report says places 5 to 8 are 2 heavier than places 1 to 4. Join blocks 1 and 5 of length 4. It is new, so join blocks 1 and 5, and 3 and 7, of length 2. Those are new too, so join the single coins 1 and 5, 2 and 6, 3 and 7, 4 and 8. Sending the same report again stops at the top block.

**Why this example?** It shows both the first cost and why a repeat is free.

### Brute force

Join coin by coin. With long stretches this is 25000 times 50000, more than a billion steps.

### Optimal

Layer `k` has a difference union-find over the blocks of length `2^k`, named by their first place. A report of length `len` is covered by two blocks of the largest power of two, which may overlap. To join blocks in layer `k`, find both roots. If they are equal, the difference must be `d`, and then everything below is already known. If not, join them and repeat for the left halves and the right halves in layer `k - 1`. Each layer has at most `n - 1` real joins, so all the work is about `n log n` finds. Questions use layer 0.

## Writing The Solution

Read the input, call `blockReports`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coin-rows-first-false-report-run]]

The time complexity is O((n log n + q) · log n) and the extra space is O(n log n).

Common mistake: Recording the block only at its top layer, so that the single coins never learn it.

**Join big blocks, and push a link down only the first time it is new.**
