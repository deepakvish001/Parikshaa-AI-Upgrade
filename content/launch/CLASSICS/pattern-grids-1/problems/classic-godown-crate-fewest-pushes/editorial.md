## Problem

**Find the fewest pushes that move the crate to the loading bay.**

```text
Input   Output
3 4     2
T.B.
#...
##S#
```

The crate must go two cells left. Harpal can walk round to its right side, and after one push he is already behind it again, so 2 pushes are enough.

## Understand The Problem

- Only pushes cost anything. Walking is free.
- A push needs two free cells: the one Harpal stands on and the one the crate moves into.
- The crate itself blocks Harpal.

> **Note:** The same crate cell can be worth visiting again when Harpal arrives from a different side.

## Coming Up With The Solution

### Example 1: a short straight lane with no way round

Take one row `#S.B.T`. Harpal walks right until he touches the crate, pushes it once, then pushes again, and it reaches `T` after 2 pushes. If `T` were on his side, there would be no way behind the crate and the answer would be `-1`.

**Why this example?** It shows that the side Harpal is on matters as much as where the crate is.

### Brute force

Keep a best push count for every pair of Harpal's cell and the crate's cell, and keep improving neighbours until nothing changes. It repeats work many times and is far too slow on a large floor.

### Optimal

After a push, Harpal stands on the crate's old cell, so (crate cell, push direction) fixes everything. Run BFS over these states, one level per push. For a state, flood the floor from Harpal with the crate as a wall. A push in some direction is possible if the cell behind the crate was flooded and the cell ahead is free. The first time the crate lands on `T` is the answer.

## Writing The Solution

Read the input, call `fewestPushes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-godown-crate-fewest-pu-run]]

The time complexity is O((R · C)^2) and the extra space is O(R · C).

Common mistake: marking only the crate's cell as visited. A later arrival from another side may be the only one that can finish.

**When a position is not enough to decide the next moves, put what is missing into the state.**
