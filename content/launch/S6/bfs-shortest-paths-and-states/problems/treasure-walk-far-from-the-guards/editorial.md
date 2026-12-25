## Problem

**Find the largest gap a walk of at most `s` steps from corner to corner can keep.**

```text
Input   Output
3 3 4   2
...
...
G..
```

The corners are both 2 from the guard, so no walk can do better than 2. The walk along the top and right side keeps exactly 2 in 4 steps.

## Understand The Problem

- The gap ignores walls, but your walk cannot cross them.
- A walk is judged by its worst square.
- A longer walk is fine while it fits in `s` steps.

> **Note:** Safety and length pull in different directions, and only the length has a hard limit.

## Coming Up With The Solution

### Example 1: a guard in the middle of a row

Take 3 rows of 5 squares with one guard in the middle of the top row. Walking along the top passes the guard, gap 0. Going down first and along the bottom keeps gap 2 in 6 steps. With `s = 6` the answer is 2.

**Why this example?** Both walks take 6 steps, and only one of them is safe.

### Brute force

Try every gap and sweep the grid until the walk length settles. With 90000 squares this is hopeless.

### Optimal

Start one breadth-first search from all guard posts at once to get every gap. For a fixed g, keep only open squares with gap at least g and find the shortest walk. A larger g keeps fewer squares, so the answer can be binary searched, with about 10 searches.

## Writing The Solution

Read the input, call `bestGap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:treasure-walk-far-from-the-gua-run]]

The time complexity is O(r · c · log(r + c)) and the extra space is O(r · c).

Common mistake: adding the walls to the gap search. The guards hear through walls, so their gap is measured straight.

**When a smallest value must be as large as possible, guess it and check.**
