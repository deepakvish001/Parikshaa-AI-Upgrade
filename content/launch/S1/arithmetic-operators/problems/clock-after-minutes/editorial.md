## Problem

**A 24-hour wall clock shows hour `h` and minute `m`. Print what it will show `k` minutes later. `k` can be as large as 10^6, so the clock may go round many times.**

```text
Input:  22 45 100
Output: 0 25
```

Adding minutes looks easy. The hard part is that a clock is not a normal number. It goes round. After 59 minutes comes a new hour, and after hour 23 comes hour 0.

## Understand The Problem

**Input.** One line with 3 whole numbers: `h` (0 to 23), `m` (0 to 59) and `k` (0 to 10^6). The starter has already read them into `int` variables.

- Can `k` be 0? **Yes.** Then the clock does not move.
- Can `k` be bigger than a day? **Yes.** A day has 24 × 60 = 1440 minutes, and 10^6 minutes is almost 2 years. The clock shows only the time of day, so all those full days must vanish from the answer.
- Will any number overflow an `int`? The largest total is 23 × 60 + 59 + 10^6 = 1001439. That is far below 2147483647, so `int` is safe.

**Output.** 2 numbers on one line: the new hour, a space, the new minute. No leading zeros: print `0 25`, not `00:25`.

**Process.** We have to "carry" twice, like in column addition. Minutes carry into hours at 60. Hours wrap back to 0 at 24.

> **Note:** A clock time has 2 parts with 2 different limits. The simplest way to handle that is to turn the time into one number in the smallest unit (minutes), do the adding, and then split it back.

## Coming Up With The Solution

Let us try some times by hand. For each one we will count "minutes after midnight", because that turns the clock into a normal number line.

**Example 1:** `22 45 100` → `0 25`

Why this example? It is the first sample. 22 × 60 + 45 = 1365 minutes after midnight. Add 100 and we get 1465. That is 24 full hours (24 × 60 = 1440) and 25 minutes. Hour 24 does not exist on the clock: it is hour 0 of the next day.

**Example 2:** `10 50 20` → `11 10`

Why this example? It is small, and it does not touch midnight. But 50 + 20 = 70 minutes, which is more than 59. The extra 60 minutes must become 1 more hour. A solution that adds minutes and hours separately can lose that hour.

**Example 3:** `12 0 1440` → `12 0`

Why this example? 1440 minutes is exactly 1 day. After a full day the clock shows the same time. This is a nice check that `% 24` is really there.

**Example 4:** `9 30 1000000` → `20 10`

Why this example? It is the second sample and the largest kind of wait. 540 + 30 + 1000000 = 1000570 minutes. 1000570 / 60 = 16676 hours, with 10 minutes left. 16676 % 24 = 20. Nobody could do this by moving the clock with a finger.

**Observations.**

- `total / 60` counts full hours since midnight. `total % 60` is what is left: the minute.
- The full hours can be any size. `% 24` throws away whole days and keeps only the hour of the day.
- The rule from the lesson still holds: total = 60 × (total / 60) + (total % 60). Use it to check your hand work.

### Brute force

The most literal way is to copy the clock. Move it forward 1 minute, `k` times:

```text
REPEAT k times:
    m ← m + 1
    IF m = 60: m ← 0, h ← h + 1
    IF h = 24: h ← 0
PRINT h, m
```

This is correct, and it is a good checker for small `k`. But it needs a loop and an `if`, which you have not met yet, and it does up to 10^6 steps. Arithmetic can jump to the answer in 1 step.

### Optimal

Change the clock into one number, add, then split back:

```text
READ h, m, k
total ← h × 60 + m + k
new hour ← (total / 60) % 24
new minute ← total % 60
PRINT new hour, new minute
```

In code, `total / 60 % 24` needs no brackets. `/` and `%` are on the same level, so they run left to right: first `/ 60`, then `% 24`.

**A wrong turn.** "I will add the minutes to `m` and the hours to `h` separately": hour = `(h + k / 60) % 24` and minute = `(m + k) % 60`. For `10 50 20` this prints `10 10`. The minute part is right, but the 70 minutes made a new hour, and that hour never reached `h`. Working in one unit avoids this bug.

**Another wrong turn.** Forgetting `% 24`. For `22 45 100` the program prints `24 25`. That looks almost right, but no clock shows hour 24. The judge says Wrong Answer.

> **Note:** Order matters even inside one level. `total / 60 % 24` means `(total / 60) % 24`. If you write `total % 24 / 60`, the `%` runs first on the minutes, the result is at most 23, and `/ 60` makes it 0.

## Writing The Solution

The work is 3 short lines. Check these before you submit:

- Did I turn the time into minutes with `h * 60 + m`, and then add `k`?
- Is the hour `total / 60 % 24`, with `/` first and `% 24` after it?
- Is the minute `total % 60`?
- In JavaScript, did I use `Math.floor(total / 60)`? JS `/` keeps the fraction.
- Do I print 2 plain numbers with one space, and nothing else?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `22 45 100`.

[[visual:cold-storage-clock-dry-run]]

| Step | h | m | k | total | nh | nm | printed |
|---|---|---|---|---|---|---|---|
| read | 22 | 45 | 100 | – | – | – | – |
| total | 22 | 45 | 100 | 1465 | – | – | – |
| hour | 22 | 45 | 100 | 1465 | 0 | – | – |
| minute | 22 | 45 | 100 | 1465 | 0 | 25 | – |
| print | 22 | 45 | 100 | 1465 | 0 | 25 | `0 25` |

Now try `23 59 1` on paper. total = 1380 + 59 + 1 = 1440. 1440 / 60 = 24, and 24 % 24 = 0. 1440 % 60 = 0. The clock shows `0 0`: midnight, as it should.

**What is the time complexity?** O(1). A few multiplications, divisions and remainders, whatever `k` is. The brute force is O(k).

**What is the space complexity?** O(1): a handful of `int` boxes.

**Interesting observations.**

- The same trick works for any "wheel": seconds in a minute, days in a week, months in a year. Turn everything into the smallest unit, add, then split with `/` and `%`.
- The answer depends only on `total % 1440`. You could take `total % 1440` first and get the same result.
- If the clock were a 12-hour clock, only the number 24 would change.

**Common mistakes.**

- No `% 24`, so the hour goes past 23.
- Adding minutes and hours separately and losing the carry.
- Writing `total % 24 / 60` instead of `total / 60 % 24`.
- Printing `00 05` or `0:5` instead of `0 5`.

> **Note:** Always try the 2 "corner" times by hand: `23 59 1` (midnight) and a wait of exactly 1440 (a full day). If both work, your wrap is right.

**Related problems.** `seconds-to-hms` splits seconds into hours, minutes and seconds with the same `/` and `%` steps. `day-of-week-after` wraps days with `% 7` instead of hours with `% 24`.

**Interview follow-up.** What if `k` could be negative, meaning "how did the clock look `k` minutes ago"? Then `total` can become negative, and in C++ and Java `%` gives a negative remainder. You would fix it with `((total % 1440) + 1440) % 1440` before splitting, or with `Math.floorMod` in Java.

**Turn the clock into minutes, add, then split back: `/ 60 % 24` for the hour and `% 60` for the minute.**
