## Problem

**Find the minute by which every hungry enclosure has had food, or -1.**

```text
Input    Output
10 4 3   3
8 2 0
```

From 0 with jumps of 4 on 10 places the cart goes 0, 4, 8, 2. The hungry places 8, 2 and 0 are done at minute 3.

## Understand The Problem

- Enclosures are `0` to `n - 1` on a circle.
- Minute `t` puts the cart at `(k × t) mod n`.
- We need the latest of the first visits.

> **Note:** The cart repeats after `n / gcd(k, n)` minutes and visits only multiples of `gcd(k, n)`.

## Coming Up With The Solution

### Example 1: jumps of 6 on 9 places

With n = 9 and k = 6 the cart goes 0, 6, 3 and repeats. A hungry enclosure 3 is fed at minute 2. A hungry enclosure 1 is never fed, so the answer would be -1.

**Why this example?** It shows that the common factor 3 decides which places exist for the cart.

### Brute force

Drive the cart for n minutes and note the first visit of each place. With n up to a billion it is too slow.

### Optimal

We need the smallest `t` with `k·t ≡ x (mod n)`. Let `g = gcd(k, n)`. If `g` does not divide `x`, there is none. Else divide `k`, `n` and `x` by `g`. Now `k/g` has an inverse modulo `n/g`, found once by the extended Euclidean algorithm. So `t = (x/g) × inverse mod (n/g)`. Take the largest `t`. The product can reach 10^18, so use 64-bit numbers or BigInt.

## Writing The Solution

Read the input, call `lastFed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:food-cart-on-round-zoo-track-run]]

The time complexity is O(m + log n) and the extra space is O(1) besides the input.

Common mistake: Overflow in the product, or forgetting to divide by the common factor.

**Divide by the gcd first, then invert.**
