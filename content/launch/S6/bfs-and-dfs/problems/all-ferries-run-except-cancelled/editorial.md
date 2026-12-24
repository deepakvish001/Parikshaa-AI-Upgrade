## Problem

**From island s, find the largest ride distance, how many islands have it, and how many are out of reach.**

```text
Input   Output
5 7 1   4 1 0
1 3
1 4
1 5
2 4
2 5
3 5
2 1
```

From island 1 only island 2 is open, then each island opens only the next one. So the distances are 0, 1, 2, 3 and 4.

## Understand The Problem

- Every ferry that is not in the list runs.
- A cancellation blocks one direction only.
- Island s counts at distance 0.

> **Note:** There can be almost 10^10 running ferries, so they cannot be listed.

## Coming Up With The Solution

### Example 1: one blocked ferry

Take 4 islands, s = 1, and cancel only 1 to 4. Islands 2 and 3 are 1 ride away. Island 4 waits, then island 2 reaches it. So D is 2, with 1 island there.

**Why this example?** An island blocked from one place is usually reached from another, so it must stay in the waiting list.

### Brute force

From every island try all n islands and skip the cancelled ones. For 10^5 islands this is 10^10 checks.

### Optimal

Keep the unreached islands in a list and search with a queue. From x, go through the list. Islands with a cancelled ferry from x stay in the list. All others get distance plus 1, join the queue and leave the list. An island can stay only as often as there are cancelled ferries, so the total work is n + m.

## Writing The Solution

Read the input, call `farthestIslands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:all-ferries-run-except-cancell-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: cancelling both directions.

**When the missing edges are few, loop over the unvisited nodes instead of the edges.**
