## Problem

**Count the pairs of seconds whose gap equals the product of their strengths.**

```text
Input         Output
6             2
3 2 9 1 8 1
```

The flash of strength 1 in second 4 pairs with the 3 three seconds earlier and the 2 two seconds earlier.

## Understand The Problem

- The gap `j - i` is at most `n - 1`.
- So the product of the two strengths is also at most `n - 1`.
- A strength of `n` or more can never be the larger end of a pair.

> **Note:** If the product is small, the smaller of the two numbers is at most the square root of it.

## Coming Up With The Solution

### Example 1: the larger strength comes second

Take strengths 1, 7, 7, 7, 4. Seconds 1 and 5 are 4 apart and 1 times 4 is 4. The larger strength is 4, at the right end, so from it we look 4 seconds to the left and find the 1.

**Why this example?** It shows that the search from the larger end has to go both ways.

### Brute force

Test all pairs. With 100000 seconds there are about 5 billion pairs, which is too slow.

### Optimal

Count every pair from the end with the larger strength `x`. The partner strength `v` is at most `x`, and `x·v` is at most `n - 1`, so `v ≤ min(x, (n-1)/x)`, never more than about 316. For each `v`, the partner can only sit `x·v` seconds to the right or to the left. Check both. A pair with two equal strengths would be found from both ends, so to the left allow only `v < x`. The total work is about n times 316.

## Writing The Solution

Read the input, call `echoPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ping-gap-equals-strength-produ-run]]

The time complexity is O(n √n) and the extra space is O(n).

Common mistake: trying all partner values from every index. When strengths are 1 this is quadratic.

**When two factors have a small product, walk from the larger one and try the small one.**
