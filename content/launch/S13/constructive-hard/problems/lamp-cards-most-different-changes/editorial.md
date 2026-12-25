## Problem

**Order all 2^k cards from a to b with the most different neighbour XORs.**

```text
Input   Output
3 5 4   5 7 1 6 3 2 0 4
```

The changes are 2, 6, 7, 5, 1, 2, 4. Six of them are different, and no order from 5 to 4 has seven.

## Understand The Problem

- The line has `2^k - 1` changes, and a change is never 0.
- XOR of every card with one number keeps all changes. So the case `a = 0`, last card `a XOR b`, is enough.
- With `k = 1` the only change is already the best.

> **Note:** `rule` is a polynomial over 0 and 1. A shift with this rule is multiplication by 2 in a finite field.

## Coming Up With The Solution

### Example 1: k = 2, rule 7, a = 0, b = 2

Start with `x = 2`. The shift gives 4, and 4 XOR 7 = 3. Then 6 XOR 7 = 1, then 2. The line is `0 3 1 2`. Its changes are 3, 2, 3, so 2 different ones.

**Why this example?** It shows the one repeated change that nobody can avoid.

### Brute force

Build the line card by card and step back. Even 32 cards take far too long.

### Optimal

The XOR of all changes is `a XOR b`, which is not 0. If all `2^k - 1` changes were different, they would be all nonzero numbers, and these XOR to 0 for `k ≥ 2`. So `2^k - 2` is the limit. Now let `next(x) = 2x` in the field. `x XOR 2x` is `3 · x`, and for different `x` it is different. Choose a rule for which the powers of 2 run through all nonzero numbers. Then a walk over all of them has `2^k - 2` different changes. Start the walk after `a XOR b`, so that it ends there, and put `0` in front. The extra change can only repeat one. At the end XOR everything with `a`.

## Writing The Solution

Read the input, call `cardOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-cards-most-different-chan-run]]

The time complexity is O(2^k) for the line, a few times this to find the number for the shift rule and the extra space is O(2^k).

Common mistake: using a polynomial without factors but with a short cycle, as 283 for `k = 8`. Walk the cycle and check its length.

**Prove the limit with one XOR, then let field multiplication reach it.**
