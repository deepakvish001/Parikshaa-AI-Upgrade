## Problem

**Count the right-and-up paths from the start to the end that pass through at most one trap, modulo a prime.**

```text
Input   Output
2 2 3   2
1 1
2 1
1 0
```

The board has 6 paths. `URUR` meets only the trap at (1, 1), and `UURR` meets none. Each of the other four meets two or three traps, so the answer is 2.

## Understand The Problem

- The traps are points, and passing through a point means standing on it.
- One trap is forgiven, the second one ends the path.
- The answer is a remainder modulo 1000000007.

> **Note:** The number of paths between two points is a binomial coefficient: choose which of the steps go right.

## Coming Up With The Solution

### Example 1: one trap in the middle of a small board

On a 2 by 2 board with one trap at (1, 1), there are 6 paths in all. None of them can meet two traps, so all 6 count. With no shield only 2 would remain.

**Why this example?** It shows that the shield changes the answer a lot.

### Brute force

Fill the whole grid with two numbers per point, paths with no trap and with one. At 100000 by 100000 that is ten billion points, which is far too slow.

### Optimal

Prepare factorials and their inverses, so any path count takes constant time. Sort the traps and add the end as the last point. For each point, sum over earlier points that are not above it: once, the paths whose first trap is there, carried forward, and twice, the same for second traps. Paths meeting this point first are all paths minus once. Paths meeting it second are once minus twice. At the end point these two are the paths with zero traps and one trap.

## Writing The Solution

Read the input, call `safePaths`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maze-game-paths-one-trap-run]]

The time complexity is O(k^2 + w + h) and the extra space is O(k + w + h).

Common mistake: using once as the number with exactly one trap. It also holds paths with two or more.

**With few special points, count between the points and sort by first and second visit.**
