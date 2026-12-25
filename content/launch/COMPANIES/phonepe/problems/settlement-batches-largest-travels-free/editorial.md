## Problem

**Cut the records into at most k batches so that the heaviest load is as small as possible, where the largest record of a batch is free.**

```text
Input         Output
6 2           7
4 9 3 5 8 2
```

With two batches, `4 9 3` has load 7 and `5 8 2` has load 7. No other cut gets a smaller heaviest load than the printed answer allows.

## Understand The Problem

- A batch is a run of neighbouring records.
- Its load is its sum minus its one largest size.
- A batch with a single record has load 0.

> **Note:** The free record is chosen by size, not by position.

## Coming Up With The Solution

### Example 1: one batch against two

Take sizes 6, 2, 9, 4. With one batch the 9 is free and the load is 12. With two batches, cut into 6 2 and 9 4: the loads are 2 and 4, so the answer drops to 4. Another cut, 6 2 9 and 4, gives 8 and 0, which is worse.

**Why this example?** It shows that a cut can help by giving a large record its own batch to be free in.

### Brute force

Try every set of cuts with a table of prefixes and batch counts. For 100000 records this is far beyond any time limit.

### Optimal

Guess a limit T and ask whether at most k batches are enough. Adding a record changes sum minus largest by the smaller of the new size and the old largest, so the load never goes down. That makes the greedy safe: extend the batch while its load is at most T, else start a new one. The answer to the question only turns from no to yes as T grows, so binary search T between 0 and the total minus the largest.

## Writing The Solution

Read the input, call `smallestHeaviest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:settlement-batches-largest-tra-run]]

The time complexity is O(n log S), S is the total size and the extra space is O(1) besides the input.

Common mistake: pasting the usual split of an array by sums. It forgets the free record and answers far too much.

**When a cost only grows as a part grows, filling greedily checks a guess.**
