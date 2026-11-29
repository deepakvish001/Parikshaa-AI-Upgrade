## Problem

**A truck fleet drove `d` km in total (1 ≤ d ≤ 10^6) at an average speed of `s` km/h (1 ≤ s ≤ 1000). Print the driving time in whole minutes, rounded to the nearest minute, where an exact half rounds up.**

```text
Input:  100 70
Output: 86
```

The exact time is `d × 60 / s` minutes. Our job is to round it with whole numbers only. The trick is to add half of the divisor before the cut. Then the cut lands on the nearest whole number, not always on the lower one.

## Understand The Problem

**Input.** One line with 2 whole numbers, `d` and `s`. The starter has already read them.

- Can `d` be 0? **No.** `d` is at least 1.
- Can `s` be 0? **No.** `s` is at least 1, so we never divide by zero.
- How big can `d × 60 × 2 + s` get? At most 10^6 × 120 + 1000 = 120001000. That fits even in `int`. The starter still uses `long long` / `long`, the safe habit from the overflow chapter.

**Output.** One whole number: the minutes. Not hours, not a decimal.

**Process.** Turn hours into minutes, divide by the speed, and round to the nearest whole minute.

> **Note:** Time = distance / speed gives **hours**. One hour has 60 minutes, so the minutes are `d / s × 60`. In whole-number maths, the order of these steps matters a lot. Multiply first, divide last.

## Coming Up With The Solution

Let us work some trips by hand.

**Example 1:** `125 50` → `150`

Why this example? It is the first sample, and the answer is exact: 125 × 60 = 7500, and 7500 / 50 = 150. Nothing needs rounding. But `125 / 50 × 60` in whole numbers is 2 × 60 = 120. Dividing first loses half an hour.

**Example 2:** `100 70` → `86`

Why this example? It is the second sample. 100 × 60 = 6000, and 6000 / 70 = 85.71… The nearest minute is 86, but a plain cut gives 85. This is where rounding matters.

**Example 3:** `1 120` → `1`

Why this example? 60 / 120 = 0.5 minutes, an exact half. The rule says a half rounds up, so the answer is 1. A plain cut gives 0, and Python's `round(0.5)` also gives 0.

**Example 4:** `7 8` → `53`

Why this example? 420 / 8 = 52.5, another half. It must print 53. Python's `round(52.5)` gives 52, because Python sends a half to the even number.

**Observations.**

- A cut (whole-number division) always goes **down**. To round to the nearest, we push the value up by one half first.
- The value is `60d / s`. Half of one minute in this fraction is `s / 2` on top. To keep everything whole, double the top and the bottom: `(120d + s) / (2s)`.
- If the decimal part is below one half, adding a half does not reach the next whole number, so the cut still goes down. If it is one half or more, it crosses, and the cut lands one higher. That is exactly "round to nearest, half up".

> **Note:** The rule "add half the divisor, then cut" works for any rounding to the nearest. To round `a / b`, write `(2a + b) / (2b)`. When `b` is even, `(a + b / 2) / b` is the same thing, but the doubled form works for every `b`.

### Brute force

Use an exact fraction, like on paper. Python has `Fraction`, which keeps `60d / s` with no decimals lost:

```text
exact ← fraction 60 × d / s
whole ← the whole part of exact
IF exact − whole ≥ 1/2 THEN whole ← whole + 1
PRINT whole
```

This is very literal and easy to trust. It uses `if`, which is in the next module, so we keep it only as a checker.

### Optimal

```text
READ d, s
num  ← d × 60 × 2 + s
mins ← num / (2 × s)        (whole-number division)
PRINT mins
```

For `100 70`: num = 12000 + 70 = 12070, and 12070 / 140 = 86.2…, cut to 86. For `125 50`: num = 15000 + 50 = 15050, and 15050 / 100 = 150.5, cut to 150. The added half did not push an exact answer too far.

**A wrong turn.** `d * 60 / s`. It is the right value, but the cut always goes down: `100 70` prints 85.

**Another wrong turn.** `d / s * 60`. The division runs first, in whole numbers, so every part of an hour is thrown away. `125 50` prints 120, and `1 120` prints 0.

**A third wrong turn.** `round(d * 60 / s)` in Python. It works on most inputs, but on an exact half it picks the even number. `7 8` prints 52, not 53.

## Writing The Solution

Check these before you submit:

- Do I multiply by 60 **before** I divide by `s`?
- Did I add `s` to `d × 120` before dividing by `2 × s`?
- Does `100 70` print 86, not 85?
- Does `1 120` print 1, not 0?
- Is the output a whole number with no decimal point?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `125 50`.

[[visual:travel-minutes-dry-run]]

| Step | d | s | num | mins |
|---|---|---|---|---|
| read | 125 | 50 | – | – |
| scale | 125 | 50 | 15050 | – |
| divide | 125 | 50 | 15050 | 150 |

Then 150 is printed. Try the same table for `100 70`: num = 12070, and 12070 / 140 cuts to 86.

**What is the time complexity?** O(1). Two multiplications, one addition, one division and one print. The brute force is also O(1), but `Fraction` does more work inside.

**What is the space complexity?** O(1): just 4 number boxes.

**Interesting observations.**

- The same trick rounds a percentage to the nearest whole, a price to the nearest rupee, or seconds to the nearest minute. Only the numbers change.
- Doubling the top and the bottom is what lets an odd divisor work. With `s = 7`, half of it is 3.5, which is not a whole number, but `2 × 7 = 14` is.
- Different languages round halves differently: C `printf("%.0f")` and Python `round` go to even, JavaScript `Math.round` goes up. Whole-number maths gives the same answer everywhere.

**Common mistakes.**

- Dividing before multiplying, which loses the part of an hour.
- Forgetting the rounding, which always cuts down.
- Adding `s / 2` instead of using the doubled form, which is off when `s` is odd: for `1 7` it adds 3 instead of 3.5.
- Using a language's own rounding on a double, which may send a half down.

> **Note:** When a statement says "round to the nearest", look for a half in the tests, like `1 120`. It is the one case where every rounding rule disagrees, so it is the best test of your formula.

**Related problems.** `time-zone-convert` also moves between hours and minutes, with a wrap around the day. `five-digit-reverse-padded` is another revision of `/` and `%` on whole numbers.

**Interview follow-up.** How would you round to the nearest minute where a half goes **down** instead? Add a little less than half: `(120d + s − 1) / (2s)`. The `− 1` stops an exact half from crossing, and every other value rounds the same as before.

**Multiply first, add half the divisor, then cut: whole-number maths rounds to the nearest minute the same way in every language.**
