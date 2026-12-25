## Problem

**Write each prize amount in English words.**

```text
Input    Output
2        Forty Two
42       One Hundred Twenty Three Thousand Four Hundred Fifty Six
123456
```

42 is `Forty Two`. 123456 splits into 123 and 456: say 123, add `Thousand`, then say 456.

## Understand The Problem

- Each group of three digits is read the same way.
- A group that is `000` adds no word, not even its name.
- `Zero` is used only when the whole amount is 0.

> **Note:** The amounts reach about 10^12, so use a 64-bit type in C, C++ and Java.

## Coming Up With The Solution

### Example 1: empty groups in the middle

Take 2000000040. The billions group is 2, giving `Two Billion`. The millions and thousands groups are 0, so they add nothing. The units group is 40, giving `Forty`.

**Why this example?** Two groups in the middle are empty, and their names must not appear.

### Brute force

Recursion that takes the largest scale that fits, says the quotient and then the remainder. It is short and correct, and the remainder being 0 ends it.

### Optimal

Keep a table of the words for 1 to 19 and for the tens. Visit the scales 10^9, 10^6, 10^3 and 1. The group is `x / value % 1000`. If it is not 0, say its hundreds digit with `Hundred`, then the rest: a tens word first when the rest is 20 or more, then a unit or teen word. Add the scale name. Handle 0 first.

## Writing The Solution

Read the input, call `numberInWords`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-cricket-prize-money-wo-run]]

The time complexity is O(q) and the extra space is O(1).

Common mistake: adding `Thousand` or `Million` even when that group is zero.

**Solve the three-digit group once, and reuse it for every scale.**
