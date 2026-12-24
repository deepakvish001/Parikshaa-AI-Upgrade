## Problem

**Find the least net cost from city 1 to city n using at most one cashback lane.**

```text
Input    Output
4 4 2    4
1 2 5
2 4 6
1 3 8
3 4 9
3 2 10
4 3 2
```

The plain trip costs 5 + 6 = 11. With the lane from 3 to 2 it is 8 - 10 + 6 = 4.

## Understand The Problem

- Highways and lanes are all one-way.
- At most one lane is used, and only once, so no loop can keep earning.
- The answer may be negative or zero.

> **Note:** Dijkstra needs costs that are not negative. It fixes a city once, and a later negative edge could make that city cheaper.

## Coming Up With The Solution

### Example 1: a long way that pays

Take highways 1-2 (3), 2-3 (3) and a lane from 2 to 3 paying 8. The plain trip costs 6. With the lane it is 3 - 8 + 0 = -5.

**Why this example?** It shows that the answer can be below zero.

### Brute force

Keep two costs for every city, lane unused and lane used, and improve them over all roads until nothing changes.

### Optimal

Any trip with a lane splits into two parts that use only highways. So run Dijkstra from city 1 on highways, and from city n on reversed highways. Each lane then costs one addition: `start[a] - c + end[b]`. Also keep the trip with no lane.

## Writing The Solution

Read the input, call `cashbackTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-cashback-lane-truck-trip-run]]

The time complexity is O((n + m) log m + q) and the extra space is O(n + m).

Common mistake: adding the lanes as negative edges to one Dijkstra. It can use several lanes and can miss a cheaper way.

**With one negative edge, search from both sides and try it by hand.**
