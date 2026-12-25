## Problem

**For every road, find the smallest possible worst trip after closing it and adding one ropeway.**

```text
Input   Output
4       2 3 2
1 2
2 3
3 4
```

In a line of seven villages, closing the second road leaves lines of 2 and 5 villages. Their longest trips are 1 and 4 rides, and joining their middles gives a worst trip of 4.

## Understand The Problem

- Closing a road of a tree leaves two trees.
- The ropeway makes them one tree again.
- Every road is closed separately.

> **Note:** A trip inside one group never uses the ropeway, so it stays. A trip across goes to the ropeway end, rides it, and goes on.

## Coming Up With The Solution

### Example 1: a star with one long arm

Take village 1 with neighbours 2, 3, 4 and a tail 4, 5, 6. Close the road from 1 to 4. One group is a star with longest trip 2, the other the line 4-5-6, also 2. Each middle is 1 ride from its far ends, so trips across take 1 + 1 + 1 = 3.

**Why this example?** It shows that the ropeway belongs at the two middles, not at the closed road.

### Brute force

For every road try every pair of villages and measure the whole map. That is about `n^4` steps, hopeless at 50000.

### Optimal

With longest trips `D1` and `D2`, the best ropeway joins the two middles, so the answer is `max(D1, D2, ceil(D1/2) + ceil(D2/2) + 1)`. The group below a road is a subtree, so its height and longest trip come from a bottom-up pass. For the group above child `c`, its longest trip is the largest of: the value already known above the parent, the longest trip inside a sibling subtree, and the sum of the two longest arms at the parent that avoid `c`, the arm upward included. Keeping three arms and two inner trips per village is enough to skip `c`.

## Writing The Solution

Read the input, call `worstTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:closed-road-ropeway-shortest-w-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping only two arms. When `c` owns one of them, the second arm needed is the third one.

**To remove one child in rerooting, keep one more best value than you combine.**
