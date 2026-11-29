## Problem

**A stopwatch shows the net practice time as `s` seconds, from 0 to 10^6. Print it as full hours, full minutes and seconds: `h m s`, where the minutes and the seconds are each less than 60.**

```text
Input:  7384
Output: 2 3 4
```

This is the classic job for the 2 new operators of this chapter. `/` counts how many full groups fit. `%` tells you what is left over.

## Understand The Problem

**Input.** One whole number `s`. The starter has already read it.

- How big can `s` be? Up to 10^6 = 1000000. That is far below the `int` limit 2147483647, so `int` is enough everywhere.
- Can `s` be 0? **Yes.** Then the answer is `0 0 0`.
- Can `s` be less than 1 hour? **Yes.** Then the hours are 0, and you still print the 0.

**Output.** One line with 3 numbers and single spaces: hours, minutes, seconds. No words, no colons, no leading zeros.

**Process.** We must change one unit into 3 units. 1 hour = 60 minutes = 3600 seconds, and 1 minute = 60 seconds.

Think of the coach with a big heap of seconds. First he packs them into boxes of 3600. Each full box is 1 hour. The loose seconds that do not fill a box are packed into small boxes of 60. Each small box is 1 minute. What is still loose is the seconds.

> **Note:** "Minutes less than 60" is the key rule. If you could write 60 minutes, you should have written 1 more hour instead. So the minutes must come from what is left **after** the hours.

## Coming Up With The Solution

Let us do some inputs by hand.

**Example 1:** `7384` → `2 3 4`

Why this example? It is the first sample. 7384 / 3600 = 2 (2 hours use 7200 seconds). The rest is 7384 % 3600 = 184. Then 184 / 60 = 3 minutes, and 184 % 60 = 4 seconds. Check: 2 × 3600 + 3 × 60 + 4 = 7384.

**Example 2:** `3600` → `1 0 0`

Why this example? It is the second sample. The time is exactly 1 hour, and nothing is left. A program that counts the minutes from `s` itself prints `1 60 0` here, which breaks the "less than 60" rule.

**Example 3:** `3599` → `0 59 59`

Why this example? It is 1 second under 1 hour. The hours are 0, and both other parts are at their biggest value, 59. It shows the hour is printed even when it is 0.

**Example 4:** `0` → `0 0 0`

Why this example? It is the smallest input. Division and remainder of 0 are both 0, so no special case is needed.

**Observations.**

- `s / 3600` is the hours, because each hour is a full box of 3600.
- `s % 3600` is the seconds that did not fill an hour. It is always 0 to 3599.
- Inside those, `/ 60` gives the minutes (0 to 59).
- The seconds are `s % 60`. Why can we use `s` here and not the rest? Because 3600 is itself a multiple of 60. Taking away full hours never changes the last "60-group". So `s % 60` and `s % 3600 % 60` are the same number.

### Brute force

Do it the slow, literal way, like counting coins by hand:

```text
h ← 0
WHILE s ≥ 3600: s ← s − 3600, h ← h + 1
m ← 0
WHILE s ≥ 60: s ← s − 60, m ← m + 1
PRINT h, m, s
```

This is clearly right, because it follows the meaning of an hour and a minute. It needs loops, which you will meet later, and it does many steps. We keep it only as a checker for our fast answer.

### Optimal

`/` is exactly "how many times can I take away 3600". `%` is exactly "what is left after that". So the 2 loops turn into 3 lines:

```text
READ s
h   ← s / 3600
m   ← (s % 3600) / 60
sec ← s % 60
PRINT h, " ", m, " ", sec
```

**Precedence check.** `s % 3600 / 60` has no brackets. `%` and `/` are on the same level, so they run left to right: first `s % 3600`, then `/ 60`. That is just what we want. You may still add brackets to make it easy to read.

**A wrong turn.** "Minutes are seconds divided by 60, so `m = s / 60`." That gives the **total** minutes, including the 60 minutes already inside each hour. For `3600` it prints `1 60 0`. For `7384` it prints `2 123 4`. The hours are counted twice: once as hours and again inside the minutes.

**Another wrong turn.** "Seconds left are what is left after the hours, so `sec = s % 3600`." But the full minutes are still inside that number. For `7384` it prints `2 3 184`. The seconds must be less than 60.

> **Note:** In Python, `/` gives a decimal answer: `7384 / 3600` is `2.05...`. Use `//` for whole-number division. In JavaScript, use `Math.floor(s / 3600)`. In C, C++ and Java, `/` between 2 `int` values already cuts the decimal part.

## Writing The Solution

Check these before you submit:

- Do the hours use `/ 3600` (or `// 3600` in Python)?
- Do the minutes use what is left after the hours, `s % 3600`, before `/ 60`?
- Are the seconds `s % 60`, a number from 0 to 59?
- Is the order hours, minutes, seconds, with one space between?
- Did I print plain numbers, `5` and not `05`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `7384`.

[[visual:stopwatch-split-dry-run]]

| Step | s | h | m | sec | printed |
|---|---|---|---|---|---|
| read | 7384 | – | – | – | – |
| hours | 7384 | 2 | – | – | – |
| minutes | 7384 | 2 | 3 | – | – |
| seconds | 7384 | 2 | 3 | 4 | – |
| print | 7384 | 2 | 3 | 4 | `2 3 4` |

Notice that `s` never changes. We only read it 3 times and keep 3 new answers. That is different from the brute force, which wears `s` down.

Now try the biggest input on paper: `1000000`. 1000000 / 3600 = 277, and 277 × 3600 = 997200. The rest is 2800. 2800 / 60 = 46, and 1000000 % 60 = 40. So the answer is `277 46 40`. Check: 997200 + 2760 + 40 = 1000000.

**What is the time complexity?** O(1). 3 divisions or remainders and one print, for any `s`.

**What is the space complexity?** O(1): 4 small boxes, `s`, `h`, `m` and `sec`.

**Interesting observations.**

- The check `h * 3600 + m * 60 + sec == s` is a great habit. It catches almost every slip in this kind of problem.
- The same pattern works for any "big unit, small unit" pair: rupees and paise, kilometres and metres, weeks and days.
- `%` gives a number smaller than the divisor. That is why `s % 60` can never be 60 or more.

**Common mistakes.**

- `m = s / 60` (total minutes, not the minutes left).
- `sec = s % 3600` (forgets to take out the minutes).
- Using `/` in Python and printing `2.05...`.
- Printing `2:3:4` or `2h 3m 4s` instead of `2 3 4`.

> **Note:** When a problem says "less than 60", read it as a hint. A value that must stay below some number `k` almost always comes from `% k`.

**Related problems.** `minutes-to-hours` does the same split with only 2 units. `days-to-weeks-days` packs days into weeks of 7.

**Interview follow-up.** What if the input also had full days, with 1 day = 86400 seconds? Then add one more box on top: `d = s / 86400`, and the hours become `s % 86400 / 3600`. Each unit is "what is left after the bigger unit, divided by my size".

**Big unit first with `/`, then work on what `%` leaves: that is how one number turns into hours, minutes and seconds.**
