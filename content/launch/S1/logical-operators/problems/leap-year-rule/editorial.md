## Problem

**Read a year `y` (1 to 10^9). Print `LEAP` if it is divisible by 4 and not by 100, or if it is divisible by 400. Otherwise print `NOT LEAP`.**

```text
Input:  2024
Output: LEAP
```

The earlier problems in this chapter used only `&&` or only `||`. The leap year rule needs **both** in one condition. As soon as you mix them, a new question appears: which one is done first? This problem is about that order, called precedence, and about brackets that make the order plain to every reader.

## Understand The Problem

**Input.** One line with 1 whole number, the year `y`. The starter has already read it into an `int`.

- Is `int` enough? **Yes.** `y` is at most 10^9, and the remainders are smaller still.
- Is a year divisible by 400 also divisible by 100? **Yes**, and by 4 too. 2000 passes all 3 tests. The 400 rule is the last word: it is a leap year.
- Is every year divisible by 100 a non-leap year? **No.** Only those not divisible by 400. 1900 is not a leap year, but 2000 is.
- What does "divisible by 4" look like in code? `y % 4 == 0`: the remainder after dividing by 4 is 0.

**Output.** Exactly 1 line: `LEAP` or `NOT LEAP`, with 1 space.

**Process.** Find 3 facts: is `y` divisible by 4, by 100, by 400? Then join them the way the rule says.

> **Note:** Turn the rule into small tests before you think about operators. Here the tests are `y % 4 == 0`, `y % 100 != 0` and `y % 400 == 0`. The second one uses `!=`, because the rule says "**not** divisible by 100".

## Coming Up With The Solution

Let us check some calendars with Selvi.

**Example 1:** `2024` → `LEAP`

Why this example? It is the first sample, an ordinary leap year. 2024 % 4 is 0 and 2024 % 100 is 24. So "divisible by 4 and not by 100" is true. One true side of the OR is enough.

**Example 2:** `1900` → `NOT LEAP`

Why this example? It is the second sample, the famous trap. 1900 is divisible by 4, so a quick check says leap. But it is also divisible by 100, which cancels that. And 1900 % 400 is 300, so the 400 rule does not save it.

**Example 3:** `2000` → `LEAP`

Why this example? It is divisible by 4, by 100 and by 400. The bracket part is false, because 2000 % 100 is 0. But the 400 part is true. This is the year that shows why the third rule exists.

**Example 4:** `2023` → `NOT LEAP`

Why this example? An ordinary year. 2023 % 4 is 3. The bracket is false, and 2023 % 400 is 23, so the 400 part is false too. Code that forgets the 4 test, or loses it to precedence, prints `LEAP` here.

Here are the 4 kinds of year side by side:

| y | y % 4 == 0 | y % 100 != 0 | y % 400 == 0 | answer |
|---|---|---|---|---|
| 2024 | true | true | false | LEAP |
| 1900 | true | false | false | NOT LEAP |
| 2000 | true | false | true | LEAP |
| 2023 | false | true | false | NOT LEAP |

**Observations.**

- "Divisible by 4" and "not by 100" must hold **together**: that pair is joined by AND.
- "Divisible by 400" is a separate way in: it is joined to the pair by OR.
- So the shape is `(A && B) || C`.

### Brute force

Ask the questions one at a time, from the most special case down, with nested `if`s:

```text
READ y
IF y mod 400 = 0:
    PRINT "LEAP"
ELSE:
    IF y mod 100 = 0:
        PRINT "NOT LEAP"
    ELSE:
        IF y mod 4 = 0:
            PRINT "LEAP"
        ELSE:
            PRINT "NOT LEAP"
```

This is correct, and the order matters: the 400 test must come first, or 2000 would be stopped by the 100 test. It uses 3 levels and prints from 4 places. The next chapter's `else if` makes this flatter, but here a single condition is cleaner still.

### Optimal

```text
READ y
IF (y mod 4 = 0 AND y mod 100 ≠ 0) OR y mod 400 = 0:
    word ← "LEAP"
ELSE:
    word ← "NOT LEAP"
PRINT word
```

On the first sample the bracket is true, so `word` is `LEAP`. On the second sample the bracket is false and the 400 part is false, so the `else` block sets `word` to `NOT LEAP`.

**Do we need the brackets?** No. `&&` is done before `||`, just as `*` is done before `+`. So `y % 4 == 0 && y % 100 != 0 || y % 400 == 0` already means `(y % 4 == 0 && y % 100 != 0) || y % 400 == 0`. It is correct as it is. We still write the brackets, because then nobody has to remember the rule to read the line.

> **Note:** Precedence in conditions: `!` first, then the comparisons like `==` and `<`, then `&&`, then `||`. When `&&` and `||` meet in one condition, add brackets even when they change nothing.

**A wrong turn: losing a bracket.** Someone thinks of the rule the other way: "not a century, or a 400 year; and in any case divisible by 4". That is a fine idea, and with brackets it is correct:

```text
(y % 100 != 0 || y % 400 == 0) && y % 4 == 0
```

Now drop the brackets and move the 4 test to the end, without thinking about precedence:

```text
y % 100 != 0 || y % 400 == 0 && y % 4 == 0
```

`&&` is done first, so this means `y % 100 != 0 || (y % 400 == 0 && y % 4 == 0)`. The 4 test is now stuck inside the 400 part. For 2023, `y % 100 != 0` is true, and OR stops right there: `LEAP`. The brackets were not decoration. They were the meaning.

**Another wrong turn: only `y % 4`.** It passes 2024, 2023 and 2000. It fails on 1900, 2100 and 1700. These century years are rare in real life, which is why the bug survives so long. The tests here include them on purpose.

**A small wrong turn: no 4 test at all.** `y % 100 != 0 || y % 400 == 0` remembers the 2 exceptions and forgets the main rule. Almost every year has `y % 100 != 0`, so almost every year prints `LEAP`.

> **Note:** De Morgan helps you check your work. The opposite of `(A && B) || C` is `(!A || !B) && !C`. For a year that is not a leap year, that reads: (not divisible by 4, or divisible by 100) and not divisible by 400. Try it on 1900: true, and true. So 1900 is `NOT LEAP`, as expected.

## Writing The Solution

Check these before you submit:

- Are all 3 tests there: `y % 4 == 0`, `y % 100 != 0`, `y % 400 == 0`?
- Is the 100 test `!=`, not `==`?
- Are the 4 and 100 tests joined by `&&`, and the 400 test by `||`?
- Did you add brackets around the `&&` pair?
- Is there exactly 1 space in `NOT LEAP`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `2024`.

[[visual:leap-year-dry-run]]

| Step | y | r4 | r100 | r400 | word |
|---|---|---|---|---|---|
| read | 2024 | – | – | – | – |
| rems | 2024 | 0 | 24 | 24 | – |
| check | 2024 | 0 | 24 | 24 | – |
| leap | 2024 | 0 | 24 | 24 | LEAP |

Then `LEAP` is printed. The bracket was true, so `r400 == 0` was never checked.

**What is the time complexity?** O(1). 3 remainders, at most 3 comparisons and 1 print. The brute force is O(1) too.

**What is the space complexity?** O(1): the year, 3 remainders and one word.

**Interesting observations.**

- `y % 4 == 0 && (y % 100 != 0 || y % 400 == 0)` is also correct. It works because every year divisible by 400 is also divisible by 4.
- In 400 years there are exactly 97 leap years: 100 years divisible by 4, minus 4 centuries, plus 1 year divisible by 400.
- The order of the parts changes how many tests run, not the answer. Testing `y % 4` first rejects 3 years out of 4 in one step.

**Common mistakes.**

- Testing only `y % 4 == 0`, which makes 1900 a leap year.
- Forgetting the 4 test, which makes 2023 a leap year.
- Moving parts around without brackets, so `&&` grabs the wrong neighbours.
- Writing `y % 100 == 0` where the rule says "not divisible by 100".

> **Note:** For any rule with mixed `&&` and `||`, test one input for each row of the rule. Here that is 4 kinds of year: by 4 only, by 100 but not 400, by 400, and none. Each one guards a different part.

**Related problems.** `vowel-or-consonant` joins 5 comparisons with `||` only. `valid-date-check` uses this leap year rule to decide whether a date like 29 February is real.

**Interview follow-up.** How many days does February have in year `y`? Print 29 if the leap condition is true and 28 otherwise. And how many days are in the whole year? 366 or 365. The same condition answers both, so it is worth getting exactly right once.

**When `&&` and `||` meet, `&&` goes first: add brackets so everyone can see it.**
