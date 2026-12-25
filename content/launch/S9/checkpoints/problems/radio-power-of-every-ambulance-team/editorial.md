## Problem

**Add `size * d * d` over every non-empty team, where `d` is the spread of the team.**

```text
Input     Output
4         443
4 1 6 2
```

Sorted positions are 1 2 4 6. Each pair of end members fixes the distance, and the members between them are free to join.

## Understand The Problem

- Teams are sets of ambulances, not sets of positions.
- Only the leftmost and rightmost member decide `d`.
- There are `2^n` teams, so they cannot be listed.

> **Note:** After sorting, a pair `i < j` with `g = j - i - 1` ambulances between has `2^g` teams of total size `T(g) = 2·2^g + g·2^(g-1)`.

## Coming Up With The Solution

### Example 1: three positions

Take 0, 1 and 3. Pair 0,1 adds 2·1, pair 1,3 adds 2·4, and pair 0,3 has one ambulance between: T is 5, so 5·9 = 45. The total is 2 + 8 + 45 = 55.

**Why this example?** It has one pair with a free member, where the team size matters.

### Brute force

Try all `2^n` subsets. This stops working near 25 ambulances.

### Optimal

For a right end `j` we need the sum of `T(g)·(x[j] - x[i])^2` over all earlier `i`. Expanding gives `x[j]^2·A - 2·x[j]·B + C`, where `A`, `B`, `C` are sums of `T`, `T·x` and `T·x^2`. When `j` moves on, every `g` grows by one and `T(g+1) = 2·T(g) + 2^g`. So keep also the sums of `2^g`, `2^g·x`, `2^g·x^2`, which simply double. A new position enters with `T = 2` and `2^0 = 1`. Six numbers and one pass are enough, all modulo `1000000007`.

## Writing The Solution

Read the input, call `totalPower`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:radio-power-of-every-ambulance-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: overflow from multiplying before reducing, or a negative remainder after subtracting.

**When a sum over subsets depends only on the ends, count the middle with powers of two.**
