## Problem

**Hire two different tractors for jobs of `a` and `b` hours with the smallest total.**

```text
Input    Output
3 2      160
100 10   850
0 40
500 2
1 2
5 100
```

Tractor 2 wins at both 1 and 2 hours. The runner-up costs 110 at 1 hour and 120 at 2 hours, so 40 + 120 = 160 beats 80 + 110 = 190.

## Understand The Problem

- Each tractor is a line in the number of hours.
- The same tractor may not take both fields, but two equal tractors are different.
- Only the two cheapest tractors at each hour can ever matter.

> **Note:** The runner-up may be a tractor that is never the cheapest for any number of hours.

## Coming Up With The Solution

### Example 1: a hidden runner-up

Take `10h`, `20 + 4h` and `60`, plus `1 + 10h`. At 1 hour the first costs 10 and the fourth 11. The fourth is never the cheapest, yet it is second.

**Why this example?** A single hull would throw the fourth line away and lose the answer.

### Brute force

Try all pairs of tractors for each farmer: `O(q n^2)`. Keeping the two cheapest by one scan is `O(q n)`, still 4·10^8 steps.

### Optimal

Sort the lines by rate and build the lower hull. Put every line that is left out into a second group and build its hull too. At `h`, binary search the first hull for the best line. Along a hull the values only grow as you move away from the best, so the second best is one of its two neighbours or the best of the second hull. Do this for `a` and for `b`. If the two winners differ, add their costs. If they are one tractor, try it on each field with the runner-up on the other.

## Writing The Solution

Read the input, call `twoFields`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-fields-two-different-tract-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: Handing the winner to the longer or the shorter field by a rule. Which field loses more by changing depends on both runner-ups.

**When a choice must not repeat, keep the two best answers and settle the clash with two tries.**
