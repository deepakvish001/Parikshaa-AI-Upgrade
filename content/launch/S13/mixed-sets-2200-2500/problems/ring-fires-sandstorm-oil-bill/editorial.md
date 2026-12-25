## Problem

**Fires on a ring go out in random order. Find the expected sum of the squared oil of the chain of each fire as it goes out.**

```text
Input       Output
5           499122227
1 1 1 1 1
```

The whole ring gives 25. A row of 4 fires is left, and it gives 25.5 on average. The sum 101/2 is `499122227` modulo `M`, because 2 · 499122227 = 998244454 = `M` + 101.

## Understand The Problem

- The chain is taken just before the fire goes out, so the fire itself is in it.
- The first number is always the square of the whole oil.
- The answer is a fraction, printed modulo `998244353`.

> **Note:** Fire `n` is next to fire `1`. Two fires can be joined around both sides of the ring.

## Coming Up With The Solution

### Example 1: four fires, two of them across

Take four fires and look at fires 1 and 3. When fire 1 goes out, they share a chain if 1, 2, 3 all burn (chance 1/3) or if 1, 4, 3 all burn (1/3). Both happen when all four burn (1/4). So the chance is 1/3 + 1/3 − 1/4 = 5/12.

**Why this example?** The two ways overlap. A solution for a straight wall sees only one of them.

### Brute force

Keep the expected value for every set of burning fires. That is `2^n` sets, too many beyond about 20 fires.

### Optimal

`T²` is the sum of `a[j] · a[k]` over all pairs in the chain. So we need, for each pair, the expected number of fires that see both in their chain. A set of `m` fires with `i` in it is complete when `i` goes out with chance `1/m`. If `i` lies between `j` and `k`, there are three ways to join them, and each leaves out one of the three gaps. Any two ways together need all `n` fires, so subtract `2/n`. The sum over all `i` gives harmonic sums and depends only on the distance of `j` and `k`. Then add up the products for each distance, which takes O(n²).

## Writing The Solution

Read the input, call `expectedReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ring-fires-sandstorm-oil-bill-run]]

The time complexity is O(n²) and the extra space is O(n).

Common mistake: treating the ring as a line, or adding the ways without taking away their overlap.

**In a random order, a set is complete when its member i leaves with chance one over its size.**
