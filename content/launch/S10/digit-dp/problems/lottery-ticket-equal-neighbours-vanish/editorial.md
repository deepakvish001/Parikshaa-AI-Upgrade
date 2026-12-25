## Problem

**Count the numbers from lo to hi whose digits disappear when equal neighbours are erased again and again.**

```text
Input   Output
50      17
1300
```

Two-digit tickets from 55 to 99 give 5. Four-digit tickets up to 1300 give 12 more, so the answer is 17.

## Understand The Problem

- The order of erasing does not change what is left.
- A stack shows what is left: a digit equal to the top removes it, another is pushed.
- Only even lengths can vanish.

> **Note:** With 1500 digits the range is far too large to list.

## Coming Up With The Solution

### Example 1: the walk on 1302

Take the bound 1302. At the first digit no smaller choice works except starting digits below 1, so none. After 1, choose 0, 1 or 2 for the second place. Choosing 1 cancels and leaves height 0, the others push and give height 2. Only the height then decides how many endings vanish.

**Why this example?** It shows that the stack's contents matter only for the one digit that cancels.

### Brute force

Test every number with a stack. With huge bounds this never finishes.

### Optimal

Let `g[r][h]` be the number of ways to finish with r digits from a stack of height h. From h = 0 all 10 digits push. From h > 0 one digit pops and nine push. This table has about L² entries. Then walk along a bound and keep its real stack. At each place, a smaller digit is either the top, which gives height h-1, or a push, which gives h+1. Add the shorter lengths, where the first digit has 9 choices.

## Writing The Solution

Read the input, call `countVanishing`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-ticket-equal-neighbour-run]]

The time complexity is O(L^2 + 10 · L), L is the number of digits of hi and the extra space is O(L^2).

Common mistake: keeping the whole stack as the DP state, or forgetting that the empty stack allows ten digits.

**When all stack contents behave alike, keep only its height.**
