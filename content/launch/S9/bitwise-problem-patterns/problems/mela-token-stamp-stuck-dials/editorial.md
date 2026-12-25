## Problem

**For each `x`, find the smallest number not below `x` whose binary form matches the dials.**

```text
Input       Output
1?0?        8
4           9
0 9 10 14   12
            -1
```

The dials `1?0?` allow 8, 9, 12, 13. A request of 10 must jump to 12, and a request of 14 has nothing left.

## Understand The Problem

- Dials are read from the highest bit to the lowest.
- A number with a 1 above dial `L` never matches.
- The answer is `-1` only when all stampable numbers are below `x`.

> **Note:** One query costs at most 60 cheap checks.

## Coming Up With The Solution

### Example 1: a gap in the middle

Take dials `?0?1` and `x = 6`, which is `0110`. It does not match: the second dial is stuck at 0. Bit 0 cannot be raised, because the part above it does not match. Bits 1 and 2 of `x` are already 1. Raising bit 3 gives `1000`, then the stuck 1 returns: `1001`, which is 9.

**Why this example?** It shows that the raise sometimes has to go far up, and that stuck ones must be restored below.

### Brute force

Trying `x`, `x + 1`, and so on can take 10^17 numbers. Filling the dials from the left and cutting hopeless starts is correct, but builds strings for every dial of every visitor.

### Optimal

If `x` matches, it is the answer. Otherwise the answer is bigger, so at the highest differing bit it has 1 where `x` has 0. The bits above equal `x`, so they must match the dials. The bit itself must be allowed to be 1. The bits below should be minimal: only the stuck ones. A lower raise bit always gives a smaller number, so take the first legal one from the bottom.

## Writing The Solution

Read the input, call `firstTokens`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-token-stamp-stuck-dials-run]]

The time complexity is O(q·L) and the extra space is O(q).

Common mistake: walking from the top and copying `x` wherever the dial allows. A later stuck 0 then leaves no way to stay at or above `x`.

**To go just above a limit, raise the lowest possible bit and minimise the rest.**
