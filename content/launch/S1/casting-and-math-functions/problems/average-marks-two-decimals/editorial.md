## Problem

**A student wrote 3 tests and got the marks `a`, `b` and `c` (each from 0 to 100). Print the average of the 3 marks with exactly 2 decimals.**

```text
Input:  78 85 90
Output: 84.33
```

The maths is easy: add the 3 marks and divide by 3. The lesson of this problem is the **type** of that division. In C, C++ and Java, `int / int` cuts away the decimal part. One small change, `3` to `3.0`, decides if the slip shows 84.33 or a wrong 84.00.

## Understand The Problem

**Input.** One line with 3 whole numbers. The starter has already read them into `int` variables `a`, `b` and `c`.

- How big can the sum be? At most 100 + 100 + 100 = 300. That fits easily in `int`.
- Can a mark be 0? **Yes.** All 3 can be 0, and then the average is 0.00.
- Can the average be a whole number? **Yes**, for example `50 50 50` gives 50. We still print it as `50.00`.

**Output.** One number with exactly 2 digits after the point. Not `84.3`, not `84.333`, not `84`.

**Process.** The real average is `(a + b + c) / 3`, and it can have endless decimals, like 84.3333... We must print it rounded to 2 decimals: 84.33. When the 3rd decimal is 5 or more, the 2nd decimal goes up: 70.666... becomes 70.67.

> **Note:** Printing with 2 decimals can be risky when the exact answer has a 5 in the 3rd decimal and nothing after it, like 2.675. Languages may round such a "tie" in different ways. Here that never happens. The sum is a whole number, so the sum divided by 3 always ends in .000, .333... or .666... The 3rd decimal is 0, 3 or 6, never a lone 5. Our test checker also rejects any tie, just to be safe.

## Coming Up With The Solution

Let us work out some slips by hand.

**Example 1:** `78 85 90` → `84.33`

Why this example? It is the first sample. The sum is 253. 253 / 3 = 84.333..., and the 3rd decimal is 3, so it stays 84.33. With `int` division, 253 / 3 is 84, and the slip would say 84.00.

**Example 2:** `70 71 71` → `70.67`

Why this example? It is the second sample. The sum is 212, and 212 / 3 = 70.666... The 3rd decimal is 6, so the 2nd decimal goes up: 70.67. It shows that "2 decimals" means rounding, not cutting. We do not need to round by hand: the print format does it for us.

**Example 3:** `50 50 50` → `50.00`

Why this example? The average is a whole number. A program that prints the double without a format shows `50` in C++ or `50.0` in Python and Java. Neither is `50.00`.

**Example 4:** `0 0 1` → `0.33`

Why this example? The smallest sum that is not 0. `int` division gives 0, so the slip would say 0.00. It also checks that we print the `0` before the point.

**Observations.**

- The value must become a double **before** the division, not after.
- The sum is safe in `int`. Only the division needs a double.
- The print format does the rounding. Our job is to give it the right value.

### Brute force

Stay in whole numbers the whole way. The average in hundredths is `total * 100 / 3`. To round it to the nearest whole number, add half of 3 and then cut. Doubling everything removes the half: `(2 * total * 100 + 3) // 6`. Then split it into the part before the point and the 2 digits after it:

```text
total      ← a + b + c
hundredths ← (2 × total × 100 + 3) // 6
PRINT hundredths // 100, ".", hundredths % 100 with 2 digits
```

For 253: 50603 // 6 = 8433, so it prints 84.33. It is longer and easy to get wrong, but it never touches a double. That makes it a good checker for the real solution.

### Optimal

```text
READ a, b, c
total ← a + b + c          (int)
avg   ← total / 3.0        (double division)
PRINT avg with 2 decimals
```

**A wrong turn.** `double avg = (a + b + c) / 3;`. It looks safe, because `avg` is a double. But the right side is worked out first, and there both sides are `int`. So 253 / 3 becomes 84, and only then is 84 put into the double box as 84.0. The slip says 84.00. The type of the box does not change the type of the division.

**Another wrong turn.** `(double) ((a + b + c) / 3)`. The cast is there, but it is too late. The brackets make the `int` division run first, and the cut has already happened. Cast the sum before dividing, `(double) (a + b + c) / 3`, or simply divide by `3.0`.

**A third wrong turn.** In Python, `print((a + b + c) / 3)`. The value is right, but the print is not: it shows `84.33333333333333` or `50.0`. The judge compares text, so the format matters as much as the value.

> **Note:** One double in a division is enough. `total / 3.0` works because `3.0` is a double, so `total` is widened first. This is the implicit casting from the lesson.

## Writing The Solution

Check these before you submit:

- Is there a double **inside** the division, like `3.0`?
- Is the sum kept in `int`? It is at most 300.
- Do I print with a fixed format of 2 decimals?
- Did I test `70 71 71` (70.67) and `50 50 50` (50.00)?

How each language prints exactly 2 decimals:

- C++: `cout << fixed << setprecision(2) << avg;`, with `#include <iomanip>`.
- Java: `System.out.printf("%.2f%n", avg);`.
- C: `printf("%.2f\n", avg);`.
- Python: `print(f"{avg:.2f}")`.
- JavaScript: `console.log(avg.toFixed(2));`. In JavaScript `/` never cuts, so `total / 3` is already right.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `78 85 90`.

[[visual:average-slip-dry-run]]

| Step | a | b | c | total | avg |
|---|---|---|---|---|---|
| read | 78 | 85 | 90 | – | – |
| sum | 78 | 85 | 90 | 253 | – |
| average | 78 | 85 | 90 | 253 | 84.333... |

Then `84.33` is printed. With `/ 3` in place of `/ 3.0`, the last row would show 84.0, and the slip would say 84.00.

**What is the time complexity?** O(1). Two additions, one division and one print. The brute force is O(1) too, just with more steps.

**What is the space complexity?** O(1): 3 marks, 1 sum and 1 double.

**Interesting observations.**

- The same rule works for any count: the average of `n` values is `total / (double) n`. When you learn loops, you will add many values first and divide once at the end.
- Rounding happens only in the print. The double `avg` still holds 84.333..., so later maths with it stays exact enough.
- If the problem asked for a whole-number average cut down, `total / 3` in `int` would be the right answer. Always read what the output wants.

**Common mistakes.**

- `double avg = (a + b + c) / 3;`, which prints 84.00.
- `(double) ((a + b + c) / 3)`, the cast after the cut.
- Printing without a format, like `84.33333333333333` or `50.0`.
- Dividing each mark by 3 in `int` and adding: `78 / 3 + 85 / 3 + 90 / 3` = 26 + 28 + 30 = 84, which loses a part 3 times.

> **Note:** If your C++ and Java answers ever differ by 0.01 on a 2-decimal print, check if the exact answer has a lone 5 in the 3rd decimal. That is a rounding tie, and good problems avoid it.

**Related problems.** `bus-count-ceil` rounds **up** using only `int` maths, with no double at all. `percentage-two-decimals` uses the same "make it a double before dividing" idea for a percentage.

**Interview follow-up.** What if each mark could be up to 10^9? Then the sum of 3 marks can reach 3 × 10^9, which does not fit in `int`. You would keep the sum in `long long` / `long` and then divide by `3.0`. The double can hold such a sum exactly, because a double is exact for whole numbers up to about 9 × 10^15.

**Make it a double before you divide, then let the print format round to 2 decimals.**
