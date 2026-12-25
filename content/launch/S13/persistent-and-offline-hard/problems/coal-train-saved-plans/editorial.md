## Problem

**For each question, find how many of the lightest wagons of a saved plan fit into `w` kg.**

```text
Input   Output
8       2
2 0 5   2
2 1 3   0
1 2 4
5 3
4 4
6 3 8
6 5 8
6 1 4
```

Plan 3 has the wagons 4, 5 and 3. With 8 kg the lift takes 3 and 4. Plan 5 has 3 and 5, exactly 8 kg. Plan 1 has only the 5, which is more than 4 kg.

## Understand The Problem

- Every order leaves the old plan as it was, so the plans branch like a tree.
- The order of the wagons matters only for later removals, not for a question.
- Of equal wagons, some may fit and some not.

> **Note:** A train can weigh 6 · 10^10 kg, so sums need 64 bits.

## Coming Up With The Solution

### Example 1: the front is the oldest wagon

Add 4, 9 and 1 at the back: nodes 1, 2, 3, each under the one before. The plan is the path from node 1 to node 3 with top 1. Take the front away: the new front is the node just below the top on the way to node 3, which is node 2. The path 2 to 3 has 9 and 1.

**Why this example?** Moving to the parent works for any other end, but the top node has to go down.

### Brute force

Copy and sort whole trains. With 30000 wagons and 30000 questions this is about 10^9 steps.

### Optimal

Each added wagon becomes a tree node under the end it touches, so every plan is a path. Turning swaps the ends. Removing an end moves it to its parent, or, at the top node, one step towards the other end, found with jump pointers in O(log q). Each node has a persistent tree of counts and sums by weight. Add the trees of both ends, subtract those of the top and its parent, and walk down: take the light half if it fits, else go into it.

## Writing The Solution

Read the input, call `answerCage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coal-train-saved-plans-run]]

The time complexity is O(q log q) and the extra space is O(q log q).

Common mistake: forgetting to move the top node together with the end.

**Versions of a row that changes at its ends are paths in one growing tree.**
