## Problem

**Give each new order the average spending of its lane, pulled to the town's average when the lane has few orders.**

```text
Input         Output
1             400.000000 225.000000 300.000000
3 3 2
12 12 7
100 200 600
7 12 99
```

The town's average is 300. Lane 7 has a single order of 600 and two borrowed ones of 300, so its number is 1200 / 3 = 400.

## Understand The Problem

- $T$ is over all orders, so a busy lane weighs more in it than a quiet one.
- `m` counts orders: with `m` = 2 every lane borrows two orders at the town's average.
- New orders only read the numbers; they never change them.

> **Note:** A lane with 100 orders hardly feels a pull of 2, but a lane with one order gives up two thirds of its distance to the town.

## Coming Up With The Solution

### Example 1: two lanes near the temple

Lane 1 has orders of 40, 50 and 60, lane 2 has one of 250. The town's average is 400 / 4 = 100. With m = 1 lane 1 gets (150 + 100) / 4 = 62.5 and lane 2 gets (250 + 100) / 2 = 175.

**Why this example?** The average of the two lane averages would be 150 and not 100, so the two meanings of "average" do not mix.

### Brute force

For every new order go through all old ones. That is 600 million steps for 30,000 old and 20,000 new orders.

### Optimal

A lane needs only its count and its sum. `np.unique` numbers the lanes that occur, `np.bincount` with weights adds up the rupees, and one line applies the formula to all lanes. `np.searchsorted` then finds the place of each new lane in the sorted list; where the lane there is another one, the answer is $T$.

## Writing The Solution

Read the input, call `lane_averages`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: Leaving out that last check. The search always gives a place, so an unknown lane would quietly take its neighbour's number.

**Few orders, little trust: let the town fill in for the orders that a lane does not have.**
