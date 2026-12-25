## Problem

**Choose the minutes of each hour so that all sum rules hold and the worth is largest.**

```text
Input       Output
4 2         28
3 3 3 3
4 -2 6 -1
1 2 0 4
2 4 5 7
```

In sample 1 hours 1 and 3 earn. Hours 2 to 4 need 5 minutes, so hour 3 gives 3 and hour 4 gives 2 at a small loss.

## Understand The Problem

- A rule limits a block of hours from both sides.
- Gains may be negative, but a lower limit can force such minutes.
- `NO` means the limits contradict each other.

> **Note:** There are far too many plans, and greedy choices have to be undone later.

## Coming Up With The Solution

### Example 1: two rules that share an hour

Three hours of at most 1 minute, gains 4, 5, 4. Hours 1-2 allow 1 minute and hours 2-3 allow 1 minute. Taking hour 2 earns 5. Taking hours 1 and 3 earns 8.

**Why this example?** The best hour on its own is not in the best plan.

### Brute force

Try every number of minutes in every hour. Even 10 hours with 10000 minutes each are hopeless.

### Optimal

Let `S_t` be the minutes of the first `t` hours. Then `0 ≤ S_t - S_{t-1} ≤ u_t` and `lo ≤ S_r - S_{l-1} ≤ hi` are all of the form `S_b - S_a ≤ w`, and the worth is the sum of `S_t (g_t - g_{t+1})`. The dual of this linear program is a flow: an edge `a → b` with cost `w` and no capacity limit, and node `t` must take in `g_t - g_{t+1}` units more than it sends out. A negative cycle means the limits contradict each other. Otherwise the cheapest flow costs exactly the best worth, found with successive shortest paths.

## Writing The Solution

Read the input, call `bestPlan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dish-minutes-under-window-rule-run]]

The time complexity is O((n + m) · n log n) and the extra space is O(n + m).

Common mistake: forgetting the edge for `x_t ≥ 0`, which lets an hour run for a negative time.

**Limits on sums of neighbours become differences of prefix sums, and their dual is a flow.**
