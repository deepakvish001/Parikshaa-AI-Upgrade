## Problem

**Find the fastest trip from 1 to n that picks up the parcel at p and never uses one path twice in a row.**

```text
Input    Output
4 4 3    25
1 2 2
2 3 3
2 4 4
3 4 20
```

After reaching village 3 the mule cannot go back on path 2-3, so it continues on path 3-4 and takes 25 minutes.

## Understand The Problem

- The rule is about paths, not villages: a twin path leads back.
- The trip can visit a village many times, before and after the parcel.
- The answer may be `-1` even when all villages are connected.

> **Note:** A normal shortest walk never turns around, but this one has to visit p, so turning around matters.

## Coming Up With The Solution

### Example 1: a loop behind the temple

Let paths 1-2, 2-3, 3-4, 4-2 and 2-5 take 1 minute each, with p = 3 and n = 5. Go 1, 2, 3 and get the parcel. The mule cannot walk back to 2 on the same path, so it goes 3, 4, 2, 5. The trip is 1-2-3-4-2-5, 5 minutes.

**Why this example?** It shows that the same village 2 is visited twice, and that the loop is used only to turn the mule around.

### Brute force

Make each arrival path part of the state. A village with 14000 paths is then expanded 14000 times, each time looking at all 14000 paths.

### Optimal

The state is (village, parcel flag). Take its first arrival, from path `a`: try every path except `a`. Now only path `a` is still untried from this state. The next arrival by a path other than `a` can use it, and after that nothing new can happen here, because every path has had its earliest start. So let each state be taken twice with different arrival paths, and relax one single path the second time. A normal heap search then does it.

## Writing The Solution

Read the input, call `quickestTrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-mule-never-turns-straig-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: keeping only one arrival per village, or forbidding the previous village instead of the previous path.

**When only one choice is forbidden by how you arrived, the best two arrivals with different choices are enough.**
