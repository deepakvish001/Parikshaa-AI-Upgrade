## Problem

**Choose which routes to turn so that turning costs plus the islands' squared imbalances are smallest.**

```text
Input      Output
3 3        7
10 10 10
1 2 5
2 3 5
1 3 7
```

In the first map islands 1 and 3 lean by 2, so they pay 40 each, 80 in all. One turn of the route 1 to 3 for 7 makes every island balanced.

## Understand The Problem

- A turn moves 2 units of difference from one end to the other.
- The payment grows with the square, so large leans are much worse than small ones.
- An island with an odd number of routes can never reach 0.

> **Note:** Every island has `out − in` of the same parity as its number of routes.

## Coming Up With The Solution

### Example 1: a path with a shortcut

Take routes 1 to 2 and 2 to 3, each with turning cost 2, and weights 5, 5, 5. As they are, islands 1 and 3 lean by 1 and -1, island 2 by 0, so the bill is 10. Turning both costs 4 and gives the same leans, so keeping them is best.

**Why this example?** It shows that turning a whole path only swaps its two ends.

### Brute force

Try every set of turned routes. With 250 routes there are far too many sets.

### Optimal

Let a turned route be one unit of flow along it, at price c. If an island sends f units more than it receives, its difference becomes `out − in − 2f`. The payment is a convex function of f. A source gives each island as many unit arcs as it has routes, priced by the increase of the payment, and the island returns `in` units to the sink, so its net send f can be anything from `-in` to `out`. All `m` units must arrive. Since each next arc is dearer, the cheap ones are taken first. Add a fixed number to all source prices so that none is negative, and subtract it at the end.

## Writing The Solution

Read the input, call `leastBill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-ferry-routes-to-calm-h-run]]

The time complexity is O(m · V · E) with shortest paths found by a queue and the extra space is O(n + m).

Common mistake: greedily turning the best single route, or giving all units of an island the same price.

**A convex price of a node is just many parallel arcs with rising costs.**
