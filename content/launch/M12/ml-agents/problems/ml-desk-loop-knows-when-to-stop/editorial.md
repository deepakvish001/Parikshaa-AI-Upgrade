## Problem

**Say for every setting of four limits where the same trip stops, why, and what it has used.**

```text
Input            Output
1                done 5 70 25
5 5 4            money 2 30 10
7 9 7 9 7        steps 3 40 15
10 20 10 20 10   time 2 35 15
5 5 5 5 5        same 2 30 10
9 100 100 2
9 100 12 2
3 100 100 2
9 35 100 2
9 100 100 1
```

In the fourth setting two steps take 30 seconds. The third needs 10 more, but only 5 are left, so it is cut at 35 and its 5 rupees stay paid.

## Understand The Problem

- Money is checked before a step, time also during it.
- A cut step is paid but not done.
- Repeats count only inside the window, so an old call is forgiven.

> **Note:** A limit on repeats often fires first in practice: a helper that is lost asks the same thing again.

## Coming Up With The Solution

### Example 1: two limits at one step

Steps take 5 seconds and cost 2. With `T` 12 and `M` 4 two steps end at 10 seconds and 4 rupees. The third would be cut by time, but the money question comes before the start: the reason is `money`, with 10 seconds.

**Why this example?** It shows that the cut is the last of the checks at a step.

### Brute force

Replay the trip for every setting. With 20,000 steps and 12,000 settings that can be 240 million rounds.

### Optimal

Each limit alone has a first forbidden step. For time and money it is found in the running sums with `np.searchsorted` and `side="right"`. For repeats, count the calls once with a sliding window and take the running maximum, which is sorted too. The smallest of the four steps is the stop. Then ask the questions in their order at that step; if none says yes, the step was cut, so its price is added.

## Writing The Solution

Read the input, call `replay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q log n) and the extra space is O(n + q).

Common mistake: Checking the money after the step. The limit is then broken by the most expensive call.

**Ask each limit alone, then let the earliest one speak.**
