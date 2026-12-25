## Problem

**Count the gateway plans whose blocks have allowed lengths and never match a neighbour.**

```text
Input     Output
4 2 1 3   6
```

For 4 payments the lengths (2,2) and (1,1,2) are forbidden because two touching blocks match. Three lists remain, each giving 2 plans.

## Understand The Problem

- A block is as long as possible, so the next block uses a different gateway.
- Only touching blocks must differ in length. Blocks further apart may match.
- The answer is taken modulo 1000000007.

> **Note:** A new block may pick `k − 1` gateways, but the first block may pick `k`.

## Coming Up With The Solution

### Example 1: two lengths only

Take `n = 5`, `k = 2`, `lo = 1`, `hi = 2`. The lengths must switch between 1 and 2, so the lists are (2,1,2) and no other, since (1,2,1) has only 4 payments. That list gives 2 plans.

**Why this example?** It shows that the length rule removes almost everything.

### Brute force

Try all `k^n` plans and check each. This works only for tiny `n`.

### Optimal

Let `ways[i][len]` count plans of `i` payments whose last block has `len` payments, and `total[i]` be their sum. If `len = i`, there are `k` plans. Otherwise the earlier part has `i − len` payments and may end with any length except `len`: that is `total[i − len] − ways[i − len][len]`. Multiply by `k − 1`. Each state costs constant time, so the whole table costs about `n²` steps.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:payment-blocks-never-equal-nei-run]]

The time complexity is O(n · (hi − lo + 1)) and the extra space is O(n^2).

Common mistake: Looping over all previous lengths for every state, which is cubic. Also forgetting to add the modulus after a subtraction.

**To ban one previous choice, take the total and subtract that choice.**
