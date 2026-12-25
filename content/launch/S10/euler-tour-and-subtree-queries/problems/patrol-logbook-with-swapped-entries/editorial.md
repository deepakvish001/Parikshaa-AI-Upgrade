## Problem

**After each swap, say whether the list of villages can be the first-visit order of the patrol.**

```text
Input     Output
4 3       NO
1 1 2     YES
1 2 4 3   NO
3 4
2 3
3 4
```

The roads are 2-1, 3-1 and 4-2. The first correction gives 1 2 3 4, and 4 cannot follow 3 because its parent 2 is not 3 or above 3. The second gives 1 3 2 4, where every parent is the previous village or above it. The third gives 1 3 4 2, and 4 cannot follow 3.

## Understand The Problem

- `parent[v]` is the village above `v`.
- A correction changes the log for good.
- The patrol finishes a whole branch before it takes another one.

> **Note:** A branch once left is never entered again.

## Coming Up With The Solution

### Example 1: a fork with one long side

Take roads 2-1, 3-2, 4-1. In the log 1 2 3 4 each pair is fine: 2 after 1 (parent 1), 3 after 2 (parent 2), 4 after 3 (parent 1 is above 3). In the log 1 2 4 3 the pair 4, 3 fails, because the parent of 3 is 2 and 2 is not 4 or above 4.

**Why this example?** It shows a legal long climb and an illegal return to a branch already left.

### Brute force

After every swap replay the log with a stack of the current path. With 30000 swaps on 40000 villages this is about 1.2 billion steps.

### Optimal

Between two first visits a and b the patrol only climbs and then takes one new road down, so parent[b] must be a or above a. This is also enough: if every pair obeys it, then by induction the visited villages always hang together, and no branch can be entered again after it was left, because its root is no longer above the latest village. So count the broken pairs. A swap changes only pairs next to the two positions, at most four different ones. Test a pair with entry and exit times. The log is possible exactly when the count is zero; this also forces village 1 to be first.

## Writing The Solution

Read the input, call `checkLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:patrol-logbook-with-swapped-en-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: counting a shared pair twice when the two positions are neighbours.

**A global order rule can hide a rule about neighbours, and neighbour rules survive updates.**
