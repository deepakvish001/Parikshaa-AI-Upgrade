## Problem

**Call off at most k non-fixed sessions so that the busiest minute is as small as possible.**

```text
Input    Output
4 1      2
0 10 0
1 3 0
2 4 0
5 7 0
```

The session from 0 to 10 runs across all the others. Calling it off leaves at most 2 running, and with only 1 call off allowed we cannot do better.

## Understand The Problem

- A hall freed at minute `t` can be used again at `t`.
- `k` is an upper limit; calling off fewer is fine.
- Fixed sessions always stay.

> **Note:** Calling off one session does not lower the peak by one: peaks at different times need different sessions.

## Coming Up With The Solution

### Example 1: the newcomer is not the one to drop

Take sessions 0 to 10, 1 to 5 and 6 to 9, with one call off and 1 hall. At minute 1 two are running. Dropping the newcomer 1 to 5 leaves 0 to 10 to collide again at 6. Dropping 0 to 10, which ends latest, solves both clashes.

**Why this example?** Both choices fix minute 1, but only the latest end also helps the future.

### Brute force

Try every set of at most k sessions and compute the peak of the rest. The number of sets is exponential.

### Optimal

Ask the reverse question. For h halls, how few call offs are needed? Go by start time, and whenever h + 1 sessions run, one of them must go now. They all cover this minute, so the best one to remove is the one that reaches furthest, among those allowed. If none is allowed or the budget is used up, h fails. More halls never hurt, so binary search h between 0 and n. Two heaps give one check in O(n log n).

## Writing The Solution

Read the input, call `fewestHalls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fewest-halls-after-dropping-bo-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: answering peak minus k, or dropping whichever session started last.

**When a clash forces a removal, remove the interval that blocks the future longest.**
