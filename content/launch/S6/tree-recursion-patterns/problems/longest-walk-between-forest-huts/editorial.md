## Problem

**Find the number of trails on the longest walk between two huts.**

```text
Input                    Output
10                       5
1 2 -1 3 4 5 -1 -1 6 7
```

Hut 2 has a long side under hut 3 and a long side under hut 4. The walk from hut 7 up to hut 2 and down to hut 6 uses 5 trails, more than any walk through the top hut.

## Understand The Problem

- The answer counts trails, not huts.
- The walk may start and end anywhere.
- It goes up first and then down, and it may skip the top hut.

> **Note:** The longest walk need not touch the top hut at all.

## Coming Up With The Solution

### Example 1: a small fork

Take `4 8 2 1 3`. Huts 1 and 3 report 1 each, so at hut 8 a walk can use 2 trails, and hut 8 reports 2. Hut 2 reports 1. At the top hut the walk uses 2 + 1 = 3 trails. The answer is 3.

**Why this example?** It shows a depth being reported upwards while a different number, the walk, is recorded.

### Brute force

Start at every hut and spread out until no hut is left, then keep the largest distance. Each start costs O(n), so this is O(n^2), about 10^8 steps for 10^4 huts.

### Optimal

Look at each walk from its highest hut. There it is made of the longest way down on the left and the longest way down on the right. So let each hut return its depth to the hut above, and before returning, add the two depths and compare with a best kept outside. Every hut is visited once: O(n).

## Writing The Solution

Read the input, call `longestWalk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-walk-between-forest-hu-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: returning left plus right to the parent. A walk that has already bent cannot go up.

**What you return and what you record can be two different numbers.**
