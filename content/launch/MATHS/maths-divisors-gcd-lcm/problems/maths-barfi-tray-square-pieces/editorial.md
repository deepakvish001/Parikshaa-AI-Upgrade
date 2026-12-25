## Problem

**Count the squares cut from an a by b tray, and give the side of the last one.**

```text
Input   Output
58 24   8 2
```

From 58 by 24, two squares of side 24 are cut and 10 by 24 is left. Then two of side 10, two of side 4 and two of side 2. That is 8 squares, and the last side is 2.

## Understand The Problem

- Each cut takes the biggest square that fits, so its side is the shorter side of the piece.
- The order of `a` and `b` does not change the answer.
- The count can be as large as 10^12.

> **Note:** The side of the last square is the greatest common divisor of `a` and `b`: the largest number that divides both.

## Coming Up With The Solution

### Example 1: a tray that needs three sizes

Take 22 by 8. Two squares of side 8 leave 6 by 8. One square of side 6 leaves 6 by 2. Three squares of side 2 finish it. So there are 6 squares and the last side is 2.

**Why this example?** The number of squares of each size changes, and that number is exactly a quotient.

### Brute force

Cut one square at a time. A tray of 10^12 by 1 needs 10^12 cuts, which is far too slow.

### Optimal

From a piece `a` by `b`, the halwai cuts `a // b` squares of side `b` one after another, and `a % b` by `b` is left. So add the quotient and go on with `(b, a % b)`. This is Euclid's algorithm. It is fast because `a % b` is always less than half of `a`: if `b` is small, the remainder is below `b`; if `b` is more than half of `a`, the remainder is `a - b`. So the numbers halve every two rounds, about 80 rounds at most here. If `a` is shorter than `b`, the first round adds 0 and swaps them.

## Writing The Solution

Read the input, call `cutTray`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-barfi-tray-square-pieces-run]]

The time complexity is O(log min(a, b)) and the extra space is O(1).

Common mistake: stopping when the short side is 1, although those squares must still be cut.

**Cutting squares is Euclid: quotients count the squares, the last divisor is the gcd.**
