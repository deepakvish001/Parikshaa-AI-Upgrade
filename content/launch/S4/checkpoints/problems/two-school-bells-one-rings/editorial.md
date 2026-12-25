## Problem

**Count the minutes up to `t` in which exactly one of the two bells rings.**

```text
Input    Output
8 5 80   22
```

With periods 8 and 5 and `t` = 80, the first bell rings 10 times and the second 16 times. They meet at 40 and 80, and both of these must go from both counts.

## Understand The Problem

- A minute counts when it is a multiple of `a` or of `b`, but not of both.
- `t` can be as large as `10^12`, so you cannot walk minute by minute.
- If no minute fits, the answer is 0.

> **Note:** The bells meet at multiples of the lcm, not at multiples of `a * b`.

## Coming Up With The Solution

### Example 1: periods with a shared factor

Take `a` = 6, `b` = 4 and `t` = 24. The first bell rings 4 times and the second 6 times. The lcm is 12, so they meet at 12 and 24. The answer is 4 + 6 - 4 = 6, the minutes 4, 6, 8, 16, 18 and 20.

**Why this example?** Here `a * b` is 24 and the lcm is 12. A solution that uses the product misses a meeting.

### Brute force

Test every minute from 1 to `t` with two remainder checks. With `t` = `10^12` this is far too slow.

### Optimal

The number of multiples of `a` up to `t` is `t // a`. Add the same for `b`. A common minute was added twice, and we want it zero times, so subtract `t // lcm` two times. The lcm is `a // gcd * b`; divide first so that the number stays small. It still needs a 64-bit type.

## Writing The Solution

Read the input, call `aloneMinutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-school-bells-one-rings-run]]

The time complexity is O(log min(a, b)) and the extra space is O(1).

Common mistake: subtracting the common minutes only once. That gives the count of minutes with at least one bell.

**"Exactly one" removes the overlap twice, "at least one" removes it once.**
