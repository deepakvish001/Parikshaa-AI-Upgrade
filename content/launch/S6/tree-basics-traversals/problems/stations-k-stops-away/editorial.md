## Problem

**Add the passengers at the stations that are exactly `k` stops from the junction.**

```text
Input           Output
7               13
5 3 8 4 6 1 2
2
```

5 is the junction, 3 and 8 are one stop away, and 4, 6, 1 and 2 are two stops away. With `k = 2` the total is 13.

## Understand The Problem

- Each number is the passengers at one station, and `-1` means no track there.
- The number of stops of a station is its **depth** in the tree.
- `k` can be larger than the farthest station.

> **Note:** The junction has depth 0, so `k = 0` asks only for the junction.

## Coming Up With The Solution

### Example 1: one level in the middle

Take `7 1 2 3 -1 -1 4` with `k = 2`. Depth 1 holds 1 and 2. Depth 2 holds 3 under 1 and 4 under 2. The total is 3 + 4 = 7.

**Why this example?** The two stations at distance 2 sit on opposite sides, so both sides must be searched.

### Brute force

First find the distance of every station and store it, then add those at distance `k`. That is O(n) with two passes.

### Optimal

Carry the distance as a second argument. The junction is called with 0, and each child is called with one more than its parent. When the distance is `k`, add the passengers. A missing child adds nothing. One walk visits every station once.

## Writing The Solution

Read the input, call `passengersAt`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:stations-k-stops-away-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting the junction at distance 1, which shifts every answer by one level.

**The depth is carried down, one more for each step.**
