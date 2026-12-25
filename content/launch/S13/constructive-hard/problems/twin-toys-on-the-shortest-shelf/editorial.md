## Problem

**Place n pairs with the distances 1 to n on a shelf that is as short as possible.**

```text
Input     Output
4         8
2 1 4 3   3 1 4 1 3 4 2 2
```

The distances 4, 2, 3, 1 go to places 1-5, 2-4, 3-6 and 7-8. All 8 places are used.

## Understand The Problem

- The input only says which pair has which distance.
- `L` is at least `2n`, because there are `2n` toys.
- The empty place may be anywhere.

> **Note:** Mirroring a correct shelf keeps all distances.

## Coming Up With The Solution

### Example 1: n = 2

With 4 places the sum of all places is 10. Distance 1 and distance 2 add up to 3. If the left toys have sum `x`, the right ones have `x + 3`, so `2x + 3 = 10`. No whole `x` fits, so 4 places are not enough. With 5 places we have 1-3 and 4-5.

**Why this example?** The same count decides every `n`.

### Brute force

Place the largest distance first on every free place and go back when stuck. It is fast for small `n` and explodes later. Use it to see the pattern.

### Optimal

In general `2x + n(n + 1) / 2 = n(2n + 1)`. This has a whole solution only if `n` leaves 0 or 1 modulo 4. For the others we need at least `2n + 1` places. To build a shelf, put pairs around one centre: places `c - 1, c + 1`, then `c - 2, c + 2`, give the distances 2, 4, 6 and so on, and a centre between two places gives the odd ones. A big nest takes all distances of one parity, two smaller nests take most of the other parity, and 3 to 5 single pairs fill the gaps. There is one table for each remainder modulo 4. Very small `n` come from the search.

## Writing The Solution

Read the input, call `twinShelf`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:twin-toys-on-the-shortest-shel-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: printing the distance on the shelf and not the number of the pair.

**Let parity give the bound, let small searches show the pattern, then check the formula for many n.**
