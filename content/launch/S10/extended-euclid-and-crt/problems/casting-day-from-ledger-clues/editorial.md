## Problem

**Say whether the clues leave no day, one day or many, and at which clue that became clear.**

```text
Input   Output
100 5   4 67
4 3
6 1
5 2
7 4
3 1
```

The clues are merged one after another. The fitting days shrink from 25 to 8, then 2, then only day 67. The fifth clue is true for 67, so the answer is `4 67`.

## Understand The Problem

- Clue `i` means `X % p_i = r_i`.
- The day lies between 1 and `N`, so only those days count.
- The first number of the output says which of the three cases you are in.

> **Note:** A later clue can still kill the last day, so you cannot stop reading early.

## Coming Up With The Solution

### Example 1: divisors that share a factor

Take `N = 60` with clues "1 more than a multiple of 4" and "3 more than a multiple of 6". Both sides must be odd, which they are. The days are 9, 21, 33, 45, 57, so the combined clue is remainder 9 by 12, and 5 days fit.

**Why this example?** The divisors 4 and 6 are not coprime, and the combined divisor is 12, not 24.

### Brute force

Keep every day from 1 to `N` and cross out the bad ones. With `N` near 10^18 this cannot even be stored.

### Optimal

Two clues become one: solve `rem + mod·t ≡ r (mod p)` with the gcd and a modular inverse, or find that it is impossible. The new divisor is the lcm. When the lcm passes `N`, at most one day is left, so compute that day and check the range. When one day is left, fix it and test the other clues directly.

## Writing The Solution

Read the input, call `castingDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:casting-day-from-ledger-clues-run]]

The time complexity is O(n · log N) and the extra space is O(1).

Common mistake: letting `mod · t` overflow 64 bits when both divisors are near 10^18.

**Stop growing the modulus as soon as the range can hold only one answer.**
