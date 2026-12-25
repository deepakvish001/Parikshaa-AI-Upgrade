## Problem

**Find the smallest walking distance that gives every scout a bed on a circle.**

```text
Input       Output
5           2
0 0 0 4 0
1 1 1 1 1
```

All four scouts stand at spot 4. One step reaches 3 beds, two steps reach 5 beds, so the answer is 2.

## Understand The Problem

- A walk may go either way round the circle.
- Scouts of one spot may split between tents.
- `-1` happens only when the total number of beds is too small.

> **Note:** A larger `d` only adds tents, so the answer can be binary searched.

## Coming Up With The Solution

### Example 1: two groups that compete

Take 6 spots with 3 scouts at spots 1 and 3, and 6 beds at spot 6 only. With `d = 2` spot 1 reaches spot 6, but spot 3 does not: the stretch holding spot 3 has no bed in reach. With `d = 3` both reach it, and 6 beds are enough.

**Why this example?** One group being happy says nothing about the other; whole stretches must be counted.

### Brute force

Try each `d` and run a maximum flow. With 50000 spots the graph has billions of edges.

### Optimal

Hall's condition says all scouts get beds exactly when every set of spots has no more scouts than the beds it reaches. The reach of a set is a few arcs, and each arc can be judged alone. In one arc it is worst to take every spot, so only stretches `l..r` and the whole circle remain. For a stretch shorter than `n - 2d` the condition is `have[r+1] - have[l] <= room[r+d+1] - room[l-d]`. Move everything with `r` to one side and everything with `l` to the other, and keep the smallest `l` value in a queue. Each test is O(n).

## Writing The Solution

Read the input, call `shortestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:round-hill-scouts-nearest-beds-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: cutting the circle at spot 1 and sweeping a greedy from there.

**On a line or circle, matching is a question about stretches, not about single scouts.**
