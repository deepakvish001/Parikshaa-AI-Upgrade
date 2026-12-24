## Problem

**After each new road, report the cheapest cost of connecting all villages with the roads known so far.**

```text
Input   Output
3 5     -1
1 2 5   -1
1 2 3   7
2 3 4   4
1 3 1   3
2 3 2
```

After two reports village 3 has no road. The third gives 3 + 4 = 7. The road of cost 1 replaces the costliest road on its loop, and so does the road of cost 2, giving 4 and then 3.

## Understand The Problem

- Reports only add roads; none is taken away.
- The `i`-th output line uses reports 1 to `i`.
- `-1` lines can only come before the first number.

> **Note:** A new road can lower the answer even after all villages are connected.

## Coming Up With The Solution

### Example 1: a triangle that improves

Take roads 1-2 cost 9 and 2-3 cost 8: the plan costs 17. Now report 1-3 cost 2. These three form a loop, and the costliest road on it, 9, is dropped. The plan costs 10.

**Why this example?** One cheap report removes an old road from the plan.

### Brute force

Redo the whole greedy on all reported roads after each report: about 18 million road checks plus sorting, too slow in Python.

### Optimal

A road that is the costliest on some loop is never needed. Adding more roads keeps that loop, so a rejected road stays rejected for ever. So only the current forest matters, at most `n - 1` roads. Keep them sorted by cost, insert the new one, and run the greedy over this short list with a fresh disjoint set. That is about `n` steps per report.

## Writing The Solution

Read the input, call `afterReports`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-plan-after-every-surv-run]]

The time complexity is O(q · n) and the extra space is O(n).

Common mistake: joining groups for ever with one disjoint set. It can never swap an old road for a cheaper new one.

**A rejected edge never comes back, so the forest is all the memory you need.**
