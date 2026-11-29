## Problem

**A student got `o` marks out of `t` (1 ≤ t ≤ 10^4, 0 ≤ o ≤ t). Print the percentage `o × 100 / t` with exactly 2 decimals.**

```text
Input:  541 600
Output: 90.17
```

This time we want the decimals, so whole-number division is not enough. We must make the division a `double` division, and the cast has to come **before** the division. Then we print with a fixed format of 2 decimals.

## Understand The Problem

**Input.** One line with 2 whole numbers, `o` and `t`. The starter has already read them into `int` variables.

- Can `o` be 0? **Yes.** The answer is then `0.00`.
- Can `o` equal `t`? **Yes**, full marks. The answer is then `100.00`.
- Can `t` be 0? **No.** `t` is at least 1, so we never divide by zero.
- How big is `o × 100`? At most 10^4 × 100 = 10^6. That fits easily in `int`, and a `double` holds it exactly.

**Output.** One number with exactly 2 digits after the point, like `90.17`, `72.00` or `0.01`.

**Process.** Scale the share `o / t` up to 100, keep the decimal part, and round it to 2 places when printing.

> **Note:** The printing step does the rounding for you. `fixed << setprecision(2)` in C++, `printf("%.2f%n", x)` in Java, `%.2f` in C, `f"{x:.2f}"` in Python and `x.toFixed(2)` in JavaScript all round to the nearest hundredth. You do not need to round by hand.

## Coming Up With The Solution

Let us work out some marks by hand.

**Example 1:** `541 600` → `90.17`

Why this example? It is the first sample. 541 × 100 = 54100, and 54100 / 600 = 90.1666… The third decimal is 6, so printing rounds the second decimal up: 90.17.

**Example 2:** `18 25` → `72.00`

Why this example? It is the second sample, and the answer is a whole number. We must still print 2 decimals. C++ with plain `cout` prints `72`, and Java with `println` prints `72.0`. Both are wrong here.

**Example 3:** `2 3` → `66.67`

Why this example? 200 / 3 = 66.666… Here rounding goes up, unlike the cut in a whole-number percentage. It checks that we really print a rounded decimal.

**Example 4:** `1 10000` → `0.01`

Why this example? It is the smallest answer that is not 0. Whole-number division would turn it into 0. And `(double)(o / t) * 100` also gives 0, because `1 / 10000` is cut before the cast.

**Observations.**

- The answer is a decimal, so this time a `double` is the right tool.
- The cast must touch a value **before** the division. `(double) o * 100 / t` makes `o` a double first, so the whole line is done in doubles.
- `(double) (o / t) * 100` casts too late. The int division has already thrown the decimals away.
- `double pct = o * 100 / t;` is also too late. The right side is worked out in int first, and only the result goes into the double.

> **Note:** A value whose exact third decimal is 5 with nothing after it, like 1 out of 32 = 3.125, is a **tie**. The stored double may be a tiny bit above or below it, and C++ and Java can then print different answers. This problem's tests never contain such a tie: the input validator rejects them on purpose, using whole numbers.

### Brute force

Avoid decimals completely. Work in hundredths of a percent, which are whole numbers. The exact value in hundredths is `o × 10000 / t`. To round it to the nearest, add half of `t` before dividing:

```text
h ← (o × 10000 × 2 + t) / (2 × t)      (whole-number division)
PRINT h / 100, then ".", then h % 100 with 2 digits
```

For `541 600`: (10820000 + 600) / 1200 = 9017, so we print `90.17`. This is exact, but writing a number with 2 digits needs care, so it is a checker, not the main way.

### Optimal

```text
READ o, t
scaled ← (double) o × 100
pct    ← scaled / t
PRINT pct with 2 decimals
```

Each language has its own fixed format, listed in the first Note. In Python and JavaScript, `/` already keeps the decimals, so no cast is needed there.

**A wrong turn.** `(double) (o / t) * 100`. It looks like "cast, then multiply", but the brackets force `o / t` to run first, in int. For `541 600` that is 0, then 0.0, then 0.00. Every student who did not get full marks gets `0.00`.

**Another wrong turn.** `double pct = o * 100 / t;`. Putting the answer in a `double` box does not change how the right side is worked out. It is done in int: 54100 / 600 = 90, and then 90 becomes 90.0. It prints `90.00` instead of `90.17`.

**A third wrong turn.** `cout << pct;` with no fixed format. C++ prints 6 significant digits by default, so `90.1667` and `72`. The value is right, but the text is not.

## Writing The Solution

Check these before you submit:

- Is the cast **before** the division, on `o`?
- Do I print with a fixed format of exactly 2 decimals?
- Does `18 25` print `72.00`, not `72` or `72.0`?
- Does `1 10000` print `0.01`, not `0.00`?
- In C++, did I add `#include <iomanip>`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `541 600`.

[[visual:percent-decimal-dry-run]]

| Step | o | t | scaled | pct |
|---|---|---|---|---|
| read | 541 | 600 | – | – |
| scale | 541 | 600 | 54100.0 | – |
| divide | 541 | 600 | 54100.0 | 90.1666… |

Then `90.17` is printed: the print rounds 90.1666… to 2 decimals. Compare with the late cast: `541 / 600` is 0 in int, so the table would show 0 from the first step on.

**What is the time complexity?** O(1). One multiplication, one division and one print. The brute force is also O(1).

**What is the space complexity?** O(1): 2 `int` and 2 `double` boxes.

**Interesting observations.**

- In the problem `percentage-of-marks`, the rule was "cut", and whole numbers were right. Here the rule is "2 decimals, rounded", and a double is right. Read the output rule first, then pick the type.
- Python's `/` and JavaScript's `/` always give decimals, so the cast trap is only in C, C++ and Java. But the fixed format matters in every language.
- A double is exact for whole numbers up to about 9·10^15, so `(double) o * 100` loses nothing here.

**Common mistakes.**

- `(double) (o / t) * 100`, which prints `0.00`.
- `double pct = o * 100 / t;`, which prints `90.00`.
- No fixed format, which prints `90.1667` or `72`.
- Rounding by hand with `round(pct * 100) / 100` and then printing without 2 decimals, which prints `72.0`.

> **Note:** When an answer has decimals, test a case where the answer is a whole number, like `18 25`. It is the easiest way to catch a missing fixed format.

**Related problems.** `round-to-nearest-hundred` rounds with whole numbers only. `average-marks-two-decimals` uses the same cast and the same 2-decimal print for an average.

**Interview follow-up.** How would you print the percentage with 2 decimals in a language that has no fixed format at all? Use the brute force: work in hundredths with whole numbers, round with `+ t` over `2 × t`, then print the part before the point, a dot, and the last 2 digits with a leading 0 when needed. That also removes every floating point worry, including ties.

**Cast before you divide, print with a fixed format, and test a whole-number answer: then the decimals come out right in every language.**
