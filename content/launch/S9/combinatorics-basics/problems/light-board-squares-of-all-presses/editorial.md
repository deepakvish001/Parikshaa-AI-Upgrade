## Problem

**Add the squares of the readings over all sets of switches.**

```text
Input   Output
2       14
1 2
```

Switches 1 and 2 give the sets nothing, {1}, {2} and both, with readings 0, 1, 2, 3. The sum of squares is 14.

## Understand The Problem

- A reading is the XOR of the wirings of the pressed switches.
- All `2^n` sets count, including the empty set.
- Only the 30 bulbs matter, so there are at most 900 pairs.

> **Note:** A bulb that no switch touches is never on.

## Coming Up With The Solution

### Example 1: two bulbs that always move together

Take 3 switches, all wired to bulbs 0 and 1. A reading is 3 when an odd number of switches is pressed, which happens in 4 of 8 sets. The sum is 4·9 = 36. Bulbs 0 and 1 are on together in 4 sets, not 2.

**Why this example?** It shows the case where two bulbs are not independent.

### Brute force

Try all `2^n` sets. With 80000 switches that is impossible.

### Optimal

Write the reading as the sum of `2^b` over lit bulbs. Its square is the sum of `2^(b+c)` over ordered pairs of lit bulbs. So for each pair count the sets where both are on. One wired bulb is on in half of the sets. For two bulbs look at which of them each switch touches. If all switches touch both or neither, they are twins and are on together in `2^(n-1)` sets. Otherwise all four on/off states are equally frequent, so `2^(n-2)`. Keep for each bulb the AND of the wirings that have it and the OR of those without it.

## Writing The Solution

Read the input, call `sumSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:light-board-squares-of-all-pre-run]]

The time complexity is O(30·n + 900) and the extra space is O(1).

Common mistake: using a quarter for every two different bulbs.

**Squares become pairs of bits, and pairs of bits are independent unless they are copies.**
