## Problem

**Find the smallest strength with which the porter can reach gate n with limited, non-consecutive help.**

```text
Input   Output
4 3 2   7
1 2 7
2 3 9
3 4 2
```

With strength 7 only the lane of height 9 needs help. With less, the lanes 7 and 9 need help one after the other, which is not allowed.

## Understand The Problem

- Strength only matters on lanes walked alone.
- `k` counts every helped walk, also a repeated lane.
- Going back and forth is allowed, and it can give the boy a rest.

> **Note:** A stronger porter can copy every journey of a weaker one, so the answer is the first yes.

## Coming Up With The Solution

### Example 1: a detour that is only for resting

Take lanes 1-2 and 2-3, both of height 6, with `k = 2` and `x = 1`. With only these lanes the second help would come right after the first. Add a lane 2-4 of height 1. Now get help on 1-2, walk 2-4-2 alone so the boy rests, then get help on 2-3.

**Why this example?** It shows a side lane that is walked only to rest.

### Brute force

Try every height as the strength, with a slow search each time.

### Optimal

Binary search `x` over 0 and the lane heights. For one `x`, make two states for each gate: rested, or just helped. From any state a lane with `h <= x` leads to the rested state of the other gate at cost 0. A lane with `h > x` can be used only from a rested state, and leads to the helped state at cost 1. A 0-1 BFS finds the fewest helps for gate `n`, and the check succeeds when that is at most `k`. Calling the boy on a light lane never helps.

## Writing The Solution

Read the input, call `leastStrength`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:helper-boy-never-twice-running-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: keeping one best value for each gate and losing whether the boy is rested.

**When a rule looks at the last step, put that step into the state.**
