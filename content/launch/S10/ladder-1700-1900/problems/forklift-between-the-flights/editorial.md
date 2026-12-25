## Problem

**Order the pallet moves so that the last one ends as early as possible, with no move running into a block.**

```text
Input   Output
3 2     12
3 4 2
8 10
20 22
```

The gap before minute 8 takes 4 + 3 = 7 minutes, and the last pallet goes after the first block.

## Understand The Problem

- A move must lie wholly inside a free gap.
- Waiting is allowed, pausing is not.
- With at most 16 pallets, a state can be the set of pallets already moved.

> **Note:** Greedy choices fail here. Filling a gap with the longest pallet first may leave a hole that two other pallets would have filled exactly.

## Coming Up With The Solution

### Example 1: one gap and four pallets

Pallets 5, 4, 3, 3 and a gap of 10 before a long block until minute 30. Longest first puts 5 and 4 there, which wastes 1 minute, and the two pallets of 3 end at minute 36. Putting 4, 3 and 3 before the block fills all 10 minutes, and the pallet of 5 ends at minute 35.

**Why this example?** It shows that the best content of a gap depends on what is left for later.

### Brute force

Try all `n!` orders. For 16 pallets this is about `2 · 10^13`, far too slow.

### Optimal

Let `best[set]` be the earliest minute at which exactly these pallets are done. An earlier finish is never worse, so one number per set is enough. To add pallet `i` to a set finished at `T`, take the first gap ending after `T`. If `max(T, gap start) + t[i]` fits, that is the new time. If not, take the next gap that is long enough for `t[i]`; a table `jump[i][gap]` gives it at once. The answer is `best` of the full set. The work is about `16 · 65536` steps plus the table.

## Writing The Solution

Read the input, call `earliestFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:forklift-between-the-flights-run]]

The time complexity is O(2^n · (n + log m) + n · m) and the extra space is O(2^n + n · m).

Common mistake: trying only one greedy order because it passes the small examples.

**When a set of jobs has one best finishing time, do a DP over subsets.**
