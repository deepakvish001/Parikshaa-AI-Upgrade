## Problem

**A scooter was parked for `m` minutes (1 ≤ m ≤ 10^6). The first 60 minutes cost 20 rupees. After that, every started hour costs 10 rupees more. Print the fee.**

```text
Input:  135
Output: 40
```

This is a fee with 2 rules: one for short stays and one for long stays. That is exactly what `if ... else` is for. Inside the `else` we need a skill from the last chapter: rounding a division up with whole numbers.

## Understand The Problem

**Input.** One whole number `m`. The starter has already read it into an `int`.

- Can `m` be smaller than 60? **Yes.** Even 1 minute pays the full 20 rupees.
- What does "every started hour" mean? If the scooter stays 1 minute into a new hour, that whole hour is charged. 61 minutes is 1 minute after the first hour, so 1 more hour: 30 rupees.
- How big can the fee get? For `m = 10^6`, there are 999940 minutes after the first hour, which is 16666 started hours. The fee is 20 + 166660 = 166680. That fits easily in `int`.

**Output.** One whole number: the fee in rupees.

**Process.** If `m` is at most 60, the fee is 20. Otherwise, take the minutes after the first 60, round them up to hours, and add 10 for each hour.

> **Note:** "Every started hour" is a ceil, not a floor. 75 extra minutes is not 1 hour, it is 2 started hours. Whenever a part of something is charged as a whole, think "round up".

## Coming Up With The Solution

Let us charge some scooters by hand, the way Sandeep would at the gate.

**Example 1:** `135` → `40`

Why this example? It is the first sample, and it goes to the `else` block. After the first 60 minutes, 75 minutes are left. That is 1 full hour plus 15 minutes of a second hour. So 2 started hours, and the fee is 20 + 2 × 10 = 40.

**Example 2:** `60` → `20`

Why this example? It is the second sample, exactly at the boundary. "The first 60 minutes" includes minute 60, so the fee is 20.

**Example 3:** `120` → `30`

Why this example? The extra time is exactly 60 minutes, which is 1 hour with nothing left over. Any formula that always adds 1 hour will wrongly give 40 here.

**Example 4:** `121` → `40`

Why this example? Just 1 minute past an exact hour. The fee jumps from 30 to 40. A floor formula misses this jump and stays at 30.

**Observations.**

- There are 2 rules, so we need 2 paths: `if (m <= 60)` and `else`.
- In the `else`, the extra time `m - 60` is at least 1. So the started hours are at least 1, and the fee is at least 30.
- Rounding up with whole numbers is the formula from the casting chapter: `(extra + 59) / 60`.

### Brute force

Charge hour by hour, like a guard with a clock:

```text
fee ← 20
left ← m − 60
WHILE left > 0:
    fee ← fee + 10
    left ← left − 60
PRINT fee
```

It needs a loop, which comes later in S1. For `m = 10^6` it runs 16666 times. That is fine for a checker, but one division does the same job.

### Optimal

```text
READ m
IF m ≤ 60:
    fee ← 20
ELSE:
    extra ← m − 60
    hours ← (extra + 59) / 60      (whole-number division)
    fee   ← 20 + hours × 10
PRINT fee
```

Try it on the first sample: extra = 75, hours = 134 / 60 = 2, fee = 40. On `120`: extra = 60, hours = 119 / 60 = 1, fee = 30.

**A wrong turn: floor.** `hours = (m - 60) / 60`. It counts only full hours. For `135` it gives 1 hour and a fee of 30, so the 15 minutes of the second hour are free. Sandeep loses money on every stay that is not an exact hour.

**Another wrong turn: always plus one.** `hours = (m - 60) / 60 + 1`. Both samples pass, so it feels right. But on an exact hour like `120` it gives 2 hours and a fee of 40, when only 1 hour has started.

**A third wrong turn: rounding up all of `m`.** `hours = (m + 59) / 60` in the `else`. It forgets to take away the first 60 minutes, so the first hour is paid twice: `135` gives 20 + 3 × 10 = 50.

> **Note:** What about `m < 60` instead of `m <= 60`? Here it happens to give the same answers. At `m = 60` the `else` block runs, extra is 0, hours is 0, and the fee is still 20. That is luck, not a rule. In most slab problems, the 2 sides do not agree at the boundary, so always write the operator that matches the words: "the first 60 minutes" means `<= 60`.

## Writing The Solution

Check these before you submit:

- Is the condition `m <= 60`, matching "the first 60 minutes"?
- In the `else`, do I subtract 60 **before** rounding up?
- Do I round up with `(extra + 59) / 60`, not plain `extra / 60`?
- In JavaScript, do I cut the fraction with `Math.floor`?
- Did I test `120` (30) and `121` (40)?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `135`.

[[visual:parking-dry-run]]

| Step | m | extra | hours | fee |
|---|---|---|---|---|
| read | 135 | – | – | – |
| extra | 135 | 75 | – | – |
| hours | 135 | 75 | 2 | – |
| fee | 135 | 75 | 2 | 40 |

Then `40` is printed. Check it the long way: minutes 1 to 60 cost 20, minutes 61 to 120 cost 10, and minutes 121 to 135 start a new hour for 10 more. 20 + 10 + 10 = 40.

**What is the time complexity?** O(1): one comparison and a few sums. The brute force is O(m / 60), up to 16666 steps.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- The fee rises in steps: 20 up to minute 60, 30 up to minute 120, 40 up to minute 180, and so on. The jumps happen 1 minute after each exact hour.
- Many bills work like this: phone calls by the started minute, auto-rickshaw waiting charges, hostel guest passes by the started day.
- The `if` is needed for the first slab because it has a different price. If every hour cost the same, one formula would be enough.

**Common mistakes.**

- Using floor, so a started hour is free.
- Adding 1 hour always, which overcharges an exact hour.
- Rounding up all of `m` and charging the first hour twice.
- Printing `Rs 40` or `40 rupees`: only the number is asked.

> **Note:** For a slab fee, test 4 inputs: one inside the first slab, the exact boundary, an exact hour after it, and 1 minute past that hour. Here that is `59`, `60`, `120` and `121`.

**Related problems.** `compare-two-fractions` also uses an `if` inside a decision, but to pick 1 of 3 words. `product-sign-check` decides with a sign instead of a slab.

**Interview follow-up.** What if the stand adds a daily cap: a stay never costs more than 150 rupees? Compute the fee as before, then use one more plain `if`: if `fee > 150`, set `fee = 150`. This is the "default, then change it only sometimes" shape from the lesson.

**For a slab fee, split the slabs with `if ... else`, and round started hours up with `(extra + 59) / 60`.**
