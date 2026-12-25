## Problem

**List every road whose closing, on its own, leaves no loop.**

```text
Input   Output
4 5     2 3 4
1 2
2 3
3 4
4 1
1 3
```

The big loop is 1, 2, 3, 4 and the short cut from 1 to 3 makes a second loop 1, 3, 4. Both use roads 3 and 4, and road 5 only one of them.

## Understand The Problem

- Exactly one road is closed, and every loop must disappear.
- Road numbers follow the input order.
- With no loop at all the output is `-1`, not `0`.

> **Note:** A good road lies on every loop of the map.

## Coming Up With The Solution

### Example 1: two loops with a common road

Take roads 1 to 2, 2 to 1, 2 to 3 and 3 to 1, numbered 1 to 4. The loops are 1, 2 and 1, 2, 3. Only road 1, from 1 to 2, is in both. Closing road 2 still leaves the loop through 3.

**Why this example?** It shows that testing one loop's roads is needed, because not all of them work.

### Brute force

Close each of the 10000 roads and check the whole map each time, about 100 million steps in all.

### Optimal

A road that is not on some loop cannot break that loop. So find any one loop by depth-first search, keeping the road used to reach each town; when a road points to a town still on the stack, walk back to collect the loop. It has at most `n` roads. For each, skip it and repeatedly remove towns with no incoming road; if all `n` towns go, the road is good. That is at most 500 checks.

## Writing The Solution

Read the input, call `roadsToClose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-road-to-close-break-loops-run]]

The time complexity is O(n · (n + m)) and the extra space is O(n + m).

Common mistake: taking all the roads of the first loop as the answer without testing them.

**Every answer lies on any one cycle, so test only those few.**
