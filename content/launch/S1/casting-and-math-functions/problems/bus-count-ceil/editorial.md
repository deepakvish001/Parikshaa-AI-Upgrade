## Problem

**There are `s` students (1 ≤ s ≤ 10^6) and each bus has `b` seats (1 ≤ b ≤ 100). Print the smallest number of buses that can carry every student: `s / b` rounded up.**

```text
Input:  250 45
Output: 6
```

Plain division tells us how many buses get **full**. The question asks something else: how many buses we need so that **nobody** is left at the school gate. That is rounding up, called **ceil**. We will do it with whole numbers only, with the formula from the lesson.

## Understand The Problem

**Input.** One line with 2 whole numbers, `s` and `b`. The starter has already read them into `int` variables.

- How big can `s + b − 1` be? At most 1000000 + 100 − 1 = 1000099. That fits easily in `int`, whose limit is about 2.1 × 10^9.
- Can `b` be 1? **Yes.** Then every student needs a bus, and the answer is `s`.
- Can `s` be smaller than `b`? **Yes**, for example 1 student and 100 seats. One bus is still needed.
- Can `s` be 0? **No.** `s` is at least 1, so the answer is at least 1.

**Output.** One whole number: the count of buses.

**Process.** Put `b` students in each bus. If some students are left over, even 1, one more bus must go. If nobody is left over, the full buses are enough.

> **Note:** For positive whole numbers, `s / b` in C, C++ and Java is the **floor**: it counts only the full buses. The answer we want is the **ceil**. The two are the same only when `s` is an exact multiple of `b`.

## Coming Up With The Solution

Let us count some buses by hand.

**Example 1:** `250 45` → `6`

Why this example? It is the first sample. 5 buses carry 5 × 45 = 225 students, and 25 are left. Those 25 need a 6th bus. Plain `250 / 45` gives 5, which leaves 25 students behind.

**Example 2:** `180 60` → `3`

Why this example? It is the second sample, and an exact multiple. 3 buses carry exactly 180, with no empty seat. The quick idea "full buses + 1" gives 4 here, which sends an empty bus.

**Example 3:** `1 100` → `1`

Why this example? Fewer students than seats. `1 / 100` is 0 in whole numbers, but 1 student still needs 1 bus.

**Example 4:** `101 100` → `2`

Why this example? Just 1 student more than one full bus. The answer jumps from 1 to 2. Every ceil formula must handle a leftover of exactly 1.

**Observations.**

- If there is a leftover, the answer is `s / b + 1`. If there is none, it is `s / b`. We have not learned `if` yet, so we want one formula that covers both.
- Adding `b − 1` to `s` before dividing does exactly that. Any leftover from 1 to `b − 1` is pushed over the next multiple of `b`. A leftover of 0 is pushed up by only `b − 1`, which is not enough to reach the next multiple.
- So `(s + b − 1) / b` is the ceil, for any positive `s` and `b`.

### Brute force

Fill the buses one at a time, like the teachers at the gate would:

```text
left ← s, buses ← 0
WHILE left > 0:
    left ← left − b
    buses ← buses + 1
PRINT buses
```

It needs a loop, which comes later in S1. With `b = 1` and `s = 10^6`, it runs 1000000 times, which is slow next to one division. But it is clearly correct, so it is a good checker.

### Optimal

```text
READ s, b
lifted ← s + b − 1
buses  ← lifted / b        (whole-number division)
PRINT buses
```

Try it on the first sample: 250 + 44 = 294, and 294 / 45 = 6. On the second: 180 + 59 = 239, and 239 / 60 = 3. The 239 stays below 240, the 4th multiple of 60, so no extra bus.

**A wrong turn.** `s / b + 1`. It is right for `250 45`: 5 + 1 = 6. That is why it feels correct. But for `180 60` it gives 4, and for `100 100` it gives 2. Every time the buses fill up exactly, one empty bus goes along.

**Another wrong turn.** Just `s / b`. It counts the full buses and forgets the leftover. For `250 45` it says 5, and 25 children stay at the school.

**A sneaky wrong turn.** `ceil(s / b)` in C++ or `(int) Math.ceil(s / b)` in Java. It looks like the maths word "ceil", so it must be right. But `s / b` is `int / int`, so it is already cut to 5 before `ceil` sees it. `ceil(5)` is 5. To make `ceil` work, you would need a double division, `ceil((double) s / b)`. The integer formula is simpler and always exact.

> **Note:** Keep the formula in whole numbers. `(s + b − 1) / b` needs no `cmath`, no cast, and no double, so there is no tiny decimal error to worry about.

## Writing The Solution

Check these before you submit:

- Do I add `b − 1` **before** dividing?
- Do I divide with whole numbers (`//` in Python, `Math.floor` in JavaScript)?
- Is `s + b − 1` safe in `int`? It is at most 1000099, so yes.
- Did I test an exact multiple like `180 60` (3, not 4)?
- Did I test fewer students than seats, like `1 100` (1, not 0)?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `250 45`.

[[visual:bus-ceil-dry-run]]

| Step | s | b | lifted | buses |
|---|---|---|---|---|
| read | 250 | 45 | – | – |
| lift | 250 | 45 | 294 | – |
| divide | 250 | 45 | 294 | 6 |

Then `6` is printed. Check it the long way: 6 buses have 270 seats, which is enough for 250, and 5 buses have only 225, which is not.

**What is the time complexity?** O(1). One addition, one subtraction, one division and one print. The brute force is O(s / b), up to 1000000 steps when `b` is 1.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- The same formula counts pages for a printout, boxes for a delivery, and rounds for a quiz. Whenever "a part of a group still needs a whole group", think ceil.
- The leftover itself is `s % b`. For `250 45` it is 25: the number of students in the last bus.
- Empty seats in the last bus: `buses × b − s`. For `250 45` that is 270 − 250 = 20.

**Common mistakes.**

- `s / b + 1`, which sends an extra bus on exact multiples.
- `s / b`, which leaves students behind.
- `ceil(s / b)` with `int` values, which is cut before `ceil` runs.
- `(s + b) / b`, which adds 1 too many: for `180 60` it gives 4.

> **Note:** Always test a ceil formula on 2 inputs: one exact multiple and one with a leftover of 1. Most wrong formulas fail one of the two.

**Related problems.** `average-marks-two-decimals` is the opposite case: there we want a double, and casting is the key. `packets-needed-ceil` uses the same `(a + b − 1) / b` idea for packing mangoes into boxes.

**Interview follow-up.** What if `s` could be up to 10^18? Then `s + b − 1` does not fit in `int`, so you would use `long long` / `long`. Near the very top of `long long`, adding `b − 1` could even overflow. A safe form for that case is `(s − 1) / b + 1`, which never adds before dividing. It is the same ceil for any `s` of at least 1.

**For a ceil with whole numbers, add `b − 1` first, then divide: `(s + b − 1) / b`.**
