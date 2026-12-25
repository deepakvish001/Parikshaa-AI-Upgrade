## Problem

**Choose an entrance and turn paths so that all enclosures are reachable, with one free turn.**

```text
Input   Output
5       2 0
2 1 5
2 3 4
4 3 7
3 5 1
```

From enclosure 2 only the path from 4 to 3 points the wrong way, and it is turned for free.

## Understand The Problem

- For a fixed entrance, exactly the paths pointing towards it must be turned.
- The free turn should go to the most expensive of them.
- If no path is wrong, the cost is 0 and nothing is turned.

> **Note:** The largest wrong weight is the hard part, because it cannot be undone by subtraction.

## Coming Up With The Solution

### Example 1: a short line

Take paths 1 to 2 (cost 3) and 3 to 2 (cost 5). From 1 the wrong path costs 5, free gives 0. From 2 both are wrong, 8 minus 5 is 3. From 3 only the first is wrong, 0.

**Why this example?** It shows that the free turn changes which entrances look best.

### Brute force

From every enclosure search the tree, add the wrong costs and keep the largest one. With 50000 enclosures this is billions of steps.

### Optimal

Root at 1. The wrong cost of a child entrance is the parent's plus or minus w. The largest wrong path comes from three places: wrong edges on the route down from the root, wrong edges inside the node's subtree, and wrong edges in side branches. Keep for every node the best and second best child value so that a child can ask for the best of its siblings.

## Writing The Solution

Read the input, call `bestGate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:zoo-gate-one-free-turn-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: choosing the entrance before applying the free turn.

**A sum rerooted by ±w is easy; a maximum needs the two best children.**
