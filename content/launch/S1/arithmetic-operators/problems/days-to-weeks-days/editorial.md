## Problem

**Nani's pickle jar has been in the sun for `d` days, from 0 to 10^6. Print it as full weeks and days left: `w d`, where the days left are less than 7.**

```text
Input:  45
Output: 6 3
```

This is the smallest possible "split into units" problem. It has only one `/` and one `%`. Because it is so small, it is the best place to see exactly what each operator does.

## Understand The Problem

**Input.** One whole number `d`. The starter has already read it.

- How big can `d` be? Up to 10^6. That fits in `int` with lots of room, and so do the weeks.
- Can `d` be 0? **Yes.** The jar just went up on the roof. The answer is `0 0`.
- Can `d` be less than 7? **Yes.** Then there are 0 full weeks, and all the days are "left".

**Output.** One line: the weeks, one space, the days left. Weeks come first.

**Process.** Group the days into piles of 7. Count the full piles. Count the loose days that do not make a pile.

Picture Nani's wall calendar. Each row is 1 week. She ticks the days one by one. When a row is full, she moves to the next row. At the end, the number of full rows is the weeks, and the ticks in the last, unfinished row are the days left.

> **Note:** Integer division answers "how many full groups?". The remainder answers "how many are loose?". In this problem those are exactly the 2 numbers asked for, so the whole answer is `d / 7` and `d % 7`.

## Coming Up With The Solution

Let us work through some values by hand.

**Example 1:** `45` → `6 3`

Why this example? It is the first sample. 45 / 7 = 6, because 6 × 7 = 42 fits and 7 × 7 = 49 does not. 45 % 7 = 45 − 42 = 3. So `6 3`.

**Example 2:** `14` → `2 0`

Why this example? It is the second sample. 14 is exactly 2 weeks, so the remainder is 0. It shows that you must still print the 0.

**Example 3:** `6` → `0 6`

Why this example? It is the largest value with no full week. The weeks are 0 and the days left are 6, the biggest a remainder of 7 can ever be.

**Example 4:** `365` → `52 1`

Why this example? A full year. 52 × 7 = 364, so 1 day is left. That is why a date falls 1 weekday later each year (2 in a leap year).

**Observations.**

- `d % 7` is always 0 to 6. It can never be 7, because 7 loose days would make 1 more full week.
- `d / 7` grows by 1 every 7 days. `d % 7` counts 0, 1, 2, 3, 4, 5, 6 and then starts again at 0.
- The 2 numbers rebuild `d`: `w * 7 + left` is always `d`. This is the best check you have.
- If `d` is a multiple of 7, then `left` is 0.

### Brute force

Do what Nani does with her calendar:

```text
w ← 0, left ← 0
REPEAT d times:
    left ← left + 1
    IF left = 7: w ← w + 1, left ← 0
PRINT w, left
```

It is clearly right: it is the calendar, step by step. But it needs a loop and an `if`, which come later in S1. And for 10^6 days it takes 10^6 steps. It is a good checker for small inputs, not the answer we want.

### Optimal

```text
READ d
w    ← d / 7
left ← d % 7
PRINT w, " ", left
```

There is nothing else to it. `/` does all the "full row" counting in one step, and `%` gives the ticks in the last row.

**A wrong turn (Python).** `w = d / 7`. In Python 3, `/` always gives a decimal number: `45 / 7` is `6.428571428571429`. The judge wants `6`. Python's whole-number division is `//`. Even `14 / 7` gives `2.0`, which is not `2` for an exact checker.

**Another wrong turn.** Some people find the days left by taking away the weeks: `left = d - w`. But `w` counts weeks, and each week is 7 days. The right form is `left = d - w * 7`, which is exactly what `d % 7` means. With `d - w`, the sample `45` prints `6 39`, and 39 is clearly not less than 7.

**A small slip.** Printing `left` before `w`. The statement says weeks first. For `45` that prints `3 6`. Read the output order twice before you write the print line.

> **Note:** In C, C++ and Java, `/` between 2 `int` values already cuts the decimal part, so `45 / 7` is `6` there. The same line in Python or JavaScript keeps the fraction. When you switch languages, check what `/` does.

## Writing The Solution

Check these before you submit:

- Weeks with whole-number division: `/` in C, C++, Java; `//` in Python; `Math.floor(d / 7)` in JavaScript.
- Days left with `% 7`, so the value is 0 to 6.
- Weeks first, then days left, with one space.
- No words in the output.
- Tested `0`, `6` and `7`, the values around the first week.

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `45`.

[[visual:pickle-weeks-dry-run]]

| Step | d | w | left | printed |
|---|---|---|---|---|
| read | 45 | – | – | – |
| weeks | 45 | 6 | – | – |
| days | 45 | 6 | 3 | – |
| print | 45 | 6 | 3 | `6 3` |

Check the table: 6 × 7 + 3 = 45. Good.

Now try the largest value on paper: `1000000`. 7 × 142857 = 999999, so `w` is 142857 and 1 day is left. The answer is `142857 1`.

**What is the time complexity?** O(1). One division, one remainder, one print, for any `d`. The brute force was O(d).

**What is the space complexity?** O(1): 3 `int` boxes.

**Interesting observations.**

- `d % 7` tells you the weekday pattern. If the jar went up on a Monday, then after `d` days it is Monday again exactly when `d % 7` is 0.
- The values around a multiple of 7 (like 6, 7, 8 or 13, 14, 15) are where bugs show. Good tests sit there.
- The same 2 lines work for any group size. Only the 7 changes: 12 for months in a year, 24 for hours in a day.

**Common mistakes.**

- Python `/` printing `6.428571428571429`.
- `left = d - w` instead of `d % 7`.
- Printing the 2 numbers in the wrong order.
- Printing `6 weeks 3 days`, with words.

> **Note:** A value that must stay below 7 almost always comes from `% 7`. When the statement gives you a "less than" rule, look for the `%` that makes it true.

**Related problems.** `notes-change-breakdown` chains this idea through 3 sizes of notes. `seconds-to-hms` does it with 2 sizes, 3600 and 60.

**Interview follow-up.** "If today is Wednesday, what day is it after `d` days?" Number the days Sunday = 0 to Saturday = 6. Wednesday is 3. The answer is `(3 + d) % 7`. Brackets matter: without them, `3 + d % 7` takes the remainder first and can give 9, which is not a weekday.

**Full groups with `/`, the loose ones with `%`: weeks and days are just `d / 7` and `d % 7`.**
