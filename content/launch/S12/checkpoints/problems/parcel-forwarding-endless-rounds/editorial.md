## Problem

**Count the cycles of the rule `x -> k * x mod n` and find the longest path into a cycle.**

```text
Input   Output
1       3 1
18 2
```

For `n = 18`, `k = 2`: the prime 2 is shared and costs one forward. The other part is 9, whose divisors 1, 3 and 9 give one round each.

## Understand The Problem

- Offices are remainders modulo `n`.
- A round is a cycle; offices outside it lead into one.
- `n` is up to `10^12`, so offices cannot be visited.

> **Note:** When `k` shares a prime with `n`, the rule is not a shuffle of the offices.

## Coming Up With The Solution

### Example 1: a shared prime and an odd part

Take `n = 20`, `k = 2`. Split 20 into 4 and 5. The factor 4 dies after 2 forwards. Modulo 5 we have 0 alone and 1, 2, 4, 3 together, so there are 2 rounds and the wait is 2.

**Why this example?** It shows both outputs coming from different parts of `n`.

### Brute force

Follow a parcel from every office until it repeats. With `10^12` offices this cannot finish.

### Optimal

Write `n = a * b` where `a` holds the primes that divide `k`. A prime with exponent `e` in `n` and `f` in `k` vanishes after `ceil(e / f)` forwards; the largest such value is the wait. Rounds live on the multiples of `a` and look like multiplication modulo `b`. For each divisor `d` of `b`, `phi(d)` offices form rounds of length `ord(d)`. The order modulo `p` divides `p - 1`; from `p^j` to `p^(j+1)` it stays or grows `p` times; different primes combine by lcm.

## Writing The Solution

Read the input, call `parcelRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-forwarding-endless-roun-run]]

The time complexity is O(t · (sqrt(n) + D · log n)) and the extra space is O(D).

Common mistake: assuming the order modulo `p^2` is always the order modulo `p` times `p`.

**Shared primes make tails, coprime primes make cycles.**
