## Problem

**Find the cheapest trip from town 1 to town n when tolls depend on the tag you carry.**

```text
Input    Output
3 3      120
0 0
2 30
0 0
1 2 5
2 3 20
1 3 24
```

Reaching town 2 costs 50. The tag there costs 30 and then 20 km cost 40, so the total is 120, well below 240.

## Understand The Problem

- The basic rate is 10, and a bought tag replaces it.
- You may go out of your way to a shop and come back.
- A rate of 0 means there is no shop.

> **Note:** The same town with different tags is a different situation.

## Coming Up With The Solution

### Example 1: a detour to a shop

Town 1 to town 3 is 50 km, and town 2 is 2 km from town 1 with a tag of rate 2 for 30. Going straight costs 500. Going to 2 costs 20, buying 30, coming back 4 and driving 100. That is 154.

**Why this example?** It shows that visiting a town twice can be right.

### Brute force

Keep a cost for every town and rate, and improve them over all highways until nothing changes. A long road listed backwards needs thousands of passes, too slow.

### Optimal

The only thing that matters besides the town is the rate in hand, and there are at most ten. So search over (town, rate). From a state you can drive a highway for `len * rate` with the same rate, or buy the town's tag for its price and change the rate. All costs are not negative, so Dijkstra applies. The first time town `n` comes out of the heap is the answer.

## Writing The Solution

Read the input, call `cheapestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:highway-toll-tags-rate-per-km-run]]

The time complexity is O(10 · (n + m) log(10 · m)) and the extra space is O(10 · n + m).

Common mistake: keeping one best cost per town. A dearer arrival with a cheaper tag can win later.

**If something you carry changes the future cost, make it part of the state.**
