## Problem

**Given `a` (−10^9 to 10^9) and `b` (1 to 10^9), print the real floor of `a / b`: always round down, towards the smaller number, even when `a` is negative. Use only whole-number operations.**

```text
Input:  -7 2
Output: -4
```

In the lesson, "floor is just `a / b`" came with a quiet condition: **for positive numbers**. This problem removes that condition. With a negative `a`, the `/` of C, C++ and Java gives a different answer from the floor, and we must fix it without `if`.

## Understand The Problem

**Input.** One line with 2 whole numbers `a` and `b`. The starter has already read them into `int` variables.

- Can `a` be negative? **Yes**, any time before the start of the test.
- Can `a` be 0? **Yes.** That is the start moment, slot 0.
- Can `b` be negative or 0? **No.** `b` is at least 1, so we never divide by zero.
- Does anything pass `int`? We will check this carefully below, because our formula adds `b` to a remainder.

**Output.** One whole number, the slot, with a minus sign when it is negative.

**Process.** Draw a number line with marks every `b` seconds: …, −2b, −b, 0, b, 2b, … Each slot starts at a mark and ends just before the next mark. The slot of `a` is the mark at or to the **left** of `a`, divided by `b`. "To the left" is the key word. For negative `a`, left means further from zero.

> **Note:** C, C++, Java and JavaScript (with `Math.trunc`) cut a division **toward zero**. For positive numbers, toward zero and down are the same direction. For negative numbers they are opposite: −3.5 toward zero is −3, but down is −4.

## Coming Up With The Solution

Let us place some times by hand.

**Example 1:** `-7 2` → `-4`

Why this example? It is the first sample. The marks are −8, −6, −4, … The mark at or left of −7 is −8, and −8 / 2 = −4. Plain C++ `-7 / 2` gives −3, which is the slot that starts at −6. Time −7 is not in it.

**Example 2:** `-12 4` → `-3`

Why this example? It is the second sample. −12 is exactly on a mark. The mark at or left of −12 is −12 itself, so the slot is −12 / 4 = −3. Any "fix" that always subtracts one more would give −4 here. Exact multiples are where careless fixes break.

**Example 3:** `-4 3` → `-2`

Why this example? The marks are −6, −3, 0. −4 sits between −6 and −3, so its mark is −6 and the slot is −2. Plain `-4 / 3` gives −1. So does `(-4 - 1) / 3`, which is −5 / 3 = −1. One small test catches both wrong ideas.

**Example 4:** `6 3` → `2`

Why this example? A positive exact multiple. Plain `6 / 3` is already right. The idea "subtract 1 first" gives 5 / 3 = 1, which is wrong. Any formula we pick must still work for positive `a`.

**Observations.**

- The floor and plain `/` agree when `a ≥ 0`, and also when `a` is an exact multiple of `b`.
- They disagree only when `a` is negative and not a multiple. Then the floor is exactly 1 less.
- If we knew the "mark to the left", `a − r`, we could divide it with no rounding at all, because it is an exact multiple of `b`.
- So the real job is to find `r`, the distance from the mark up to `a`. That distance is always between 0 and `b − 1`.

### Brute force

Use the definition with exact fractions. Python's `Fraction(a, b)` stores `a / b` with no decimals, and `math.floor` always rounds down:

```text
x ← exact fraction a / b
PRINT floor(x)
```

It is short and clearly right, so it is a good checker. But it needs a fractions library, and C, C++ and Java have none built in. We want plain `%` and `/`.

### Optimal

The remainder `a % b` in C, C++, Java and JavaScript has the sign of `a`. So `-7 % 2` is −1, not 1. It is in −1 to −(b − 1) for negative `a`, and 0 to `b − 1` otherwise. Add `b` and take `% b` again:

```text
READ a, b
r ← (a % b + b) % b      (now 0 ≤ r ≤ b − 1)
q ← (a − r) / b          (a − r is an exact multiple of b)
PRINT q
```

For `-7 2`: `-7 % 2` is −1, plus 2 is 1, `% 2` is 1. So `r` = 1, and (−7 − 1) / 2 = −8 / 2 = −4. For `7 2`: `7 % 2` is 1, plus 2 is 3, `% 2` is 1, and (7 − 1) / 2 = 3. The same 2 lines work on both sides of zero, with no `if`.

**Is it safe in `int`?** `a % b + b` is less than `2b`, so at most 2·10^9 − 1 = 1999999999. The `int` limit is 2147483647, so it fits, but only just. `a − r` is at least −10^9 − (10^9 − 1), which also fits.

**Each language.** In Java, use `Math.floorDiv(a, b)` and `Math.floorMod(a, b)`. They do exactly this. C++ has no such function, so write the 2 lines. In Python, `a // b` already rounds down and `a % b` is already non-negative for positive `b`, so the formula gives the same answer there. In JavaScript, `/` keeps the fraction, but `a - r` is an exact multiple, so the result is a whole number.

**A wrong turn.** Plain `a / b`. It passes every positive test, and every exact multiple like the second sample. It fails only on negative non-multiples, like `-7 2`. That is why it is so easy to miss.

**Another wrong turn.** `(a - 1) / b`, as a quick fix for negatives. It fixes some cases by luck, like `-7 2`. It breaks `6 3`, which becomes 1, and `-4 3`, which stays −1.

> **Note:** A "fix" that you only tested on the example that was broken is not a fix yet. Test it on a positive number and on an exact multiple too.

## Writing The Solution

Check these before you submit:

- Do I make the remainder non-negative with `(a % b + b) % b`?
- Do I divide `a - r`, not `a`?
- In Java, am I using `Math.floorDiv` (or the same formula)?
- Did I test `-7 2` (−4), `-12 4` (−3), `6 3` (2) and `0 7` (0)?
- Is the answer printed with its minus sign?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-7 2`.

[[visual:prayagraj-slot-dry-run]]

| Step | a | b | r | q |
|---|---|---|---|---|
| read | -7 | 2 | – | – |
| rem | -7 | 2 | 1 | – |
| floor | -7 | 2 | 1 | -4 |

Then `-4` is printed. Now try `-12 4` on paper: `-12 % 4` is 0, plus 4 is 4, `% 4` is 0. So `r` = 0 and the answer is −12 / 4 = −3. The second `% b` is what keeps exact multiples right.

**What is the time complexity?** O(1). Two `%`, one addition, one subtraction, one `/`. The brute force is also O(1) for numbers this size.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- Without the second `% b`, an exact multiple would get `r = b` and the answer would be 1 too small.
- `r` here is the "mathematical" remainder, always 0 to `b − 1`. It is what a clock does: 7 seconds before the minute is second 53, not second −7.
- The ceil for negative numbers has the same trap. `(a + b − 1) / b` is safe only for `a ≥ 0`.

**Common mistakes.**

- Trusting `a / b` because it passed the second sample.
- Writing `(a - 1) / b` or `a / b - 1` for every input.
- Using `int(a / b)` in Python, which cuts toward zero like C++. Python's `//` is the real floor.
- Thinking `-7 % 2` is 1 in C++. It is −1.

> **Note:** Before you trust `/` or `%` on negative numbers, ask which language you are in. C, C++, Java and JavaScript cut toward zero; Python rounds down.

**Related problems.** `temperature-change-abs` is another problem where values below zero change the meaning of an everyday word. `tiles-for-floor-ceil` uses ceil division on positive sizes, where `(a + b − 1) / b` is safe.

**Interview follow-up.** What if `b` could also be negative? Then the remainder trick needs care, because `(a % b + b) % b` is no longer between 0 and `b − 1`. Java's `Math.floorDiv` still works. In C++ you would first make `b` positive by flipping the signs of both `a` and `b`, which does not change `a / b`.

**For negative numbers, "toward zero" and "down" point opposite ways: make the remainder non-negative first, then divide an exact multiple.**
