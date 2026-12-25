## Problem

**Print the cheapest list of trips that gives every club its number of sets.**

```text
Input       Output
5           2
3 0 1 0 2   1 4 3
0 2 1 3 0   5 2 2
1 2 5
2 3 4
3 4 4
4 1 7
2 5 1
```

Road 5-2 must carry 2 sets, for 1 rupee. On the ring, club 1 has 3 extra and club 4 needs 3. The road 1-4 costs 7 and the other way costs 13, so the total is 8.

## Understand The Problem

- A trip's cost does not depend on how many sets it carries, so a road should be used at most once.
- A club can send only what it holds at that moment, so the order matters.

> **Note:** Only the net flow over a road counts. If it is not 0, at least one trip is needed there.

## Coming Up With The Solution

### Example 1: a ring with two equal flows

Four clubs in a ring have extras 1, 0, -1, 0, and the roads cost 2, 2, 3, 5. Start with nothing on the last road. The flows are 1, 1, 0, 0. Flow 1 has fees 4 and flow 0 has fees 8. We keep 0 empty and pay 4.

**Why this example?** It shows that we compare sums of fees of equal flows, not single roads.

### Brute force

Dijkstra over every way to spread the sets works for five clubs, but the number of ways grows exponentially.

### Optimal

Peel leaves: each one's extra crosses its only road. On the ring, fix the last road at 0 and take running sums. Any solution lowers all of them by one number `s`, and the roads with flow `s` become free. Pick the `s` with the largest sum of fees. Some ring road is now empty, so the arrows have no cycle. Send in topological order: a club then holds `a` plus all arrivals, which is `b` plus all it sends.

## Writing The Solution

Read the input, call `cheapestTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chess-sets-one-ring-cheapest-t-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: printing the right trips in the wrong order, so a club sends sets it has not received.

**One cycle gives one free number; spend it where it saves the most.**
