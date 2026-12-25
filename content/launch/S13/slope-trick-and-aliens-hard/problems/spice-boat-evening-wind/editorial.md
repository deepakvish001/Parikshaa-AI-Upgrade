## Problem

**For every starting place, find the smallest total Shaji can be sure of when the wind plays as badly as possible.**

```text
Input   Output
4 3     7
0 1 0   9
1 0 3   17
2 1 0
0 1 4
1 3 6
```

Added from the back, the days give a convex total. At the places 1, 3 and 6 its values are 7, 9 and 17.

## Understand The Problem

- `f(x)` is the sure total of the remaining days with the boat at `x`.
- A day turns `f` into: add `|x - a|`, then the wind takes a largest value, then Shaji takes a smallest value.
- All kinks stay at integers.

> **Note:** The order matters. `m - d` in one step is not the same, because the wind removes kinks and rowing never brings them back.

## Coming Up With The Solution

### Example 1: a valley and one push

Let `f(x) = |x|` and `d = 1`. At 0 the wind goes to 1 or -1, so the new value is 1. In general it is `|x| + 1`. The arms came closer by 1 each, and they now cross at height 1.

**Why this example?** The smallest value grew although nothing was added. That is what the wind does.

### Brute force

For every place, every row and every push. With 50000 days the boat can be at crores of places, so this is hopeless.

### Optimal

Keep the kinks of the falling arm and of the rising arm in two heaps, each with a shift. Rowing moves the shifts apart by `m`. For the wind, `g(x) = max(f(x - d), f(x + d))`. Walk outwards from the bottom and pop the lower next kink while it lies past the crossing. The two last slopes give the crossing. Take its floor `c`, compute `g(c)` and `g(c + 1)`, and add kinks there. Each wind adds at most three pieces, so all pops together are O(n).

## Writing The Solution

Read the input, call `boatCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spice-boat-evening-wind-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: putting one kink at `c` when the arms meet between `c` and `c + 1`.

**A minimum over a window spreads the arms, a maximum pushes them together.**
