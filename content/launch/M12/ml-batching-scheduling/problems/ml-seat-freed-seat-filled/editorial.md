## Problem

**For two ways of filling `b` slots, find the step in which each request ends and the share of slots used.**

```text
Input   Output
1       1 4 7
3 2     1 4 4
0 0 0   0.571429 1.000000
1 4 3
```

The slot of the first request is free after step 1. Groups leave it empty until step 5, slot by slot fills it in step 2.

## Understand The Problem

- Arriving at the end of step s means running from step s + 1 on.
- A group may start with fewer than `b` requests; late ones wait for the next group.
- The use counts idle steps before the last token.

> **Note:** Real servers must also read the prompt of a new request, which this simulation leaves out.

## Coming Up With The Solution

### Example 1: a late guest

Two slots, arrivals 0, 1, 1 and needs 3, 2, 2. With groups the first runs alone in steps 1 to 3, the others in 4 and 5: ends 3, 5, 5. Slot by slot the second enters after step 1 and ends in 3. The third enters after step 3 and ends in 5.

**Why this example?** The first group starts with one request although two slots are free.

### Brute force

Play every step and touch every slot. With one slot and 30,000 requests that is tens of millions of steps.

### Optimal

Between entries nothing is decided, so work out entries only. A group enters at the later of its first arrival and the end of the last group; a binary search finds who is here. For slot by slot keep the free steps of the slots in a heap: each request takes the smallest, or its own arrival if that is later. Requests enter in order, so this is exactly the rule.

## Writing The Solution

Read the input, call `two_ways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n + b).

Common mistake: Waiting for `b` requests before a group starts. The rule takes those who are here.

**The longest request holds a group, only its own slot otherwise.**
