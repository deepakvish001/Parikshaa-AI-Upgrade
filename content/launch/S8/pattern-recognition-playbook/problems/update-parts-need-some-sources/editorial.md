## Problem

**Find the second at which the last part finishes when each part waits for any `k` of its sources.**

```text
Input         Output
4             9
5 0 0
2 0 0
9 0 0
3 2 3 1 2 3
```

Parts 1, 2 and 3 finish at 5, 2 and 9, so part 4 starts at 5, finishes at 8, and the answer is 9.

## Understand The Problem

- `k` is how many sources are needed, not which ones.
- Sources may form circles; some parts may then never start.
- A part with `k` = 0 starts at once even if it lists sources.

> **Note:** A long chain can push times past 2^31.

## Coming Up With The Solution

### Example 1: two ways into one part

Take part A (10 s), part B (1 s), part C (1 s, needs B) and part D (1 s, needs 1 of A and C). B finishes at 1, then C at 2, so D starts at 2 and finishes at 3, long before A is done at 10. The last part is A, so the answer is 10.

**Why this example?** It shows that the source that is ready first decides the start, even if it is deeper in the chain.

### Brute force

Keep picking the unfinished part that can finish earliest, scanning every part and its sources. For 30000 parts this is about a billion steps or more.

### Optimal

A part with `k` sources needed starts when the `k`-th of its sources finishes, in time order. So handle the finishes from earliest to latest. Put every part with `k` = 0 in a min-heap with its own time. Take the earliest finish, and for each part that lists it, lower its counter by 1. When the counter reaches exactly 0, this was its `k`-th source, so push it with `time + t`. Later sources push the counter below 0 and change nothing. If fewer than `n` parts ever leave the heap, the rest can never start.

## Writing The Solution

Read the input, call `finishTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:update-parts-need-some-sources-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: working in the order parts are found, or waiting for all sources.

**If something starts at the k-th arrival, handle arrivals in time order and count.**
