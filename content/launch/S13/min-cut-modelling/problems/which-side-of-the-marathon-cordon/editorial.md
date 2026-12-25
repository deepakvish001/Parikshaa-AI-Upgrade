## Problem

**For each pair `u v`, say if `u` is in the race zone and `v` in the open zone in all, some or none of the cheapest splits.**

```text
Input   Output
4 3 5   ALWAYS
1 2 3   SOMETIMES
2 3 3   SOMETIMES
3 4 5   NEVER
1 3     SOMETIMES
2 3
1 2
3 4
2 4
```

The two cheapest splits have the race zones {1} and {1, 2}. Junction 3 is outside both, so `1 3` is `ALWAYS`. Junction 2 is inside only one of them, so `2 3` is `SOMETIMES`. Junction 3 is never inside, so `3 4` is `NEVER`.

## Understand The Problem

- A split names a zone for every junction, also for junctions no road touches.
- Only roads from the race zone to the open zone cost money.
- Two different splits may guard the same roads. Both count.

> **Note:** The two conditions of a question must hold in one and the same split.

## Coming Up With The Solution

### Example 1: a line of equal roads

Take the roads 1 -> 2, 2 -> 3 and 3 -> 4 with cost 2 each. The race zones {1}, {1, 2} and {1, 2, 3} are the cheapest. For `3 2` we need 3 inside and 2 outside. Alone each is possible, but together never.

**Why this example?** It shows why looking at `u` and `v` apart is wrong.

### Brute force

There are `2^(n-2)` splits, far too many for 500 junctions.

### Optimal

After a maximum flow, a split is cheapest exactly when no leftover edge goes from the race zone to the open zone. So the race zone holds all that its members reach. Putting `u` inside and `v` outside works when neither `u` nor junction 1 reaches `v` or `n`. It is forced when junction 1 reaches `u` and `v` reaches `n`. Search once from each junction and store the table.

## Writing The Solution

Read the input, call `cordonQuestions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:which-side-of-the-marathon-cor-run]]

The time complexity is one maximum flow, O(n · (n + m)) for reachability, O(1) a question and the extra space is O(n^2 + m).

Common mistake: following only roads with free room. Edges back over used roads count too.

**One flow describes all minimum cuts, as closed sets.**
