## Problem

**Find the smallest `b ≥ B` such that `p^e` divides `C(a + b, a)`.**

```text
Input      Output
2          3
5 0 2 2    14
4 10 3 2
```

In base 2, `5 = 101`. With `b = 3 = 011` the addition carries at three places, so 4 divides `C(8, 5)`.

## Understand The Problem

- The exponent of `p` in `C(a + b, a)` equals the number of carries in `a + b` in base `p`.
- The carries may sit at any places, not only the lowest ones.
- `B` is a lower limit, so `b` must be compared with it.

> **Note:** The answer is at most `B + p^(v+e)`, where `v` counts how often `p` divides `a`; this is below about `10^18`.

## Coming Up With The Solution

### Example 1: two carries in base 3

Take `a = 3 = (1,0)`, `B = 0`, `p = 3`, `e = 1`. The lowest digit of `a` is 0, so it cannot start a carry. At the next place the digit 1 needs a digit 2 in `b`, which gives `b = 6`. Indeed `C(9, 3) = 84` is divisible by 3.

**Why this example?** The zero at the bottom forces the carry to move up.

### Brute force

Test `b = B, B + 1, …` and count carries. The answer can be near `10^9` or far more, so this is too slow.

### Optimal

Choose the digits of `b` from the lowest place. After some places, the future depends only on the carry, on the number of carries (capped at `e`), and on whether the built part is below, equal to or above that part of `B`. Keep the smallest part for each of these states. Among the digits that lead to the same new state only the smallest matters: 0, the smallest digit that carries, and the digit of `B`. A digit above that of `B` that does not carry is never needed: lowering it to the digit of `B` and making every lower digit `p − 1` gives a smaller valid `b`. At the end take the best state with `e` carries that is not below `B`.

## Writing The Solution

Read the input, call `minSecond`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-second-plot-carries-run]]

The time complexity is O(e · log(answer)) and the extra space is O(e).

Common mistake: taking `b` as `−a` modulo `p^e`. It gets the carries only at the bottom, and a much smaller `b` may exist.

**A lower limit and a carry count fit together in a small digit DP.**
