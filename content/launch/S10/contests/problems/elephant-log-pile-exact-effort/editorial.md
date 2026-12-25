## Problem

**Write the first plan in dictionary order whose lifts cost exactly k in total.**

```text
Input   Output
2       LLUULU
3 4     -1
3 2
```

For 3 logs and 4, the plan starts with two lifts that cost 1 and 2. One log is left and only 1 is needed, so the pile is emptied before the last lift. For effort 2, three lifts already cost at least 3.

## Understand The Problem

- The effort of a lift is the height of the pile after it.
- The least total is `n`, by alternating `L` and `U`.
- The largest total is `n(n+1)/2`, one tall pile.

> **Note:** Every total between these two can be made.

## Coming Up With The Solution

### Example 1: five logs and effort 8

Lift to height 1, then 2: effort 3, and 5 is needed from three logs. A lift to height 3 would leave 2 for two logs, which is just enough. So lift, then empty the pile and lift twice more alone.

**Why this example?** The third lift is allowed with no slack at all, which shows the exact test.

### Brute force

Try all plans in dictionary order. The number of plans grows like `4^n`, so only very small `n` can be done.

### Optimal

If `k < n` or `k > n(n+1)/2`, print `-1`. Otherwise keep the pile height `h`, the logs not yet lifted `r`, and the effort still needed. A lift to `h + 1` is safe if `h + 1 + (r - 1)` is at most that need, because each later log costs at least 1. If it is not safe, write `U`. After the last lift, empty the pile.

## Writing The Solution

Read the input, call `planPile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:elephant-log-pile-exact-effort-run]]

The time complexity is O(n) for each camp and the extra space is O(n).

Common mistake: lifting as long as this one lift fits, and finding later that the other logs have nothing left to cost.

**For the first string in order, take the small letter whenever the rest can still finish the job.**
