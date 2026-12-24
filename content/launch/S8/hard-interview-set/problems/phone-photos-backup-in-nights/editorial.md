## Problem

**Cut the photos into at most `k` nights so that the longest night is as short as possible.**

```text
Input         Output
6 3           13
4 2 5 3 6 1
```

With a limit of 13 the nights are 4 and 2, then 5 and 3, then 6 and 1, which is three nights. With a limit of 12 the greedy filling needs five nights, so 13 is the answer.

## Understand The Problem

- A night is a block of neighbouring photos; you cannot reorder them.
- A night costs its sum plus its largest photo, so the largest photo counts twice.
- Using fewer than `k` nights is allowed.

> **Note:** Even a single photo costs twice its size, so no limit below twice the biggest photo can work.

## Coming Up With The Solution

### Example 1: a small day of photos

Take photos 3, 3, 8, 2 and 2 nights. A limit of 12 gives a first night of 3 and 3 (cost 9). Adding 8 would cost 22, so 8 starts night two; adding 2 would cost 18. That is three nights, too many. A limit of 18 puts 8 and 2 together and needs two nights.

**Why this example?** It shows that one big photo changes the cost of the whole night that holds it.

### Brute force

For every number of photos and nights, try every start of the last night. This is about `k · n²` steps, far too slow for 100000 photos.

### Optimal

If the nights fit under a limit `T`, they also fit under any larger limit, so we can binary search `T`. For a fixed `T`, keep adding the next photo while the sum plus the largest stays within `T`; otherwise open a new night. Filling greedily is best because adding photos never makes a night cheaper, so ending a night later leaves less work for the others. Count the nights and compare with `k`.

## Writing The Solution

Read the input, call `longestNight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:phone-photos-backup-in-nights-run]]

The time complexity is O(n log S), S is the total upload time and the extra space is O(1) besides the input.

Common mistake: searching with the plain sum and adding the biggest photo at the end. The cuts then fall in the wrong places. Totals also pass two billion, so use 64-bit numbers.

**When the answer is a limit and a bigger limit is always easier, search the limit and check it greedily.**
