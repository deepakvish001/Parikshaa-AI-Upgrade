## Problem

**Join a pump at (0, 0) to all tanks with east and north pipes of least total length.**

```text
Input   Output
4       20
1 8
2 5
4 4
8 1
```

The pipes share their first part from the pump. After that they split, and every shared piece is paid once. The least total is 20.

## Understand The Problem

- The list is in slope order: `x` rises and `y` falls.
- A pipe can split anywhere, not only at a tank.
- With one tank the answer is `x + y`.

> **Note:** Because pipes only go east or north, a branch point must be south-west of every tank it serves.

## Coming Up With The Solution

### Example 1: two tanks and a shared start

Take tanks (3, 9) and (7, 4). Their shared point is (3, 4), 7 units from the pump. Then 5 north and 4 east. The total is 16, against 23 with two separate pipes.

**Why this example?** It shows where the split point lies and why sharing saves.

### Brute force

Split every block of tanks in every place. With 1500 tanks that is about 560 million steps, too slow here.

### Optimal

A tree of such pipes splits a block of neighbouring tanks into a left block and a right block. Block i..j starts at (x[i], y[j]). From there it pays `x[k+1] - x[i]` to the right block and `y[k] - y[j]` to the left one. This gives an interval table. These costs keep the best split of i..j between the best splits of i..j-1 and i+1..j, so the whole table takes O(n^2). Finally add `x[1] + y[n]` for the pipe from the pump.

## Writing The Solution

Read the input, call `leastPipe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:east-north-pipes-to-borewells-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: joining the closest pair first. A cheap join now can force long pipes later.

**A staircase of points turns a geometry tree into an interval table.**
