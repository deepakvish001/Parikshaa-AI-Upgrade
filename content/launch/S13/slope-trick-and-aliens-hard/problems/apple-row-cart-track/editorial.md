## Problem

**For every gap, find the least total of exactly k gangs when one stretch must end at that gap.**

```text
Input         Output
6 3           206 186 186 186 222
2 5 4 7 3 1
```

Plans of cost 186 have cuts at gaps 2 and 3, or 3 and 4. A cut at gap 1 costs at least 206, and at gap 5 at least 222.

## Understand The Problem

- The track uses one of the `k - 1` cuts; the other cuts are free.
- The number of gangs on the left of the track is not given.
- Every gang needs at least one tree.

> **Note:** The cost has the crossing property: for `a < b < c < d`, the stretches `a..c` and `b..d` together cost no more than `a..d` and `b..c`.

## Coming Up With The Solution

### Example 1: six equal trees

Six trees of 1 kg and 3 gangs: the best cuts are 2 and 4, cost 12. Force gap 1: the cuts 1 and 3 give 1 + 4 + 9 = 14. Cut 1 moved from 2 to 1, cut 2 from 4 to 3. Neither passed a neighbour of the old plan.

**Why this example?** Both cuts move, so changing one cut is not enough. But they stay close.

### Brute force

Full tables for every number of gangs. With 30000 trees and 15000 gangs that is 45 crore cells, each with a search.

### Optimal

Find a best plan `c` with a fee per gang; if the count jumps over `k`, join the short and the long plan where they cross. If a best plan with a forced cut ran past a neighbouring cut of `c`, we could swap the tails of the two plans and lose nothing. So cut `s` stays from `c[s - 1]` to `c[s + 1]`. These places number about `2n` over all `s`. Fill them with a hull of lines, from both ends. For gap `i` add the two tables for every fitting `s`.

## Writing The Solution

Read the input, call `trackCosts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:apple-row-cart-track-run]]

The time complexity is O(n log(S)), S is the square of all kilos and the extra space is O(n).

Common mistake: using one fee for all gaps. With a forced cut the best count at that fee may not be `k`.

**One best plan is a map: every forced plan stays between its neighbouring cuts.**
