## Problem

**Carry sacks between neighbouring forts so that every fort ends in its range, for the fewest coins.**

```text
Input     Output
5         23
6 3 5
1 3 6
1 0 1
2 3 4
1 2 7
3 1 4 5
```

Forts 4 and 5 need one more sack each, so 2 sacks cross road 3. Fort 3 gives its own sack and gets one from fort 2. Fort 2 then needs 3 from fort 1. The cost is 9 + 1 + 8 + 5 = 23.

## Understand The Problem

- The final number of a fort may be any number in its range.
- Only the total over each road counts, with its direction.
- The answer is `-1` exactly when the sum of all sacks does not fit between the sums of `low` and `high`.

> **Note:** Sacks may cross a fort. So the order of the work plays no role.

## Coming Up With The Solution

### Example 1: two forts and one road

Fort 1 has 5 sacks and the range 1 to 3, fort 2 has 0 and the range 2 to 9. The road can carry 2 to 4 sacks. With toll 7 the cost of `x` sacks is 7 · `x`, so the lowest point is at 2 and costs 14. Fort 2 is happy with 2 sacks.

**Why this example?** A fort gives a range for the road, and a toll pulls the best value toward 0.

### Brute force

For each road keep the cost for every number of sacks. This number can reach 200 million, times 40000 roads.

### Optimal

Let `f(x)` be the least cost when `x` sacks cross road `i`. After a fort, the new value at `x` is the best old value in a range of length `high − low`. This moves the falling part of the graph and the rising part apart. The toll then adds a bend of weight `toll` at 0 to each part. The graph stays convex, so store only its bends: falling ones in one heap, rising ones in another, each with one shared shift. When a bend enters the wrong side, move the same weight over the lowest point and add its cost. A toll of at most 100 moves at most 100 bends. At the end read `f` at 0.

## Writing The Solution

Read the input, call `cheapestSupply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grain-sacks-before-the-siege-run]]

The time complexity is O(n · T · log n), T is the largest toll (at most T bends move for a toll, usually only a few) and the extra space is O(n).

Common mistake: choosing the cheapest number for each road at once. A later fort may need other sacks.

**A convex cost needs only its bends, and the lowest point splits them into two heaps.**
