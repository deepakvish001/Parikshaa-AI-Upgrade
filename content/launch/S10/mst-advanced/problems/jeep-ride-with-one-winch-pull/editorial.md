## Problem

**Find the smallest engine strength for each trip when one road may be winched.**

```text
Input   Output
6 5 4   2
1 2 3   6
2 3 8   0
3 4 2   -1
4 5 6
1 3 9
1 4
1 5
2 3
1 6
```

Trip 1 to 4 works at strength 2 by winching the road 1-3 and driving 3-4. Trip 1 to 5 needs 6 for the road 4-5. Villages 2 and 3 are neighbours, so 0. Village 6 is alone, so -1.

## Understand The Problem

- The winch road can be anywhere on the route.
- At strength `s`, driving stays inside one group of villages.
- One pull moves between two groups that share a road.

> **Note:** A single road between the ends needs strength 0.

## Coming Up With The Solution

### Example 1: a longer way round is better

Take route A with roads 1, 5, 5 and route B with roads 6, 2, 2, both from village 1 to village 4. The smallest worst road is on A, where one winch leaves 5. On B the winch takes the 6 and leaves 2. The answer is 2.

**Why this example?** The route that is best without a winch is not best with it.

### Brute force

For each trip, try strengths in order and search the map with the winch used or not. Far too slow.

### Optimal

At strength `s` a trip is possible exactly when `a` and `b` are in one group, or a road joins the group of `a` to the group of `b`. This stays true when `s` grows, so binary search over the road values, after trying 0. Sort roads and glue group chains, so each group at any strength is a block of one order; its ends come from range maximums. Store for each position the positions of its neighbours in a merge sort tree. Then one check asks whether the first block has a neighbour inside the second block.

## Writing The Solution

Read the input, call `winchStrength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeep-ride-with-one-winch-pull-run]]

The time complexity is O((m + q log m · log n) log n) and the extra space is O((n + m) log n).

Common mistake: taking the cheapest route and winching its steepest road. Another route can have a smaller second value.

**One free edge turns connectivity into "are these two components adjacent".**
