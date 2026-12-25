## Problem

**Count the beats on which the first pointer's mark is smaller than the second's.**

```text
Input     Output
4         2
5 5 1 2   2
5 5 2 1   4
6 4 2 3   0
4 7 3 3
```

On the first dial the pairs of marks are (1,2), (2,4), (3,1), (4,3), (0,0). The first is smaller in two of them. The other dials are counted the same way, giving 2, 4 and 0.

## Understand The Problem

- After `i` beats the marks are `a·i mod m` and `b·i mod m`.
- Equal marks do not count.
- `n` can be 10^9 on each of 10000 dials, so no loop over the beats.

> **Note:** Put `c = (a - b) mod m`. The remainder of `c·i` is the difference of the two marks, brought into the range 0 to m - 1.

## Coming Up With The Solution

### Example 1: the first pointer is slower

Take `m = 10`, `a = 3`, `b = 7` and beat 2. The marks are 6 and 4, so he is not behind. Here `c = 6` and `c·2 mod 10 = 2`, which equals 6 - 4 with nothing added. On beat 1 the marks are 3 and 7, and `c mod 10 = 6` equals 3 - 7 + 10, so he is behind.

**Why this example?** The same three numbers show both cases: without the extra 10 and with it.

### Brute force

Move both pointers for every beat and compare. That is up to 10^13 moves in total.

### Optimal

`c·i mod m` equals `x - y` when `x ≥ y`, and `x - y + m` when `x < y`, where `x` and `y` are the two marks. So the indicator of "behind" is that extra `m`, divided by `m`. Write each remainder as `v - m·floor(v / m)`. The indicator becomes `floor(a·i/m) - floor(b·i/m) - floor(c·i/m) + (c - a + b)·i/m`. The last part is 0 when `a ≥ b` and `i` when `a < b`. Summing over `i` needs three floor sums, each like Euclid's algorithm.

## Writing The Solution

Read the input, call `countBehind`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-drummers-on-round-dial-run]]

The time complexity is O(t · log m) and the extra space is O(1).

Common mistake: forgetting the last part. Then every dial with `a < b` comes out wrong, even negative.

**A comparison of two remainders is just a few floors, and floors can be summed fast.**
