## Problem

**Choose some baskets so that the total is as large as possible and divisible by `k`.**

```text
Input     Output
4 5       20
4 7 3 9
```

The four baskets hold 23 puris and 23 leaves remainder 3 with 5 tables. Leaving the basket of 3 gives 20, and no choice gives a larger multiple of 5.

## Understand The Problem

- `a[i]` is the number of puris in basket `i`, and `k` is the number of tables.
- A basket is taken whole or not at all.
- Taking nothing is a total of 0, so an answer always exists.

> **Note:** The total can reach 10^14, so use `long long` in C and C++ and `long` in Java.

## Coming Up With The Solution

### Example 1: two baskets must go

Take `k = 4` and baskets 8, 5, 5, 3. The total is 21, remainder 1. No single basket with remainder 1 helps much: only 5 has it, giving 16. Leaving 3 and 5 gives 13, which is not a multiple of 4. So 16 is the answer.

**Why this example?** It shows that removing by remainder has several cases, while a table of remainders handles them all.

### Brute force

Each basket is taken or left, so try all choices and check the total. With `n` up to 100000 there are 2 to the power 100000 choices, far too many.

### Optimal

Only the remainder of a total decides what can be added to it later. So for every remainder keep the largest total reached. Start with 0 for remainder 0 and "none" elsewhere. For each basket, copy the table, add the basket to every old total, and keep the larger value under the new remainder. The answer is the value at remainder 0. The work is `n * k`, only 5000000 steps.

## Writing The Solution

Read the input, call `bestSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-largest-sum-divisible-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: updating the same table while reading it, so one basket is counted twice.

**When only divisibility matters, the remainder is the whole state.**
