## Problem

**For each trip on the tree of stops, find the fewest charges needed.**

```text
Input    Output
6 3 10   2
1 6      0
2 7      0
1 4
4 8
4 3
3 6
2 4
5 5
```

In the first trip the shuttle goes from stop 3 to stop 6 over 20 metres with a range of 10. It must stop at 2 and at 1, so the answer is 2.

## Understand The Problem

- `a` and `b` are the ends of a trip, and the route between them is unique.
- Charging is possible only at stops, so the length of the route alone does not decide the answer.
- The first battery is free: the answer is the number of drives minus 1.

> **Note:** On a line the greedy rule is right: always drive to the farthest stop that one battery reaches.

## Coming Up With The Solution

### Example 1: a short line with a turn

Take stops in a line with road lengths 4, 4, 4 and a range of 8. From one end the shuttle drives 8 metres, charges once, and drives the last 4. The answer is 1.

**Why this example?** It shows that the greedy rule counts drives, and the charges are one less.

### Brute force

Take the route of a trip and compute, stop by stop, the fewest batteries to get there. With 25000 trips on a long line this is far too slow.

### Optimal

Root the tree at stop 1. For each stop find the highest ancestor at most r metres above it, and build a table for 2^j such drives. For a trip, find the lowest common ancestor. From each end take as many drives as possible while staying strictly below it. Doing greedy from both ends is as good as from one end. Then the two points are joined through the top: one drive if the distance is at most r, two if not.

## Writing The Solution

Read the input, call `chargeCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:electric-shuttle-fewest-chargi-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: always charging at the top junction, or dividing the route length by r.

**A greedy on a route becomes a jump table on a tree, and the two halves meet at the top.**
