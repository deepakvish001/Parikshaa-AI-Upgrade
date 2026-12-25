## Problem

**For each list, decide whether one walk without repeated lines can pass all the listed poles.**

```text
Input       Output
6 2         YES
1 1 2 3 3   NO
3 4 2 3
3 4 5 6
```

In the first list the deepest pole is 4. The farthest listed pole from it is 3, three lines away. Pole 2 is one line from pole 4 and two from pole 3, so it lies between them.

## Understand The Problem

- A walk that never repeats a line in a tree is the single route between its two ends.
- So the question is whether all listed poles lie on one route.
- The route may pass the top of the tree and go down again.

> **Note:** The ends of the shortest such route are listed poles.

## Coming Up With The Solution

### Example 1: a pole above the meeting point

Take the chain 1, 2, 3 and two children 4 and 5 under pole 3. The list 4, 5 is fine. Add pole 1. Pole 1 is an ancestor of both ends, but the route from 4 to 5 turns at pole 3 and never goes there, so the answer is NO.

**Why this example?** Being above an end is not enough. The pole must be between the two ends.

### Brute force

Try each pair of listed poles as ends and walk the route. A list with thousands of poles gives millions of pairs, each a walk of thousands of steps.

### Optimal

Along one route the depth first falls to a top pole and then grows, so the largest depth is at an end. So the deepest listed pole is an end, a. The listed pole farthest from a is the other end b. A pole x is on the route from a to b exactly when dist(a, x) + dist(x, b) = dist(a, b). Distances come from depths and the lowest common ancestor, each in O(log n).

## Writing The Solution

Read the input, call `onOneRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:all-reported-poles-on-one-walk-run]]

The time complexity is O((n + K) log n), K is the total length of the lists and the extra space is O(n log n).

Common mistake: taking the two deepest poles as ends. They can sit next to each other on one side.

**On a tree, "are these on one path" needs only two ends and a distance test.**
