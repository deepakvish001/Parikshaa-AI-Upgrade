## Problem

**Count tickets from which some digits can be kept to form a positive multiple of k.**

```text
Input    Output
1000 5   416
```

For k = 5 a kept number must end in 5 or 0, and a lone 0 does not count.

## Understand The Problem

- Struck digits may be anywhere, so the kept digits need not be side by side.
- One good choice is enough to make the ticket lucky.
- A kept result must be larger than 0.

> **Note:** There are too many choices of digits to try, but different choices with the same remainder behave the same from now on.

## Coming Up With The Solution

### Example 1: reading one ticket

Take k = 7 and the ticket 254. After 2 the set is {2}. The digit 5 adds 25 mod 7 = 4 and 5, giving {2, 4, 5}. The digit 4 adds 10r + 4 for r in the set, which gives 3, 2 and 5, and also 4 itself. The set is {2, 3, 4, 5}. No 0, so 254 is not lucky.

**Why this example?** It shows that the set only grows, and that the new digit can also start a number.

### Brute force

For every ticket try all ways to keep digits. With 10^18 tickets this is hopeless.

### Optimal

Reading left to right, only the set of remainders of the kept numbers matters. Store it in the bits of an integer. A digit d adds 10r + d for every r already there, and d itself when d > 0. Sets only grow, so once 0 is inside the ticket is lucky for good. Count the unlucky tickets instead: the losing sets that can appear are only a few thousand. Build the move table once, then run a digit DP over N. Leading zeros change nothing, because the empty set stays empty. Subtract the losers from N + 1.

## Writing The Solution

Read the input, call `countLucky`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-strike-digits-leave-mu-run]]

The time complexity is O(S · 10 · (k + D)) and the extra space is O(S).

Common mistake: counting a lone 0 as a multiple, or forgetting the ticket 0 among the losers.

**When the future depends on a set of remainders, make the set the state.**
