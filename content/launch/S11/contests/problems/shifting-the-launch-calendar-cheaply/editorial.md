## Problem

**Choose days with every gap inside its window so that the weighted distance to the plan is smallest.**

```text
Input       Output
3           12
5 2 3 0 0
4 4 1 2 3
9 1 5 1 2
```

In sample 2 the plan has a gap of -7 but at least 5 is needed, so 12 days of movement are needed, each costing 1.

## Understand The Problem

- The order of the rockets is fixed.
- A gap has a smallest and a largest allowed value.
- Later and earlier have different prices for each rocket.

> **Note:** With `f(x)` as the best cost when the last rocket flies on day `x`, the next function is the minimum of `f` over `[x - r, x - l]` plus the new cost. Both steps keep it convex.

## Coming Up With The Solution

### Example 1: pushing back

Two rockets planned on day 10 with an exact gap of 3. Each day of moving costs 1 for the first and 5 for the second. Fixing days 7 and 10 costs 3, while days 10 and 13 cost 15.

**Why this example?** The second rocket decides where the first one should be.

### Brute force

Keep `f` for every day and try every gap. There are millions of days and 30000 rockets.

### Optimal

Store the breakpoints where the slope of `f` changes, with the size of each change. The falling side lives in a max-heap, the rising side in a min-heap. The window minimum moves the falling side right by `l` and the rising side right by `r`, so each heap needs one shift. To add `q` per day of earliness, put weight `q` at day `a` into the rising heap and move `q` units from its smallest days to the falling heap, adding weight times distance to the minimum. The lateness cost is the mirror image. Each step splits at most one entry, so the heaps stay small.

## Writing The Solution

Read the input, call `cheapest_calendar`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shifting-the-launch-calendar-c-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: adding one heap entry for each unit of cost, or forgetting the largest gap.

**A convex DP is a multiset of breakpoints.**
