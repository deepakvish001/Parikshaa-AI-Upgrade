## Problem

**Find the fewest trail walks that reach every calling hut, starting at the gate.**

```text
Input         Output
6             6
0 0 0 1 0 1
```

Four trails lead to calls. Walking all of them down and back costs 8. She does not return from the last one, 2 trails down, so 6.

## Understand The Problem

- `1` marks a call and `0` a quiet hut.
- A quiet hut may still be on the way to a call.
- She can stop anywhere.

> **Note:** A branch without any call is never entered.

## Coming Up With The Solution

### Example 1: one near call and one deep call

Take `0 1 0 -1 -1 1`. The left hut calls, 1 trail down. The right hut is quiet but has a calling child, 2 trails down. Three trails are needed. Twice that is 6, minus 2 gives 4: go left, come back, then go to the deep hut and stop.

**Why this example?** It shows why she should finish at the deepest call.

### Brute force

For every trail, search the whole part below it for a call. Correct, but a line of 10000 huts takes about 50 million steps.

### Optimal

A trail is needed exactly when some hut below it has called. Every needed trail must be walked down, and walked back up unless it is on the path to the final hut. The saving is the length of that path, so choose the deepest calling hut as the end. One recursion returns whether a side has a call, adds the needed trails and records the greatest depth of a call.

## Writing The Solution

Read the input, call `shortestRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ranger-reaches-every-calling-h-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: doubling the needed trails and forgetting that the last path is not walked back.

**Double what is needed, then save the longest way.**
