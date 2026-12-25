## Problem

**Find the `k`-th positive number that uses only the given digit keys.**

```text
Input     Output
135 100   5151
```

With keys `135` there are 39 tokens of up to three digits, so token 100 has four digits. The conversion gives the digits 1, 5, 1, 5 from the right, which reads `5151`.

## Understand The Problem

- `keys` is in increasing order, so the index of a key is its rank.
- Shorter numbers are always smaller, so order by value is order by length first.
- Whether `0` is a key changes the counting.

> **Note:** `k` can be 10^18, so use 64-bit integers, and `BigInt` in JavaScript.

## Coming Up With The Solution

### Example 1: two keys, with and without zero

With keys `04` the tokens are 4, 40, 44, 400. For `k = 3`, write 3 in base 2: it is `11`, which maps to `44`. With keys `46` the tokens are 4, 6, 44, 46. For `k = 4`: 3 gives remainder 1, key 6, then k is 1; 0 gives remainder 0, key 4, then k is 0. The answer is `46`.

**Why this example?** The two sets have the same size but need two different rules.

### Brute force

Test 1, 2, 3 and so on and count those that use only working keys. The answer can have 60 digits, so this never finishes.

### Optimal

Let `d` be the number of keys. If `0` is a key, the tokens together with 0 are exactly all numbers written in base `d` with these symbols, in order, so token `k` is `k` in base `d`. If `0` is not a key, there is no empty digit: the digits run from 1 to `d`. Take away 1, use the remainder as the index of the last key, divide by `d`, and repeat until `k` is 0.

## Writing The Solution

Read the input, call `kthToken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:token-from-allowed-digits-run]]

The time complexity is O(log k) and the extra space is O(log k).

Common mistake: using one rule for both kinds of key sets.

**A base without a zero digit needs a subtraction before every division.**
