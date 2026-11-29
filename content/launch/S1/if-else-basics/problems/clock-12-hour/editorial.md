## Problem

**You get a 24-hour time `h m` (0 ≤ h ≤ 23, 0 ≤ m ≤ 59). Print it on the 12-hour clock as `hh:mm AM` or `hh:mm PM`, with 2 digits for the hour and the minute. Hour 0 is 12 AM and hour 12 is 12 PM.**

```text
Input:  19 5
Output: 07:05 PM
```

This is the biggest problem of the chapter. It needs not 1 decision but 4 small ones: fix the hour 0, choose AM or PM, pad the hour, pad the minute. Each decision gets its own small `if` block. The skill to learn is to keep the blocks separate, and to give each one a single job.

## Understand The Problem

**Input.** One line with 2 whole numbers, `h` and `m`. The starter has already read them into `int` variables.

- Which hours are AM? 0 to 11. Which are PM? 12 to 23. So noon, hour 12, is already PM.
- What does hour 0 look like? Not 00. On a 12-hour clock it is 12, so `0 30` is `12:30 AM`.
- What does hour 13 look like? 13 % 12 = 1, so `01 PM`.
- Can the minute be 0? **Yes.** It is shown as `00`.

**Output.** One line in the exact shape `hh:mm AM` or `hh:mm PM`: 2 digits, a colon, 2 digits, one space, then the 2 capital letters.

**Process.** Turn the hour into the 12-hour hour. Decide the half of the day. Write both numbers with 2 digits. Join the pieces.

> **Note:** On a 12-hour clock the hours go 12, 1, 2, ..., 11. There is no hour 0. `h % 12` gives 0, 1, 2, ..., 11, which is almost right. Only the 0 must be changed to 12.

## Coming Up With The Solution

Let us convert some times by hand.

**Example 1:** `19 5` → `07:05 PM`

Why this example? It is the first sample. 19 % 12 = 7. 19 is not below 12, so PM. Both 7 and 5 have 1 digit, so both get a 0 in front.

**Example 2:** `0 30` → `12:30 AM`

Why this example? It is the second sample, and the midnight hour. 0 % 12 = 0, which must be shown as 12. 0 is below 12, so AM.

**Example 3:** `12 15` → `12:15 PM`

Why this example? The noon hour. 12 % 12 = 0, which again becomes 12. But this time it is PM, because 12 is not below 12. A program that tests `h <= 12` for AM gets this wrong.

**Example 4:** `13 1` → `01:01 PM`

Why this example? The first hour after noon. It shows that 13 becomes 1, and that a 1-digit minute needs a 0 too.

**Observations.**

- The 12-hour hour is `h % 12`, with one fix: 0 becomes 12. That fix is one plain `if`.
- AM or PM depends only on `h`, the 24-hour hour: `h < 12` means AM. This is an `if`/`else`.
- Each number needs a 0 in front when it is below 10. That is one plain `if` for the hour and one for the minute.
- None of these 4 blocks depends on another one's branch. They run one after the other.

### Brute force

A shortcut that needs no `if` at all, but uses 2 tricks you might not think of:

```text
READ h, m
h12  ← (h + 11) % 12 + 1
part ← "AM" if h / 12 is 0, else "PM"
PRINT h12 and m with 2 digits each, then part
```

The formula turns 0 into (0 + 11) % 12 + 1 = 12, 12 into 23 % 12 + 1 = 12, and 13 into 24 % 12 + 1 = 1. The padding comes from a format like `%02d`, which prints at least 2 digits with zeros in front. It is correct, but each trick must be checked carefully, and it hides the reasoning. It is a good checker for the `if` version.

### Optimal

```text
READ h, m
h12 ← h % 12
IF h12 == 0:
    h12 ← 12
IF h < 12:
    part ← "AM"
ELSE:
    part ← "PM"
IF h12 < 10: put "0" before h12
IF m < 10:   put "0" before m
PRINT hh ":" mm " " part
```

On the first sample: h12 = 7, it is not 0, so it stays. 19 is not below 12, so part is PM. 7 is below 10, so hh is `07`. 5 is below 10, so mm is `05`. The output is `07:05 PM`.

**A wrong turn: no fix for 0.** `h12 = h % 12` and nothing more. It works for 19, 7, 15 and most hours. It fails for hours 0 and 12, which print `00:30 AM` and `00:15 PM`. Those 2 hours are exactly the ones that make the 12-hour clock special.

**A wrong turn: `h <= 12` for AM.** It feels natural, because "12" is in the AM list in people's heads. But the rule says 12 is PM. For `12 15` this prints `12:15 AM`, which is a quarter past midnight, not noon. On a wedding card, that is a big mistake.

> **Note:** Test AM or PM with `h`, the original hour, not with `h12`. After the fix, `h12` is 12 for both midnight and noon, so it cannot tell them apart.

**A wrong turn: no padding.** Printing `h12` and `m` directly gives `7:5 PM`. The judge compares the exact text, so it is wrong, even though a person could read it.

## Writing The Solution

Check these before you submit:

- Does hour 0 print as 12, and hour 12 as 12?
- Is AM or PM decided by `h < 12`, with `h`, not `h12`?
- Does every number below 10 get a `0` in front, including 0 itself?
- Is there exactly one space before `AM` or `PM`, and none around the colon?
- Did I test `0 30`, `12 15` and `19 5`?

[[code-tabs]]

In C++ the reference prints the `0` and the numbers piece by piece. In Python, Java and JavaScript it builds the text first. Both shapes use the same 4 `if` blocks.

## Testing / Reflection

Let us dry-run the code on the sample `19 5`.

[[visual:clock-dry-run]]

| Step | h | m | h12 | part | hh | mm |
|---|---|---|---|---|---|---|
| read | 19 | 5 | – | – | – | – |
| h12 | 19 | 5 | 7 | – | – | – |
| part | 19 | 5 | 7 | PM | – | – |
| hh | 19 | 5 | 7 | PM | 07 | – |
| mm | 19 | 5 | 7 | PM | 07 | 05 |

Then `07:05 PM` is printed. The fix `h12 = 12` does not run here, because 7 is not 0.

**What is the time complexity?** O(1). A fixed number of steps for any time. The brute force is O(1) too.

**What is the space complexity?** O(1): a few numbers and short pieces of text.

**Interesting observations.**

- There are only 24 × 60 = 1440 possible inputs. A program can be checked on all of them, and the tests already cover each kind.
- The hour on the card is 12 exactly 2 times a day, at hours 0 and 12.
- The text is always 8 characters long: 2 + 1 + 2 + 1 + 2.

**Common mistakes.**

- Hour 0 printed as `00`.
- Noon printed as AM.
- Missing zeros: `7:5 PM`.
- A missing space, `07:05PM`, or a space around the colon.

> **Note:** When one output needs several small decisions, write one `if` block per decision, and test each block's special input. Here that is hour 0, hour 12, a 1-digit hour and a 1-digit minute.

**Related problems.** `atm-withdraw-check` has a single decision with a boundary at equality. `compare-two-fractions` compares 2 fractions with one `if`, after cross-multiplying.

**Interview follow-up.** How would you convert back, from `07:05 PM` to `19 5`? You need the same 2 special cases in reverse: 12 AM becomes 0, and 12 PM stays 12. Every other PM hour gets 12 added.

**Give each small decision its own `if` block, and test the special hours 0 and 12.**
