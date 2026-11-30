## Problem

**A square plot has an area of `a` square centimetres, and `a` is a perfect square (1 ≤ a ≤ 10^12). Print the length of one side as a whole number.**

```text
Input:  9801
Output: 99
```

The side is the square root of the area. The language gives us `sqrt`, but it returns a `double`. So this problem is about 2 things: storing a big `a` in the right type, and turning the `double` back into a whole number safely.

## Understand The Problem

**Input.** One line with 1 whole number, `a`. The starter has already read it into a `long long` (C++, C) or a `long` (Java).

- How big can `a` be? Up to 10^12. The biggest `int` is 2147483647, about 2·10^9. So `a` does **not** fit in `int`.
- How big can the side be? The square root of 10^12 is 10^6. The side fits in `int`, but we keep it in `long long` / `long` to match `a`.
- Can `a` be 1? **Yes.** The side is 1.
- Is `a` always a perfect square? **Yes.** So the exact answer is always a whole number.

**Output.** One whole number: the side. Not `99.0` and not `1e+06`.

**Process.** Take the square root, then turn it into a whole number. Since the true root is a whole number, the only question is how to make the `double` land on it.

> **Note:** `sqrt` always gives a `double`, even for 9801. In C++ write `sqrt((double) a)` with `#include <cmath>`; in Java it is `Math.sqrt(a)`. To print a whole number, you must convert the result back.

## Coming Up With The Solution

Let us try some plots by hand.

**Example 1:** `9801` → `99`

Why this example? It is the first sample. 99 × 99 = 9801. `sqrt(9801.0)` is 99.0, and we print `99`.

**Example 2:** `15241383936` → `123456`

Why this example? It is the second sample, and `a` is bigger than 2147483647. A program that reads `a` into an `int` breaks here. In C++ the read fails and `a` becomes 2147483647, so it prints 46340. In Java `nextInt` crashes.

**Example 3:** `1` → `1`

Why this example? It is the smallest plot. The root is 1.0 and the answer is 1.

**Example 4:** `1000000000000` → `1000000`

Why this example? It is the largest plot, 10^12. The root is 10^6. Printing the `double` directly in C++ gives `1e+06`, because `cout` shows only 6 significant digits by default.

**Observations.**

- The input needs 64 bits, but the answer is at most 10^6.
- A `double` holds every whole number up to about 9·10^15 exactly, so `(double) a` is exact here.
- The true root is a whole number, so the `double` result should be very close to it. "Very close" is the key: it might be a tiny bit above or a tiny bit below.

### Brute force

Do not use `sqrt` at all. Try sides 1, 2, 3, … until the square reaches `a`:

```text
side ← 1
WHILE side × side < a:
    side ← side + 1
PRINT side
```

It uses only whole numbers, so it is exact. But it needs a loop, which comes later in S1, and it takes up to 10^6 steps. It makes a good checker.

### Optimal

```text
READ a                       (64-bit)
root ← sqrt((double) a)
side ← round(root)           (to the nearest whole number)
PRINT side
```

In C++: `(long long) llround(sqrt((double) a))`. In Java: `Math.round(Math.sqrt(a))`, which already returns a `long`. In C: `llround` from `<math.h>`. In Python: `round(math.sqrt(a))`. In JavaScript: `Math.round(Math.sqrt(a))`.

**Why round and not just cast?** A cast `(long long) root` **cuts** the decimals. If `root` came out as 98.99999999999999 instead of 99.0, the cut would give 98, which is wrong. Rounding to the nearest gives 99 whether the error is a tiny bit up or a tiny bit down. For perfect squares this size, today's computers usually give the exact root, so the plain cast often works. But "usually" is not "always": a slightly different number, a value from an earlier calculation, or a different machine can tip it below. The lesson showed the same danger with `(int) pow(10, 2)` giving 99. Rounding costs nothing and closes that door.

**A wrong turn.** `int a; cin >> a;` and then `(int) sqrt(a)`. The first sample passes, so it looks fine. But for `15241383936` the read overflows. C++ stores 2147483647 and prints 46340. Java's `nextInt` throws an error and the program crashes.

**Another wrong turn.** `cout << sqrt((double) a);`. The value is right, but it is a `double`. For 10^12 it prints `1e+06`. In Java, `println(Math.sqrt(a))` would print `99.0` for the first sample.

> **Note:** Before you pick a type, look at the biggest input, not the sample. Here the sample `9801` fits in `int`, but the limit 10^12 does not. `long long` in C++ and C, `long` in Java.

## Writing The Solution

Check these before you submit:

- Is `a` stored in `long long` / `long`?
- Do I pass a `double` to `sqrt`?
- Do I round to the nearest with `llround` or `Math.round`, not just cast?
- Do I print a whole number, not the `double`?
- Did I test `15241383936` and `1000000000000`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `9801`.

[[visual:square-plot-dry-run]]

| Step | a | root | side |
|---|---|---|---|
| read | 9801 | – | – |
| root | 9801 | 99.0 | – |
| round | 9801 | 99.0 | 99 |

Then `99` is printed. If `root` had come out as 98.99999999999999, the round step would still give 99, while a cut would give 98.

**What is the time complexity?** O(1). One square root, one rounding and one print. The brute force is O(√a), up to 10^6 steps.

**What is the space complexity?** O(1): one 64-bit whole number, one `double` and the side.

**Interesting observations.**

- The type problem and the decimal problem are separate. You can get one right and the other wrong, and both lose marks.
- Rounding works only because we know the true answer is a whole number. If `a` could be any number, rounding would be wrong: √13 is about 3.6, its whole part is 3, but rounding gives 4.
- For much bigger squares, beyond about 9·10^15, `(double) a` itself is no longer exact. Then even rounding is not enough, and you would check `side × side` with whole numbers.

**Common mistakes.**

- Reading `a` into `int`.
- Cutting with `(long long) sqrt(a)` instead of rounding.
- Printing the `double`, which gives `1e+06` or `99.0`.
- Using `pow(a, 0.5)`, which brings the same double worries.

> **Note:** When a math function returns a `double` but you know the answer is a whole number, round to the nearest. Never just cut.

**Related problems.** `percentage-two-decimals` is the opposite case: there the answer is a decimal, and we keep the `double` and print it with 2 decimals. `temperature-change-abs` uses another math function, `abs`, on whole numbers.

**Interview follow-up.** How would you check that the rounded `side` is really the root, without trusting floating point at all? Compute `side * side` in `long long` and compare it with `a`. If it is not equal, try `side - 1` and `side + 1`. This "fix up by one" step is how careful code finds a whole-number square root for any size.

**Store big inputs in 64 bits, and when a `double` should be a whole number, round it to the nearest instead of cutting it.**
