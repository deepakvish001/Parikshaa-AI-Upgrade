## Problem

**For each new station, add the passengers of all stations with no route to it and none from it.**

```text
Input   Output
5       7
1 2 5   0
3 2 4   5
1 4 7   3
4 2 2   2
4 2 3
```

Stations 3 and 5 lie side by side between 1 and 4, and stations 6 and 7 between 4 and 2. So 3 gets the 7 passengers of station 5, and 5 gets 5 back.

## Understand The Problem

- A station that leaves the right edge stays open and keeps its tracks.
- The totals are for the final metro, so later stations count as well.
- Stations 1 and 2 are related to everything and have no passengers.

> **Note:** Two unrelated stations always have a left one and a right one, because no tracks cross.

## Coming Up With The Solution

### Example 1: a station two layers away

Take three steps `1 2`, all with their own station: 3, 4 and 5. The first list becomes 1, 5, 4, 3, 2 and the second 1, 3, 4, 5, 2. All three pairs are in opposite orders, so all are unrelated.

**Why this example?** Station 5 pushes only station 4 off the edge, but it is unrelated to 3 as well.

### Brute force

Search from every station. With 45000 stations this is about 4 billion steps.

### Optimal

Keep two lists in travel order. In the first, the right one of two unrelated stations comes first, so the new station goes directly after `a`. In the second, the left one comes first, so it goes directly before `b`. A pair is unrelated exactly when the lists disagree. Sweep the first list with a Fenwick tree over the second: the total is before-in-first plus before-in-second minus twice before-in-both.

## Writing The Solution

Read the input, call `unrelatedPassengers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:passengers-with-no-route-eithe-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: counting only the stations that the new one pushes off the edge.

**Reachability in a drawing without crossings is two orders that agree.**
