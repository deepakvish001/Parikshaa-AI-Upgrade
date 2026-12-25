## Problem

**Give each signal a green second so that signal costs plus link costs are as small as possible.**

```text
Input      Output
3 3 3      7
5 1 4 6
7 5 2 1
3 6 6 2
1 2 1 4
2 3 0 2
3 1 -1 3
```

The cheapest second of every signal gives 1 + 1 + 2 = 4, but then signal 2 is 1 second too late for signal 1, which costs 4 more. Moving signal 2 to second 2 costs 1 more there and 2 on the second link: 7 in all.

## Understand The Problem

- A link looks in one direction only: being early costs nothing.
- `d` can be negative, so a link can cost something for almost every choice.
- The cost rows can go up and down in any way.

> **Note:** Because the rows have no shape, moving signals one at a time can get stuck.

## Coming Up With The Solution

### Example 1: one link that reaches out of the range

Let K = 2, `x[i]` = 1, `x[j]` = 0, d = -2 and w = 3. The delay is 0 - 1 + 2 = 1. The values y with y ≤ 0 and y > 1 - 2 are only y = 0. It is below 1, so its edge starts at the source.

**Why this example?** Dropping y = 0 would make this link free.

### Brute force

There are `21^40` combinations of seconds.

### Optimal

Node (i, k) is on the source side when `x[i] ≥ k`. The edge from (i, x) to (i, x + 1) costs `cost[i][x]` and is cut when `x[i] = x`. Unlimited edges back make sure that each row is cut at one place only. The delay is the number of y with `x[j] ≥ y` and `x[i] < y - d`, so each y from d + 1 to K gives an edge of cost `w` from (j, y) to (i, y - d). For y ≤ 0 take the source, for y - d > K the sink.

## Writing The Solution

Read the input, call `cheapestTiming`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:green-start-seconds-on-linked-run]]

The time complexity is one minimum cut on n · K nodes and about n · K + 2 · m · K edges and the extra space is O(n · K + m · K).

Common mistake: keeping only the edges inside the rows. Delays at the ends then cost nothing.

**A number is a chain of yes-or-no questions, and a difference is a set of shifted edges.**
