## Problem

**The meter went from `p` to `c` (0 ≤ p ≤ c ≤ 10^12), and a unit costs `q` paise (1 ≤ q ≤ 2000). Print the bill as rupees, a dot, and the paise with exactly 2 digits.**

```text
Input:  4520 4655 650
Output: 877.50
```

Money is a place where whole numbers shine. A bill is an exact number of paise, so we never need a decimal. We find the total paise, split it into rupees and paise with `/` and `%`, and print the paise with a leading zero when they are less than 10. The only other care is size: the total can reach 2·10^15.

## Understand The Problem

**Input.** One line with 3 whole numbers: `p`, `c` and `q`. The starter has already read them into 64-bit variables.

- Can `p` equal `c`? **Yes.** No units were used, and the bill is `0.00`.
- Can the paise part be 0 to 9? **Yes.** 5005 paise is 50 rupees and 5 paise, written `50.05`.
- How big is the total? At most 10^12 units × 2000 paise = 2·10^15. That needs `long long` (C, C++) or `long` (Java). A JavaScript `Number` is exact up to about 9·10^15, so it is safe.

**Output.** One line, like `877.50`. The part after the dot always has 2 digits.

**Process.** Units, then total paise, then rupees and paise, then the print with padding.

> **Note:** 100 paise make 1 rupee, so `t / 100` is the rupees and `t % 100` is the paise. This is the same `/` and `%` pair as for bags and loose grams, or overs and balls. Only the size of a group changes: 100 here.

## Coming Up With The Solution

Let us write some bills by hand.

**Example 1:** `4520 4655 650` → `877.50`

Why this example? It is the first sample. 4655 − 4520 = 135 units, and 135 × 650 = 87750 paise. 87750 / 100 = 877 and 87750 % 100 = 50, so `877.50`. The paise have 2 digits already, so the padding is not visible.

**Example 2:** `9870 9877 715` → `50.05`

Why this example? It is the second sample. 7 units × 715 = 5005 paise, so 50 rupees and 5 paise. Printing the 5 as it is gives `50.5`, which a reader takes as 50 rupees and 50 paise. The leading zero changes the money.

**Example 3:** `5 5 2000` → `0.00`

Why this example? No units at all. The rupees are 0 and the paise are 0, and both must still be printed: `0`, a dot, and `00`.

**Example 4:** `0 1000000000000 2000` → `20000000000000.00`

Why this example? The largest bill, 2·10^15 paise. An `int` total would break long before this. It checks the type, not the formula.

**Observations.**

- The rupees can have many digits, so they are printed as they are, with no width.
- The paise are 0 to 99, so they need a width of exactly 2, filled with `0`.
- Every step is a whole number, so the bill is exact. No rounding happens anywhere.

> **Note:** Each language has its own way to fill with zeros: `%02d` in C and Java (`%02lld` in C for a `long long`), `setw(2) << setfill('0')` in C++, `f"{x:02d}"` in Python, and `String(x).padStart(2, "0")` in JavaScript. The `0` means "fill with zeros", and the `2` is the width.

### Brute force

Treat the total as text. Write `t` as digits, add zeros on the left until there are at least 3 digits, and put a dot before the last 2.

```text
s <- digits of (c - p) * q
s <- s filled with "0" on the left to at least 3 digits
PRINT s without its last 2 digits, ".", the last 2 digits
```

For 5005 that is `50` and `05`, so `50.05`. For 7 it is `007`, so `0.07`. It is a careful way to check the main method, but it needs string tools that we do not need for the main way.

### Optimal

```text
READ p, c, q             (64-bit)
units <- c - p
t     <- units * q
PRINT t / 100, ".", t % 100 with 2 digits
```

One subtraction, one product, one division and one remainder.

**A wrong turn.** No padding: `t / 100 + "." + t % 100`. It is right for `877.50`, but for 5005 paise it prints `50.5`, and for 7 paise `0.7`. Both look like more money than the true bill.

**Another wrong turn.** An `int` for the total: `int t = (c - p) * q;`. The product is worked out in 64 bits, but then it is squeezed into 32 bits. For `0 3000000 1000` the true total is 3000000000 paise, but the `int` keeps only part of it and the bill comes out negative.

**What about a `double`?** `t / 100.0` printed with `%.2f` also gives the right text here, because the true value has only 2 decimals and a `double` is close enough to it. But the whole-number way is exact by design, and it works the same in every language.

## Writing The Solution

Check these before you submit:

- Is the total `t` 64-bit (`long long` or `long`)?
- Are the rupees `t / 100` and the paise `t % 100`?
- Are the paise printed with width 2, filled with `0`?
- Does `9870 9877 715` print `50.05`?
- Does `5 5 2000` print `0.00`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `4520 4655 650`.

[[visual:electricity-bill-dry-run]]

| Step | units | t | rupees | paise |
|---|---|---|---|---|
| units | 135 | – | – | – |
| paise | 135 | 87750 | – | – |
| split | 135 | 87750 | 877 | 50 |

Then `877.50` is printed. Check it: 877 × 100 + 50 = 87750, the same total.

**What is the time complexity?** O(1). A fixed number of whole-number steps. The brute force is O(D), where D is the number of digits, at most 16. The space is O(1).

**Interesting observations.**

- Banks and shops keep money in the smallest unit, paise, for exactly this reason: whole numbers never round.
- `setfill('0')` in C++ stays on for the rest of the stream. Here we print nothing after the paise, so it does no harm, but in a longer program it can surprise you.
- The padding rule is the same one you need for clock times like `04:05`, which is the next problem, `time-zone-convert`.

**Common mistakes.**

- No padding, which prints `50.5` for 5005 paise.
- An `int` total, which breaks above 2147483647 paise.
- In C, `%d` for a `long long`, or `%02d` instead of `%02lld`.
- Printing a `₹` sign or the word `Rs`, which the output does not ask for.

> **Note:** For any "2 parts with a dot or a colon" output, test a case where the second part is a single digit, like `50.05`. It is the easiest way to catch a missing pad.

**Related problems.** `cricket-run-rate` prints 2 decimals from a real division, and its brute force works in hundredths like this problem. `time-zone-convert` uses the same zero padding for hours and minutes.

**Interview follow-up.** What if the station also pays a fixed meter rent of `f` paise each month, and the bill must be rounded to the nearest rupee? Add `f` to `t`, then round with whole numbers: `(t + 50) / 100` rupees. That is the same "add half before dividing" idea as in the brute force of `cricket-run-rate`.

**Keep money in paise with a 64-bit type, split it with `/ 100` and `% 100`, and always print the paise with 2 digits.**
