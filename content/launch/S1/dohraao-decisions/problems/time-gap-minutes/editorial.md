## Problem

**A start time `h1:m1` and an end time `h2:m2` on a 24-hour clock. If the end time is earlier than the start time, or equal to it, the end is on the next day. Print the number of minutes from start to end.**

```text
Input:  22 30 6 15
Output: 465
```

Subtracting 2 times is easy when both are on the same day. The decision is the interesting part: when does the end belong to the next day? Night shifts make it real. A shift from 22:30 to 6:15 is 465 minutes, not "minus 975". And a shift that starts and ends at 9:00 is a full 24-hour duty, which is 1440 minutes, not 0.

## Understand The Problem

**Input.** One line with 4 whole numbers `h1 m1 h2 m2`. The starter has already read them.

- Can the end hour be smaller than the start hour? **Yes.** That is an overnight shift.
- Can the hours be equal while the minutes go back? **Yes.** 10:50 to 10:20 is overnight too: 1410 minutes.
- What if both times are the same? **Then it is a full day: 1440 minutes.** The statement says so, so the answer is never 0.
- What is the largest answer? **1440.** The smallest is 1, for example 23:59 to 0:00.

**Output.** One whole number: the minutes from start to end.

**Process.** Turn each time into "minutes after midnight". Decide if the end is on the next day. Then subtract.

> **Note:** Comparing 2 times by hours first and then by minutes is easy to get wrong. Turn each time into 1 number of minutes, `h * 60 + m`, and compare those 2 numbers once.

## Coming Up With The Solution

Let us draw the day as a line from 0 to 1439 minutes, and mark the start and the end.

**Example 1:** `22 30 6 15` → `465`

Why this example? It is the first sample, an overnight shift. The start is `22 * 60 + 30 = 1350`. The end is `6 * 60 + 15 = 375`. Since 375 <= 1350, the end is tomorrow, so it is really `375 + 1440 = 1815`. The gap is `1815 - 1350 = 465`. Code without the next-day rule prints -975.

**Example 2:** `8 45 17 20` → `515`

Why this example? It is the second sample, a day shift. The start is 525, the end is 1040, and the end is later, so it is today. The gap is 515.

**Example 3:** `9 0 9 0` → `1440`

Why this example? Equal times. 540 <= 540 is true, so the end moves to the next day: `540 + 1440 - 540 = 1440`. Code that checks `end < start` keeps it on the same day and prints 0.

**Example 4:** `10 50 10 20` → `1410`

Why this example? The hours are equal, but the end minute is earlier. In minutes: start 650, end 620, and 620 <= 650, so it is tomorrow. Code that looks only at the hours misses it and prints -30.

**Observations.**

- After the change to minutes, there are only 2 cases: `end > start` (same day) and `end <= start` (next day).
- Moving to the next day means adding 1440 to the end, because a day has `24 * 60 = 1440` minutes.
- The answer is always from 1 to 1440, so an `int` is plenty.
- The default-then-override shape fits: keep `end` as it is, and change it with one `if` when needed.

### Brute force

Act like a wall clock. Start at `h1:m1`, move forward 1 minute at a time, and count, until the clock shows `h2:m2`. Always move at least once, so equal times count a whole day:

```text
h ← h1, m ← m1, count ← 0
REPEAT:
    m ← m + 1
    IF m = 60: m ← 0, h ← h + 1
    IF h = 24: h ← 0
    count ← count + 1
UNTIL h = h2 AND m = m2
PRINT count
```

It handles every case without thinking, which makes it a great checker. But it takes up to 1440 steps and a loop, which comes in the next module.

### Optimal

```text
READ h1, m1, h2, m2
start ← h1 * 60 + m1
end   ← h2 * 60 + m2
IF end <= start:
    end ← end + 1440
PRINT end - start
```

**A wrong turn: no next-day rule.** Printing `end - start` alone works for every day shift. For a night shift it is negative: 375 - 1350 is -975. Minutes can never be negative, so the answer must change.

**Another wrong turn: `<` instead of `<=`.** Writing `if (end < start)` handles the overnight shift but not equal times. For `9 0 9 0` the end stays today and the answer is 0. The statement says equal times mean 24 hours.

> **Note:** "Earlier, or equal" is a `<=`. Each time a rule has the word "or equal", the edge value is usually tested. Write that input down before you code.

**A third wrong turn: deciding by hours only.** Writing `gap = (h2 - h1) * 60 + (m2 - m1)` is fine as arithmetic, and it equals `end - start`. But deciding "next day" with `h2 < h1` misses the case of equal hours where the minutes go back. 10:50 to 10:20 has `h2 == h1`, so no day is added, and the answer is -30.

## Writing The Solution

Check these before you submit:

- Do you turn both times into minutes with `h * 60 + m`?
- Is the next-day check `end <= start`, with `<=`?
- Do you add exactly 1440, and to the end, not the start?
- Is the answer always between 1 and 1440 for your test inputs?
- Do you print just the number?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `22 30 6 15`.

[[visual:gap-dry-run]]

| Step | start | end | gap |
|---|---|---|---|
| start | 1350 | – | – |
| end | 1350 | 375 | – |
| wrap | 1350 | 1815 | – |
| gap | 1350 | 1815 | 465 |

375 is not more than 1350, so the end belongs to the next day and becomes 1815. The gap is 465 minutes, which is 7 hours and 45 minutes.

**What is the time complexity?** O(1): 2 multiplications, 1 comparison and 1 subtraction. The brute force is O(1440) in the worst case: still fast, but it does the work 1 minute at a time.

**What is the space complexity?** O(1): a few `int` boxes.

**Interesting observations.**

- The same rule can be written with `%`: `(end - start + 1440) % 1440` gives the gap, but it gives 0 for equal times. You would still need one `if` to turn that 0 into 1440.
- In C, C++ and Java, `%` with a negative number gives a negative result, so `(end - start) % 1440` without the `+ 1440` is wrong for night shifts.
- Turning a time into one number of minutes is the same trick as turning a date into a day number: compare one number instead of several parts.

**Common mistakes.**

- Forgetting the next-day case, so night shifts are negative.
- `<` instead of `<=`, so equal times give 0.
- Deciding the next day from the hours only.
- Adding 1440 to the start instead of the end, which makes the gap more negative.
- Adding 24 instead of 1440: that is hours, not minutes.

> **Note:** Test both sides of midnight and both sides of the start time: `23 59 0 0` (1 minute), `0 0 23 59` (1439), equal times (1440), and the same hour with an earlier minute.

**Related problems.** `sort-three-numbers` decides with `if`s and swaps until the values are in order. `cheapest-data-plan` compares a few prices and picks the best one.

**Interview follow-up.** What if a shift could last more than 1 day, and the input also gave the number of full days `d` in between? Then the answer is the same gap plus `d * 1440`, but only if you agree on what equal times mean. Write the rule down first, then the code.

**For a time gap that may cross midnight, change both times to minutes, add 1440 to the end when `end <= start`, and then subtract.**
