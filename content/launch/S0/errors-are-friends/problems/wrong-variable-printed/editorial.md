## Problem

**A courier shop in Jaipur prints a 2-line label for each parcel: `City: <city>` and then `PIN: <pin>`. The program in the starter runs, but its PIN line shows the city again. We must find the mistake and fix it.**

```text
Input:  Jaipur
        302001
Output: City: Jaipur
        PIN: 302001
```

The starter is almost right. One small piece of one line is wrong, and our job is to find exactly that piece.

## Understand The Problem

The judge said Wrong Answer, so there is no error message to read. We use the method from the lesson: run on the sample, compare line by line, find the line, fix one thing, run again.

> **Note:** When an output has many lines, the most useful question is: "which is the **first** line that differs?" Everything above it is right and can be left alone. The bug is at that line or just before it.

**Input.** 2 lines. The starter has already read both:

- Line 1 is the city, one word of 1 to 15 letters, read into `city`.
- Line 2 is the PIN code, a whole number from 100000 to 999999, read into `pin`.
- Do we change the city's case? **No.** We print it as typed.

**Output.** 2 lines:

1. `City: ` (a colon and one space) and then the city.
2. `PIN: ` (in capitals, a colon and one space) and then the PIN code.

**Run the starter on the sample.** With the input `Jaipur` and 302001, put the outputs side by side:

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `City: Jaipur` | `City: Jaipur` |
| 2 | `PIN: 302001` | `PIN: Jaipur` |

Line 1 matches, character by character. So the first line that differs is line 2. Now look inside line 2. The label `PIN: ` is right. The value after it is `Jaipur`, which is not a PIN code at all. It is the city, the value of line 1.

```text
RUN the program on the sample input
COMPARE its output with the expected output, line by line
FIND the first line that differs: line 2
LOOK inside it: the label is right, the value is wrong
FIX the one wrong piece, and RUN again
```

## Coming Up With The Solution

**Find the line.** Line 2 of the output comes from the second print in the code. In Python that is `print("PIN: " + city)`. The value printed after the label is the variable `city`. It should be `pin`.

How does a bug like this happen? Very often by copy and paste. Mehul wrote line 1, copied it to make line 2, changed the label, and forgot to change the variable. That is why line 2 looks so much like line 1.

Now let us work out the right output for a few inputs by hand.

**Example 1:** `Jaipur`, 302001 → `City: Jaipur`, then `PIN: 302001`

Why this example? It is the sample, where we found the bug. We will run it again after the fix.

**Example 2:** `A`, 100000 → `City: A`, then `PIN: 100000`

Why this example? It has the shortest city and the smallest PIN code. Both values must still sit after their own labels.

**Example 3:** `PIN`, 560001 → `City: PIN`, then `PIN: 560001`

Why this example? The city is spelled like the label. It reminds us that the label is fixed text and the value is a variable. They are 2 different things even when they look the same.

**Example 4:** `Tiruchirappalli`, 620001 → `City: Tiruchirappalli`, then `PIN: 620001`

Why this example? It is the longest city (15 letters). In C a char array that is too small would cut it, and then the PIN code would not be read correctly either.

**Observations.**

- In every example, line 1 uses `city` and line 2 uses `pin`. Each label has its own variable.
- The buggy line 2 always shows the same text as the end of line 1. That pattern points straight at the wrong variable.
- The PIN code is never printed by the starter at all, even though it was read. A value that is read but never used is a clue.

### Brute force

The slow way is to delete the starter and write the program again from scratch: read the 2 input lines as text, then build the whole label, `City: ` and the first line, a newline, `PIN: ` and the second line, a newline, and print it.

```text
DELETE everything below the input
READ the 2 input lines again, as text
BUILD "City: " + line 1 + newline
BUILD "PIN: " + line 2 + newline
PRINT the whole label
```

It works. But line 1 of the starter was already right, and now you have thrown it away and typed it again. Every retyped line can bring a new typo, like `Pin:` or `City :`. You also learn nothing about why line 2 was wrong.

### Optimal

The targeted fix is one word: in the print for line 2, change `city` to `pin`. The label stays. Line 1 stays.

```text
PRINT "City: " + city     (already right, not touched)
PRINT "PIN: " + pin       (city changed to pin)
```

In C the change is slightly bigger, because the format must match the value. The starter has `printf("PIN: %s\n", city)`. A PIN code is a number, so the fix is `printf("PIN: %d\n", pin)`: `%d` for a whole number, and the variable `pin`.

**A wrong turn.** Some learners see "the values are mixed up" and change **both** lines: they print `pin` on line 1 and `city` on line 2. Now the PIN code appears, but on the City line, and the PIN line still shows the city. The first line that differed was line 2, so line 1 should never have been touched. **Lesson: fix only the line that the comparison points to.**

**Another wrong turn.** In C, a learner might shrink the char array to 8 to "save space". A city like `Tiruchirappalli` has 15 letters, so it is cut, and the rest of the city is then read where the PIN code should be. Keep the array big enough for 15 letters and the end marker.

## Writing The Solution

Before you submit, check:

- Does line 1 print `city` and line 2 print `pin`?
- Is each label exact: `City: ` with a capital C, `PIN: ` in capitals, each with one space after the colon?
- In C, does the PIN line use `%d`, since `pin` is a number?
- Did I leave line 1 exactly as it was?
- Did I run the sample again and compare both lines?

[[code-tabs]]

> **Note:** Copy and paste is fast, but it copies the old variable too. After you paste a print line, read it once more and ask: "is this the right variable for this label?"

## Testing / Reflection

Run the fixed program on the sample `Jaipur` and 302001.

[[visual:label-fix-dry-run]]

| Step | city | pin | printed so far |
|---|---|---|---|
| city | `Jaipur` | – | – |
| pin | `Jaipur` | 302001 | – |
| first | `Jaipur` | 302001 | `City: Jaipur` |
| second | `Jaipur` | 302001 | `City: Jaipur`, `PIN: 302001` |

Compare again. Line 1 is `City: Jaipur` in both outputs. Line 2 is `PIN: 302001` in both. Then try the second sample, `Madurai` and 625001, to be sure the fix follows the input.

**What is the time complexity?** O(L), where L is the length of the city (at most 15). The PIN code always has 6 digits.

**What is the space complexity?** O(L) to keep the city. The PIN code is one number.

**Interesting observations.**

- The label was right and the value was wrong. Always check the 2 parts of a line separately.
- A value that the program reads but never prints is a strong hint of a wrong variable.
- The bug survived because both variables hold values that look fine on their own. Only the comparison showed it.

**Common mistakes.**

- Changing both lines instead of the one that differs.
- Using `%s` for the PIN code in C.
- Typing the label as `Pin:` while fixing.
- A char array too small for a 15-letter city.

**Related problems.** Try `sample-value-hardcoded` (a typed number instead of the variable) and then `missing-newline-two-values` (2 values that land on one line).

**Interview follow-up.** "Your output has 50 lines and line 37 is wrong. How do you find the bug fast?" Find the first line that differs, then find the print that makes that line. Everything before it is already right.

> **Note:** Mistake diary: what happened (WA on line 2), why (the pasted print still used `city`), and what you will check next time (each label is followed by its own variable).

**Find the first line that differs, look inside it, and change only the piece that is wrong.**
