## Problem

**Count circular placements of m rubies with every gap between a and b, where turned copies are one design.**

```text
Input     Output
8 4 0 2   6
```

For `8 4 0 2` the gaps sum to 4 with each at most 2, and six circular lists exist.

## Understand The Problem

- Only the circle of gaps matters.
- A turn that changes nothing exists only when the bangle repeats a shorter block.
- Both limits apply to every gap, including the one that closes the circle.

> **Note:** Dividing the straight count by `n` or `m` alone is wrong, since repeating designs are counted fewer times.

## Coming Up With The Solution

### Example 1: A tiny bangle

Take `n = 4`, `m = 2`, gaps 0 to 2. Gap lists are (0,2), (1,1), (2,0). The first and third are one design, so there are 2.

**Why this example?** The list (1,1) is its own turn, which is why plain division by 2 would give 1.5.

### Brute force

Trying every set of sockets costs a binomial coefficient, impossible for `n = 10^6`.

### Optimal

By Burnside the answer is the average number of fixed bangles over all turns. A turn with period count `d` fixes bangles made of `d` equal blocks, so `d` must divide `n` and `m`. A block of `n/d` sockets with `m/d` rubies can be chosen in `n/m` times the number of gap lists. There are `phi(d)` such turns, and the sum over `d` divided by `m` is the answer. Gap lists with limits come from stars and bars with inclusion and exclusion on gaps over `b`.

## Writing The Solution

Read the input, call `countBangles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:turning-bangle-rubies-bounded-run]]

The time complexity is O(n + σ(gcd(n, m)) + √n) and the extra space is O(n).

Common mistake: Forgetting `phi(d)`, or taking divisors of `m` that do not divide `n`.

**Count fixed points per divisor, then average.**
