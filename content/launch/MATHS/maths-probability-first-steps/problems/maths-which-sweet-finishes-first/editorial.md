## Problem

**For each tray, find the chance for each sweet to be the first one finished.**

```text
Input   Output
2       332748118 332748118 332748118
1 1 1   332748118 332748118 332748118
2 2 2
```

In sample 1 all three piles are equal, so by symmetry each has chance 1/3.

## Understand The Problem

- The pieces are drawn without putting back, so the whole game is one random order of all pieces.
- Exactly one sweet is finished first, so the three values add to 1.
- The values are printed modulo 998244353.

> **Note:** A smaller pile finishes first more often, but not in proportion to one over its size.

## Coming Up With The Solution

### Example 1: a tray with 1, 2 and 1 pieces

Take `a = 1`, `b = 2`, `c = 1`, so `S = 4`. Order kaju, barfi, peda: last is peda 1/4, then among kaju and barfi last is barfi 2/3, giving 1/6. Order kaju, peda, barfi: last is barfi 2/4, then peda beats kaju 1/2, giving 1/4. Kaju total: 5/12. Barfi gets 1/6 and peda 5/12.

**Why this example?** The piles are unequal, so the two orders give different numbers and cannot be doubled from one.

### Brute force

Keep a table over how many pieces of each sweet are left. It is correct, but it has 10^18 states at the largest size.

### Optimal

Draw the whole order in advance. For the finishing order kaju, barfi, peda the last piece must be peda, chance `c/S`; among kaju and barfi only, the last must be barfi, chance `b/(a+b)`. Add the other order with barfi and peda swapped. Get the inverses with Fermat powers, so each tray costs about 120 multiplications.

## Writing The Solution

Read the input, call `firstToFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-which-sweet-finishes-fir-run]]

The time complexity is O(t · log M) and the extra space is O(1).

Common mistake: thinking about the first piece drawn instead of the last one.

**When a question asks what runs out first, look at the random order from the back.**
