## Problem

**Follow the smoke to the strongest cave below while pulls change on routes and in whole parts.**

```text
Input         Output
6 6           5
1 1 2 2 3     4
5 4 4 2 3 1   6
3 1           5
1 4 6 2
3 1
2 3 1
3 1
3 5
```

Caves 2 and 3 tie at 4, so the smoke goes to 2 and then to 5. After the route change cave 4 beats cave 5. After the change below 3, cave 3 beats 2 and the smoke ends in 6.

## Understand The Problem

- The smoke only compares caves dug from the same cave.
- On a tie the smaller number wins.
- The pull of the cave where the stick is lit does not matter.

> **Note:** Exact pulls are never needed, only differences between caves dug from one cave.

## Coming Up With The Solution

### Example 1: one line with two side caves

The line is 1, 2, 3. Side cave 4 hangs on 1 and side cave 5 on 2. The leads are 2 at cave 1 and 1 at cave 2. The route 3, 2, 5 gets -1. Caves 3 and 5 both lose 1, so the lead at 2 stays 1. Cave 2 loses 1, so the lead at 1 is 1.

**Why this example?** The highest cave of the route is compared with a cave outside it. That lead is easy to forget.

### Brute force

Change and follow cave by cave. With 60000 caves in a line and 30000 lines this is about 1.8 billion steps.

### Optimal

Cut the mine into heavy chains. For each chain cave store the lead of the next chain cave over the best side cave. A route touches O(log n) chains: it adds to one range of leads in each and changes one side cave at each switch. A part below `v` changes only the comparison of `v` itself. The smoke follows the chain to the first negative lead, then enters the best side cave. This happens O(log n) times. For ties compare `pull * (n + 1) - number`.

## Writing The Solution

Read the input, call `smokeStops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smoke-follows-the-strongest-pu-run]]

The time complexity is O(n + q · log² n) and the extra space is O(n).

Common mistake: adding only to the leads inside the route and leaving out the lead just above its highest cave.

**Store differences between rivals, and a change of a whole part touches only one of them.**
