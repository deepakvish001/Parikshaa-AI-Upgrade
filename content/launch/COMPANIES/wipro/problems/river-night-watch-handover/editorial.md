## Problem

**Find the fewest villagers whose shifts, with a handover each time, last the whole night.**

```text
Input    Output
6 10 2   4
0 3
0 4
2 7
3 8
5 9
6 10
```

The choices are `0 4`, `2 7`, `5 9` and `6 10`. Each arrives at least 2 minutes before the one before leaves.

## Understand The Problem

- The first watcher must come at minute 0.
- The handover time is needed between two watchers, not at the end of the night.
- Arriving exactly `h` minutes before is allowed.

> **Note:** Only the leaving minute of the current watcher decides who may follow. A later leaving minute allows everyone an earlier one allows.

## Coming Up With The Solution

### Example 1: a handover that costs one more person

Let L be 10 and h be 2, with shifts `0 6`, `5 10` and `3 7`. Without a handover, `0 6` and `5 10` are enough. With it, `5 10` arrives after minute 4, so take `3 7` first; then the limit is 5 and `5 10` fits. Three people.

**Why this example?** The same shifts give a different answer once the overlap is asked for.

### Brute force

Search all chains level by level: from each watcher try every villager as the next. With 75000 villagers that is billions of checks.

### Optimal

Sort by arrival. With the watch covered up to `end`, everyone with `s ≤ end − h` may come next; take the largest `e`, as it keeps the most choices open. The limit only grows, so one pointer reads each villager once. If the best `e` is not past `end`, print -1.

## Writing The Solution

Read the input, call `fewestWatchers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:river-night-watch-handover-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `s ≤ end`, which solves the problem without the handover.

**When covering a range, take the choice that reaches furthest, and put every extra rule into the test for who may be chosen.**
