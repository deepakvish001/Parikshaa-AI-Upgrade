## Problem

**For every exchange village find the cable bill after making one path from it free.**

```text
Input   Output
5 2     1 5 4 3 1
1 2 4
2 3 1
2 4 3
4 5 2
```

With the exchange in village 1, four, one, two and one villages lie behind the roads, so they need 2, 1, 1 and 1 cables.

## Understand The Problem

- The number of cables on a road depends on the side away from the exchange.
- The free path starts at the exchange and should save the most.
- Saving the most is not the same as going farthest.

> **Note:** A best path goes on to a leaf, since a road never has a negative bill.

## Coming Up With The Solution

### Example 1: a line of three

Take villages 1, 2, 3 in a line, roads 4 and 6, K = 2. From village 1 the roads need one cable each, so 10, and the free path covers both, leaving 0. From village 2 the roads cost 4 and 6, and the path takes 6, leaving 4.

**Why this example?** It shows that a path cannot go both ways from the exchange.

### Brute force

For each of the n exchanges search the tree and pick the best path. At 40000 villages this is billions of steps.

### Optimal

Root the tree at village 1. Each road gets a price downward from the size below, and a price upward from the other villages. The total for the root is the sum of the downward prices. Moving the exchange to a child replaces one downward price by the upward one. The free path is the largest bill path from r. Keep for each village the two best branches below. Then go from the root down: the path through the parent is the upward price plus the better of the parent's path above and its best branch that does not come back.

## Writing The Solution

Read the input, call `exchangeCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:free-duct-route-from-every-exc-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using the same price in both directions, or letting the path through the parent return to the child.

**When an edge costs differently by direction, keep both prices and reroot as usual.**
