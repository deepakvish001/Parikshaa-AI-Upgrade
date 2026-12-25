## Problem

**Where does the code stand after `k` presses, and how often did it jump back to the first code?**

```text
Input   Output
1       cab 0
abc 4
```

The code starts at `abc`, the first of six. Four presses walk to the fifth code `cab`. The sixth is never passed, so the wrap count stays zero.

## Understand The Problem

- The next code uses exactly the same characters, repeats included.
- Digits are smaller than letters, which is the normal order of `char`.
- A wrap is one press that goes from the largest code to the smallest.

> **Note:** a code with all characters equal has only one arrangement, so every press is a wrap.

## Coming Up With The Solution

### Example 1: a round of three

Take `aab` and seven presses. The codes cycle as `aab`, `aba`, `baa`, so one round is three presses and holds one wrap. Seven presses are two full rounds (two wraps) and one extra press to `aba`. The extra press does not wrap, so the answer is `aba 2`.

**Why this example?** it shows that the round is shorter than 3! = 6 when letters repeat.

### Brute force

Call `next_permutation` once for every press and count the `false` results. It is correct, but `k` can be `10^18`, far beyond any time limit.

### Optimal

`next_permutation` changes the range to the next larger arrangement. From the largest one it returns `false` and leaves the range sorted, which is exactly the locker's jump. The codes therefore form a circle. Walk it once until the starting code comes back and count the steps; eight characters give at most 40320. Every full circle passes the largest code exactly once, so the full circles add `k / round` wraps. Press only `k % round` times more, counting the `false` results.

## Writing The Solution

Read the input, call `pressButton`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(8! * n) per locker and the extra space is O(n).

Common mistake: using `n!` as the round length. With repeated letters the circle is shorter, and the wrap count comes out too small.

**`next_permutation` walks a circle of distinct arrangements, so reduce huge step counts by its length.**
