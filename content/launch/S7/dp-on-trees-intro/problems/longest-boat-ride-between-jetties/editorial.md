## Problem

**Find the longest path in the tree that starts and ends at two different jetties.**

```text
Input           Output
7               17
0 0 0 1 1 1 0
1 1 2 2 3 3
4 2 3 6 5 30
```

Among the jetties at spots 4, 5 and 6, the pair 5 and 6 is farthest apart, at 17 metres. The channel of 30 metres leads to no jetty and cannot be used.

## Understand The Problem

- Every spot after the first has one channel towards an earlier spot, with a length.
- Only jetty spots may be ends, but the ride may pass through any spot.
- Lengths are positive, so two different jetties always give a positive ride.

> **Note:** The usual longest path of a tree is not enough here, because its ends can be spots without a jetty.

## Coming Up With The Solution

### Example 1: a fork under spot 2

Take a line from spot 1 to spot 2, and spots 3 and 4 both under spot 2, with channels 5, 6 and 7 metres. Jetties are at 3 and 4. Spot 4 offers spot 2 a way of 7. Spot 3 offers 6, and 6 + 7 = 13. Spot 2 offers spot 1 a way of 12, but spot 1 has nothing to join it with.

**Why this example?** The best ride never touches spot 1. So the answer must be checked at every spot.

### Brute force

Search the whole tree from every jetty. With 100000 jetties this is about 10 billion steps.

### Optimal

Every ride has one highest spot, where it goes down in two directions. Let down[v] be the longest way from v to a jetty below it: 0 to start with if v has a jetty, and -1 if nothing is there. Go from spot n to spot 2. The child offers down[v] + length[v]. If the parent already has a way, their sum is a candidate. Then the parent keeps the larger way.

## Writing The Solution

Read the input, call `longestRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-boat-ride-between-jett-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: starting every spot at 0. That lets a ride end where there is no jetty.

**In path problems on trees, join two downward ways at the highest node.**
