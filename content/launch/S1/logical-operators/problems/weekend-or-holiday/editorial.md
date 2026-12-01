## Problem

**The day is `d` (1 = Monday, 7 = Sunday) and `h` is 1 on a holiday. Print `OFF` if `d` is 6 or 7 or `h` is 1. Otherwise print `WORK`.**

```text
Input:  7 0
Output: OFF
```

The exam gate problem needed **both** papers, so it used `&&`. This rule is the opposite kind. Saturday is enough. Sunday is enough. A holiday is enough. Any **one** reason gives a day off. That is `||`, the OR operator. The rule also has 3 parts, so we join 3 comparisons in one line.

## Understand The Problem

**Input.** One line with 2 whole numbers, `d` and `h`. The starter has already read them into `int` variables.

- What are the weekend days? Day 6 (Saturday) and day 7 (Sunday). Days 1 to 5 are school days.
- Can a holiday fall on a Sunday? **Yes.** Then there are 2 reasons for a day off. The answer is still just `OFF`.
- Can `d` be 0 or 8? **No.** `d` is always from 1 to 7, and `h` is always 0 or 1.
- How many different inputs are there? 7 days times 2 flags: 14. Small enough to think about every one.

**Output.** Exactly 1 line: `OFF` or `WORK`.

**Process.** Ask 3 small questions: is `d` 6? Is `d` 7? Is `h` 1? If **any** answer is yes, Ravi gets the day off.

> **Note:** The word "or" in the rule is the signal for `||`. But be careful with how you write it. In speech we say "if the day is 6 or 7". In code each side of `||` must be a full comparison: `d == 6 || d == 7`.

## Coming Up With The Solution

Let us plan Ravi's week.

**Example 1:** `7 0` → `OFF`

Why this example? It is the first sample. `d == 6` is false. `d == 7` is true. With OR, one true part decides the answer, so the check can stop here. `h` is not even looked at. This is short-circuit in action.

**Example 2:** `3 0` → `WORK`

Why this example? It is the second sample. Wednesday, no holiday. All 3 parts are false. OR is false only when every part is false. This is the only kind of input that prints `WORK`.

**Example 3:** `6 0` → `OFF`

Why this example? A plain Saturday. It is easy to think "the weekend is the end of the week" and write `d > 6`. But `d > 6` is true only for 7. Saturday slips through, and Ravi drives an empty van to a closed school.

**Example 4:** `4 1` → `OFF`

Why this example? A holiday in the middle of the week. The day part is false, but `h == 1` is true. This catches code that checks only the weekend and forgets the holiday.

Here is a part of the truth table, one row for each kind of day:

| d | h | d == 6 | d == 7 | h == 1 | print |
|---|---|---|---|---|---|
| 3 | 0 | false | false | false | WORK |
| 3 | 1 | false | false | true | OFF |
| 6 | 0 | true | false | false | OFF |
| 7 | 0 | false | true | false | OFF |
| 7 | 1 | false | true | true | OFF |

**Observations.**

- `WORK` appears only when all 3 parts are false. Every other row is `OFF`.
- `d == 6` and `d == 7` can never both be true. `d` has only one value.
- 2 reasons at once, like `7 1`, still print one word.

### Brute force

Ask one question at a time, with nested `if`s and no logical operator:

```text
READ d, h
IF h = 1:
    PRINT "OFF"
ELSE:
    IF d >= 6:
        PRINT "OFF"
    ELSE:
        PRINT "WORK"
```

This is correct. But `OFF` is written in 2 places, and the rule is split across 2 levels. If the school adds a third reason, like "exam day", you add a third level. With `||`, you just add one more part to the same line.

### Optimal

```text
READ d, h
IF d = 6 OR d = 7 OR h = 1:
    word ← "OFF"
ELSE:
    word ← "WORK"
PRINT word
```

On the first sample, `d == 7` is true, so `word` is `OFF`. On the second sample, all 3 parts are false, so the `else` block sets `word` to `WORK`.

**A wrong turn: `&&` where the rule says "or".** Someone reads "weekend and holiday" as one idea and writes:

```text
if ((d == 6 || d == 7) && h == 1)
```

Now a Sunday is a day off only if it is **also** a holiday. On the first sample, `7 0`, the holiday part is false, so AND is false, and the code prints `WORK`. The rule never asked for both.

> **Note:** Before you type `&&` or `||`, say the rule as a sentence with "both" or "any one". "The van stops if any one of these is true" is OR. "The student enters only if both are true" is AND.

**Another wrong turn: `d == 6 || 7`.** It looks like "d is 6 or 7". C++ reads it as `(d == 6) || 7`. A lone number that is not 0 counts as true in C++, so the whole condition is always true. Every day prints `OFF`, even a plain Tuesday. In Java the same line is a compile error, because `7` is not a `boolean`. That error is a gift: it tells you to write `d == 7`.

**A small wrong turn: `d > 6`.** It is true only for Sunday. To mean the weekend, write `d >= 6`, or `d == 6 || d == 7`. Both are right. This course uses the second one, because it reads like the rule.

## Writing The Solution

Check these before you submit:

- Is the operator `||` (or `or` in Python), not `&&`?
- Is every part a full comparison: `d == 7`, not just `7`?
- Is Saturday (6) included, not only Sunday?
- Is the holiday part `h == 1` in the same condition?
- Are the words `OFF` and `WORK` in capital letters?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `7 0`.

[[visual:van-day-dry-run]]

| Step | d | h | word |
|---|---|---|---|
| read | 7 | 0 | – |
| check | 7 | 0 | – |
| off | 7 | 0 | OFF |

Then `OFF` is printed. Because `d == 7` was true, the part `h == 1` was never checked.

**What is the time complexity?** O(1). At most 3 comparisons and 1 print. The brute force is O(1) too, with at most 2 comparisons.

**What is the space complexity?** O(1): 2 numbers and one word.

**Interesting observations.**

- The opposite of this rule, "Ravi works today", is `d != 6 && d != 7 && h == 0`. That is De Morgan's law: NOT of an OR becomes an AND of the NOTs.
- `d >= 6 || h == 1` is also correct and has one comparison fewer. It works only because 7 is the largest day.
- The order of the 3 parts does not change the answer. It only changes which comparisons are skipped.

**Common mistakes.**

- `&&` instead of `||`, which needs every reason at once.
- `d == 6 || 7`, which is always true in C++ and an error in Java.
- `d > 6`, which forgets Saturday.
- Checking the weekend and forgetting the holiday flag.

> **Note:** For an OR rule, test one input for each part on its own: a plain Saturday, a plain Sunday, a weekday holiday. Then test one input where every part is false. Each part must be able to turn the answer to `OFF` by itself.

**Related problems.** `exam-entry-both-docs` is the AND twin: there both parts must hold. `vowel-or-consonant` joins 5 comparisons with `||`, one for each vowel.

**Interview follow-up.** The school adds exam days: the flag `e` is 1 on an exam day, and the van **must** run then, even on a Saturday. How does the rule change? Now it is `(d == 6 || d == 7 || h == 1) && e == 0`. The brackets matter. Without them, `&&` would bind to `h == 1` only, because `&&` is done before `||`.

**"Any one reason" means `||`, and every part must be a full comparison.**
