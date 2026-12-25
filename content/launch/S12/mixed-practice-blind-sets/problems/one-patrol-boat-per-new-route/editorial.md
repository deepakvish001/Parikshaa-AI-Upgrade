## Problem

**After each new route, find the best total of safe islands and how many different sets of safe islands reach it.**

```text
Input     Output
4 4       5 1
5 3 3 8   8 2
1 2       16 2
2 3       19 1
3 4
4 1
```

Routes 1-2, 2-3, 3-4 build a line, which always leaves one island out, the cheapest one. The route 4-1 closes the line into a ring, so no island is left out and the score is 19.

## Understand The Problem

- A boat covers one end of its own route only.
- An island needs one boat; more boats add nothing.
- The count is about sets of islands, not about where boats stand.

> **Note:** An island with no route is its own group, and it is the island left out there.

## Coming Up With The Solution

### Example 1: two small trees that join

Islands worth 2 and 6 are joined, and islands worth 2 and 9 are joined. Each tree loses a 2, one way each. Join the two trees by the islands worth 6 and 9. The new tree loses only one island, and it has two islands worth 2, so 2 sets remain. The score is 19 minus 2, which is 17.

**Why this example?** It shows that joining trees changes both the loss and the number of choices.

### Brute force

After every route, search the whole graph for groups and check each one. With 40000 routes this is about 10^9 steps.

### Optimal

Take one connected group with `V` islands. It has at least `V - 1` routes. With exactly `V - 1` it is a tree: root it at any island, give each boat to the lower end of its route, and only the root is left out. So the best is to leave out one smallest island, and each smallest island gives a different set. With `V` or more routes there is a cycle, and every island is safe. So a union-find needs three facts per group: smallest treasury, its number of islands, and a cycle flag. The answer is the total minus one minimum for each tree, and the product of the counts. Use a modular inverse to remove an old count.

## Writing The Solution

Read the input, call `patrolReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-patrol-boat-per-new-route-run]]

The time complexity is O((n + m) · log P) and the extra space is O(n).

Common mistake: ignoring a route whose two ends are already joined. That route closes a cycle and saves the last island.

**Edges choosing ends: a group loses at most one vertex, and only if it is a tree.**
