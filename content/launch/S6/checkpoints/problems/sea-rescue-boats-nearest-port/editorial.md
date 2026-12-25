## Problem

**Give every harbour to its nearest boat and count each boat's harbours.**

```text
Input   Output
7 5 2   2 4 1
1 2
2 3
3 4
4 5
6 2
5 1
```

Base 1 gets harbours 1, 2, 6 and, by the tie rule, 3. Base 5 gets 5 and 4, and harbour 7 is cut off.

## Understand The Problem

- Distance is the number of routes.
- Ties go to the smaller base number, not to the order of the list.
- Counts are printed in the order of the list.

> **Note:** Harbours without any path to a base are counted at the end.

## Coming Up With The Solution

### Example 1: a short line

Take a line 1-2-3-4 with bases 4 and 1. Harbour 2 is one hour from 1, harbour 3 one hour from 4. Each boat serves 2 harbours.

**Why this example?** It shows that both searches must move at the same speed.

### Brute force

Search from each base and keep the best pair for every harbour. With 25000 bases this is far too slow.

### Optimal

Sort the bases, set each one as its own owner and put them all in a single queue. Pop harbours in order; each neighbour without an owner gets the owner of the popped harbour. Because the queue holds nearer harbours first, and within the same distance keeps the smaller owners first, the first claim is always the right one.

## Writing The Solution

Read the input, call `portsServed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sea-rescue-boats-nearest-port-run]]

The time complexity is O(n + m + k log k) and the extra space is O(n + m).

Common mistake: putting bases in the order given, which breaks the tie rule.

**Many sources are just one search with a longer starting queue.**
