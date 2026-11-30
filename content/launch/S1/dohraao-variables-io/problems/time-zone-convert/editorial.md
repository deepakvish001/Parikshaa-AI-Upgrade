## Problem

**The IST time is `hh:mm` (0 ≤ hh ≤ 23, 0 ≤ mm ≤ 59). Add `d` minutes (−720 ≤ d ≤ 840), wrap round the day, and print the new time as `hh:mm` with 2 digits each.**

```text
Input:  2 15 -330
Output: 20:45
```

Clock problems become easy once the time is a single number: minutes after midnight. Then adding an offset is one `+`, wrapping round the day is `%`, and turning it back is `/ 60` and `% 60`. 2 small traps wait for us: `%` of a negative number, and the missing leading zero.

## Understand The Problem

**Input.** One line with 3 whole numbers: `hh`, `mm` and `d`. The starter has already read them into `int` variables.

- Can `d` be negative? **Yes.** The city is behind IST, and the new time can fall on the day before.
- Can the new time pass midnight going forward? **Yes.** `22 45 150` lands at `01:15` on the next day.
- Can `d` be 0? **Yes.** Then we print the IST time itself, with padding, like `09:05`.
- How big are the numbers? `hh × 60 + mm + d` is from −720 to 2279. All of it fits in `int`.

**Output.** One line like `20:45`. Hours and minutes always have 2 digits.

**Process.** Turn the time into minutes, add `d`, bring the result into 0 to 1439, and split it back into hours and minutes.

> **Note:** A day has 24 × 60 = 1440 minutes. Every clock time is one number from 0 (00:00) to 1439 (23:59). Working in that one number is much easier than carrying hours and minutes separately.

## Coming Up With The Solution

Let us convert some times by hand.

**Example 1:** `2 15 -330` → `20:45`

Why this example? It is the first sample, and it goes back past midnight. 2 × 60 + 15 = 135, and 135 − 330 = −195. That is 195 minutes before midnight, so 1440 − 195 = 1245 minutes into the day before. 1245 / 60 = 20 and 1245 % 60 = 45, so `20:45`.

**Example 2:** `22 45 150` → `01:15`

Why this example? It is the second sample, and it goes forward past midnight. 22 × 60 + 45 = 1365, and 1365 + 150 = 1515. 1515 % 1440 = 75, which is 1 hour and 15 minutes. The hour needs a leading zero: `01:15`.

**Example 3:** `0 30 -45` → `23:45`

Why this example? The total is −15, just below 0. In C, C++, Java and JavaScript, `-15 % 1440` is `-15`. So plain `%` would give a negative time. The safe formula gives (−15 + 1440) % 1440 = 1425, which is `23:45`.

**Example 4:** `9 5 0` → `09:05`

Why this example? No offset and no wrap. Both parts are a single digit, so both need a leading zero. It tests only the print.

**Observations.**

- After the wrap, `y` is from 0 to 1439. So `y / 60` is from 0 to 23 and `y % 60` is from 0 to 59, which are always valid clock parts.
- The first `% 1440` brings `x` into −1439 to 1439. Adding 1440 makes it 1 to 2879, never negative. The last `% 1440` brings it into 0 to 1439.
- The last `% 1440` matters. Without it, a positive `x` like 75 would become 75 + 1440 = 1515, which is past the end of the day.

> **Note:** Python's `%` always gives a result from 0 up to the divisor when the divisor is positive, so `-195 % 1440` is already 1245 in Python. C, C++, Java and JavaScript keep the sign of the left number. The formula `((x % 1440) + 1440) % 1440` is right in all 5 languages, so it is a good habit.

### Brute force

Let a date-and-time library do the clock work. In Python:

```text
start <- some date at hh:mm
later <- start + d minutes
PRINT later as "HH:MM"
```

The library knows that 23:59 plus 1 minute is 00:00 on the next day, and that 00:00 minus 1 minute is 23:59 on the day before. It is a good independent check. But it hides the idea, and in a contest you must know how to do it by hand.

### Optimal

```text
READ hh, mm, d
x  <- hh * 60 + mm + d
y  <- ((x % 1440) + 1440) % 1440
nh <- y / 60
nm <- y % 60
PRINT nh with 2 digits, ":", nm with 2 digits
```

**A wrong turn.** `y = x % 1440` alone. For `2 15 -330`, `x` is −195, and `-195 % 1440` is `-195` in C++. Then `y / 60` is −3 and `y % 60` is −15, and the program prints `-3:-15`. No clock shows that.

**Another wrong turn.** Printing with `%d:%d`. For `22 45 150` it prints `1:15`. A person can read it, but the judge compares text, and `1:15` is not `01:15`. For `5 5 0` it prints `5:5`, which is even harder to read.

## Writing The Solution

Check these before you submit:

- Is `x` worked out as `hh × 60 + mm + d`, in minutes?
- Is the wrap `((x % 1440) + 1440) % 1440`, with the last `% 1440`?
- Are the hours `y / 60` and the minutes `y % 60`?
- Are both printed with 2 digits? In C++, `setw(2)` must come before **each** part, because `setw` lasts for only one value.
- Does `2 15 -330` print `20:45`, and does `0 0 -1` print `23:59`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `2 15 -330`.

[[visual:time-zone-dry-run]]

| Step | x | x % 1440 | y | nh | nm |
|---|---|---|---|---|---|
| total | −195 | – | – | – | – |
| wrap | −195 | −195 | 1245 | – | – |
| split | −195 | −195 | 1245 | 20 | 45 |

Then `20:45` is printed. Check it: 20:45 plus 330 minutes, which is 5 hours and 30 minutes, is 2:15 on the next day.

**What is the time complexity?** O(1). A few additions, products and remainders. The space is O(1): 7 `int` boxes.

**Interesting observations.**

- The same idea works for any cycle: days of the week with 7, months with 12, seats in a circle with `n`. Turn the position into one number, add, and wrap with the safe `%`.
- In this problem `x` is never below −720, so `(x + 1440) % 1440` would also work. The full formula is still better, because it stays right if the limits change.
- `setfill('0')` in C++ stays on, but `setw(2)` resets after each value. That is why the reference writes `setw(2)` twice.

**Common mistakes.**

- `x % 1440` alone, which gives a negative time when the city is behind.
- `(x + 1440) % 1440` in a problem where `x` can be below −1440.
- No padding, which prints `1:15` or `5:5`.
- Wrapping the hours and minutes separately, like `(hh + d / 60) % 24`, which forgets the minutes that carry into the hour.

> **Note:** For any wrap-round problem, test 1 step past each end: here `23 59 1` must print `00:00` and `0 0 -1` must print `23:59`.

**Related problems.** `electricity-bill-rupees` uses the same zero padding for the paise. `distance-time-minutes` turns a time in minutes into hours and minutes with the same `/ 60` and `% 60` pair.

**Interview follow-up.** How would you also print whether the new time is on the day before, the same day, or the next day? Use whole-number division on `x` that rounds down: for `x` from −1440 to 2879, `(x + 1440) / 1440 − 1` is −1, 0 or 1. That gives the day shift with no `if`.

**Turn the clock into minutes, add, wrap with `((x % 1440) + 1440) % 1440`, and print both parts with 2 digits.**
