## Problem

**Count the sprocket sizes from `lo` to `hi` whose marked tooth meets at least `k` different links.**

```text
Input      Output
12 4 1 8   5
```

The chain has 12 links and we need 4 different ones. A size with gcd `g` meets `12 / g` links, so `g` must be at most 3. Five sizes from 1 to 8 pass.

## Understand The Problem

- `L` is the number of links, `k` the number of different links needed.
- `lo` and `hi` are the smallest and the largest sprocket, both included.
- The answer can be 0 and can be as large as `10^12`.

> **Note:** After `j` turns the tooth holds link `j · t` modulo `L`, so only multiples of `gcd(L, t)` are reached.

## Coming Up With The Solution

### Example 1: a chain of 18 links

Take `L = 18`, `k = 3`, sizes 1 to 18. The limit is 6. The divisors are 1, 2, 3, 6, 9, 18. Sizes with gcd exactly 9 are only 9, and with gcd 18 only 18. So 16 sizes are good.

**Why this example?** Only two divisors are above the limit, so it is easy to check by hand.

### Brute force

Try each size, take its gcd with `L` and test `L / gcd ≥ k`. The range can hold `10^12` sizes, which is far too slow.

### Optimal

The gcd is a divisor of `L`, and there are at most a few thousand. Start with `count[d]` = multiples of `d` in the range. These include sizes whose gcd is a larger multiple of `d`. For each prime `p` of `L`, going through `d` from small to large, do `count[d] -= count[d·p]` when `d·p` divides `L`. Now each count means gcd exactly `d`. Add those with `d ≤ L / k`.

## Writing The Solution

Read the input, call `countCogs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chain-sprocket-wear-spread-run]]

The time complexity is O(√L + D · P), D divisors and P distinct primes of L and the extra space is O(D).

Common mistake: subtracting the multiples of every bad divisor separately. A size divisible by two of them is then removed twice.

**Counting by gcd is counting multiples and then removing one prime at a time.**
