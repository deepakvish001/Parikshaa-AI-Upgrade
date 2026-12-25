## Problem

**Find the richest voyage, its fewest lanes and how many voyages achieve both.**

```text
Input   Output
4 5     7 2 2
1 2 3
1 3 3
2 4 4
3 4 4
1 4 5
```

The routes through ports 2 and 3 both earn 7 with 2 lanes, so the count is 2.

## Understand The Problem

- Lanes are one way and there are no cycles.
- Coins can be negative, so a longer route is not always worse or better.
- Parallel lanes make different voyages.

> **Note:** Port numbers need not follow the direction of the lanes, so you cannot simply loop from 1 to n.

## Coming Up With The Solution

### Example 1: a short cut against a longer way

Take lanes 1 to 2 with 2 coins, 2 to 3 with 2, and 1 to 3 with 4. Both routes earn 4. The direct one has 1 lane and the other has 2. So the answer is 4 1 1.

**Why this example?** Equal coins with different lengths test the second rule.

### Brute force

Walk every route from port 1 and keep the best. A chain of small choices has exponentially many routes.

### Optimal

Handle ports in an order where every incoming lane comes first: start with ports that have no incoming lanes, and release a port when its last one is done. For each port keep the most coins, the fewest lanes for that, and the number of routes. Each lane offers a new triple to its end. If it is better, replace; if it is equal, add the counts. Ports that port 1 cannot reach pass nothing on.

## Writing The Solution

Read the input, call `bestVoyages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trade-lanes-richest-shortest-r-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: starting every port with zero coins, which invents routes that do not begin at port 1.

**In a graph without cycles, one pass in topological order can carry any best-and-count pair.**
