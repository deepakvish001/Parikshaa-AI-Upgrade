## Problem

**Tanvi has studied `t` minutes in total (0 ≤ t ≤ 10^6). Print the full hours in `t`, a space, and the minutes left over. An hour has 60 minutes.**

```text
Input:  135
Output: 2 15
```

This is the first problem where `/` and `%` work as a team. One gives the full groups. The other gives what is left after those groups.

## Understand The Problem

Start with the bounds and the meaning of each number.

**Input.** One whole number `t`, already read for you. It can be 0, and it can be as big as 1000000.

- Does it fit in an `int`? **Yes.** 1000000 is far below 2147483647.
- Can `t` be smaller than 60? **Yes.** Then there are 0 full hours.
- Can `t` be exactly a number of hours, like 120? **Yes.** Then 0 minutes are left.

**Output.** 2 numbers on one line with one space: hours, then minutes. The minutes must always be between 0 and 59. If your program ever prints 60 or more minutes, it is wrong.

**Process.** Think of the minutes as sweets packed in boxes of 60. Full boxes are the hours. Loose sweets are the minutes left.

> **Note:** The size of the box is the unit. Here it is 60, because an hour has 60 minutes. Our number system counts in tens, so it is easy to use 100 by mistake. Always ask, "how many small units make one big unit?"

Every answer can also be checked backwards. If you print `h m`, then `h * 60 + m` must give back `t`, and `m` must be less than 60. Both rules together fix one answer.

## Coming Up With The Solution

Let us work out a few cases on paper.

**Example 1:** `135` → `2 15`

Why this example? It is the first sample. 2 full hours use 120 minutes, and 15 are left. It is the normal case, with both parts above 0.

**Example 2:** `45` → `0 45`

Why this example? It is the second sample. There is not even one full hour. Integer division cuts 45 / 60 = 0.75 down to 0, which is what we want.

**Example 3:** `120` → `2 0`

Why this example? It is an exact number of hours. The remainder is 0, and we must still print the `0`. Printing just `2` is a Wrong Answer.

**Example 4:** `100` → `1 40`

Why this example? It catches the "hour of 100" trap. 100 minutes is not 1 hour. It is 1 hour (60 minutes) plus 40 more.

**Observations.**

- The hours are the quotient of `t` by 60, and the minutes are the remainder.
- The quotient comes from `/` on whole numbers. It cuts, it does not round. 119 / 60 is 1, not 2.
- The remainder comes from `%`. It is always smaller than the number on its right.

### Brute force

The most literal way is what a child does with a pile of minutes: take away one hour at a time and count.

```text
h ← 0
WHILE t ≥ 60:
    t ← t − 60
    h ← h + 1
PRINT h, t
```

When the loop stops, fewer than 60 minutes are left, and that is the answer for minutes. It is correct. But for `t = 1000000` it runs 16666 rounds, and it needs a loop, which you have not met yet. The operators do the same work in one step.

### Optimal

Division answers "how many full groups?" Remainder answers "what is left?"

```text
READ t
h ← t / 60     (whole-number division)
m ← t % 60     (remainder)
PRINT h, " ", m
```

**A wrong turn.** "`%` gives the hours, `/` gives the minutes." With the 2 operators swapped, `135` prints `15 2`. The judge says Wrong Answer. A quick test: the minutes can never be 60 or more. If your hours look like the small number, the operators are swapped.

**Another wrong turn.** `m = t - h`. This takes away the number of hours, 2, not the minutes inside them, 120. For `135` it prints `2 133`. The fix is `m = t - h * 60`, which gives the same value as `t % 60`.

**A third wrong turn.** `h = t / 100` and `m = t % 100`. This works for 45 and fails for 135 (`1 35`). An hour is 60 minutes. Only the tests with `t` at 60 or more catch it, which is why the samples include 135.

> **Note:** In Python, `/` always gives a decimal: `135 / 60` is `2.25`. Use `//` for whole-number division. In JavaScript, `/` also gives a decimal, so write `Math.trunc(t / 60)`.

## Writing The Solution

The work is 2 lines. Check these before you submit:

- Is the hour line `t / 60` (C, C++, Java) or `t // 60` (Python)?
- Is the minute line `t % 60`?
- Do I print hours first, then minutes?
- Is there exactly one space between them, and no words like `hours`?
- Did I test `0`, `59`, `60` and `1439`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `135`.

[[visual:study-minutes-dry-run]]

| Step | t | h | m | printed |
|---|---|---|---|---|
| read | 135 | – | – | – |
| hours | 135 | 2 | – | – |
| minutes | 135 | 2 | 15 | – |
| print | 135 | 2 | 15 | `2 15` |

Check the answer backwards: 2 × 60 + 15 = 135. It matches `t`, and 15 is less than 60. Now try `1439` on paper. You should get 23 and 59, the last minute of a day.

**What is the time complexity?** O(1). One division, one remainder and one print, whatever the size of `t`. The brute force is O(t), because its loop runs about t / 60 times.

**What is the space complexity?** O(1): 3 boxes, `t`, `h` and `m`.

**Interesting observations.**

- `t == (t / 60) * 60 + t % 60` is true for every non-negative `t`. Division and remainder always fit together like this.
- The same 2 lines work for any unit change: seconds to minutes (60), days to weeks (7), paise to rupees (100).
- Changing only the number 60 changes the whole problem. That makes it the most important number in the code.

**Common mistakes.**

- Swapping `/` and `%`.
- Using 100 instead of 60.
- Writing `t - h` instead of `t - h * 60`.
- Using `/` in Python, which prints `2.25` and not `2`.
- Printing only one number when the minutes are 0.

> **Note:** Before you submit, check your output backwards. Multiply the big unit by its size, add the leftover, and you must get the input again.

**Related problems.** `last-digit-and-rest` uses the same pair with 10 instead of 60. `seconds-to-hms` uses it twice, to split seconds into hours, minutes and seconds.

**Interview follow-up.** How would you print the time as `2:05` with 2 digits for the minutes? You would print a `0` before any minutes value below 10. Another one: what if `t` could be negative, like a time before the start? In C++ and Java, `-135 / 60` is `-2` and `-135 % 60` is `-15`, so you would need to decide what the answer should look like first.

**Full hours come from `/`, the minutes left come from `%`, and the size of an hour is 60, not 100.**
