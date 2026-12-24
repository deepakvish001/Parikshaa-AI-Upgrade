## Problem

**Make the closest approach to a trap as large as possible, then take the fewest steps.**

```text
Input   Output
3 3     2 4
.X.
S.E
...
```

The top trap makes the middle square dangerous. The route along the bottom row has safety 2 and needs 4 steps.

## Understand The Problem

- Danger distance ignores rocks and is measured from the nearest trap.
- Safety is the worst square of the route.
- Safety is more important than length.

> **Note:** A square that is safe for a large d is safe for every smaller d, so the routes that exist only shrink as d grows.

## Coming Up With The Solution

### Example 1: two routes of different safety

Suppose a short route has squares of danger distance 3, 1, 3 and a long one has 3, 2, 2, 2, 3. Their safeties are 1 and 2, so the long route wins, even with more steps.

**Why this example?** It shows that the shortest route cannot be chosen first.

### Brute force

Compare every square with every trap and then try every safety value with its own search. Both parts grow too large for 100000 squares.

### Optimal

Start a breadth first search with all traps in the queue at distance 0. This gives every danger distance in one pass. Because a route for safety d also works for any smaller value, binary search for d between 1 and the danger of `S`. Each guess is a plain search through squares of danger at least d. The last successful guess gives both numbers.

## Writing The Solution

Read the input, call `safestRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:far-from-traps-then-shortest-run]]

The time complexity is O(n · m · log(n + m)) and the extra space is O(n · m).

Common mistake: printing the steps of the overall shortest route, or letting rocks block the danger spread.

**Search once from all sources, then binary search the quality you want to guarantee.**
