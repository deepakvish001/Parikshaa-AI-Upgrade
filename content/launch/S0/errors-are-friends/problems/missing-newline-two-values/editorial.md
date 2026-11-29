## Problem

**After every over of a school cricket match, the scorer's app must print 2 lines: `Runs: <runs>` and then `Balls: <balls>`. The program in the starter runs, but both values come out on one line. We must find the mistake and fix it.**

```text
Input:  120 80
Output: Runs: 120
        Balls: 80
```

The starter prints every right word and every right number. Something you cannot see is missing.

## Understand The Problem

The judge said Wrong Answer, so there is no message to read. We use the method from the lesson: run on the sample, compare line by line, find the line, fix one thing, run again.

> **Note:** A newline is a character, just like a letter or a comma. You cannot see it on the screen, but the judge sees it. A missing newline is as wrong as a missing word.

**Input.** One line with 2 whole numbers. The starter has already read them:

- `runs` is from 0 to 400. It can be 0, before the first run is scored.
- `balls` is from 1 to 300.
- Are they on one line? **Yes**, separated by a space. Reading them is already done, so this does not matter for the fix.

**Output.** 2 lines:

1. `Runs: ` (a colon and one space) and then `runs`.
2. `Balls: ` (a colon and one space) and then `balls`.

**Run the starter on the sample.** With the input `120 80`, put the outputs side by side. The starter's output has only 1 line, so its line 2 is empty:

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Runs: 120` | `Runs: 120Balls: 80` |
| 2 | `Balls: 80` | – |

First count the lines: 2 expected, 1 printed. Then go along line 1 character by character. `Runs: 120` matches. Right after `120`, the expected line **ends**. The starter keeps going with `Balls: 80`. So the 2 lines are glued together, and the glue point is between `120` and `Balls`.

```text
RUN the program on the sample input
COUNT the lines: expected 2, printed 1
COMPARE line 1 character by character
FIND the glue point: right after the runs
FIX the print that should end there, and RUN again
```

## Coming Up With The Solution

**Find the line.** Line 2 starts where line 1 ends, so line 1 never ended. Which print makes line 1? The first one. Each language shows the same bug in its own way:

- C++: `cout << "Runs: " << runs;` has no `"\n"` at the end.
- C: `printf("Runs: %d", runs);` has no `\n` inside the format.
- Java: `System.out.print` prints without ending the line. `System.out.println` ends it.
- Python: `print(..., end="")` tells Python **not** to end the line.
- JavaScript: `process.stdout.write` does not end the line. `console.log` does.

The second print is fine in every language: it ends its line. Now let us work out the right output for a few inputs.

**Example 1:** `120 80` → `Runs: 120`, then `Balls: 80`

Why this example? It is the sample, where we saw the glued line. We will run it again after the fix.

**Example 2:** `0 1` → `Runs: 0`, then `Balls: 1`

Why this example? It has the smallest values. A score of 0 runs must still be printed as `Runs: 0`, not left out.

**Example 3:** `400 300` → `Runs: 400`, then `Balls: 300`

Why this example? It has the largest values. With the bug, the glued line would be `Runs: 400Balls: 300`, the longest wrong line.

**Example 4:** `50 50` → `Runs: 50`, then `Balls: 50`

Why this example? Both values are the same. It checks that each label still gets its own variable while we fix the newline.

**Observations.**

- The words and numbers are right in every example. Only the line break is missing.
- The glue point is always right after the runs. So the fix belongs at the end of the first print.
- Nothing about the numbers matters for this bug. Any input shows it.

### Brute force

The slow way is to delete the starter and write the program again from scratch: build the whole scoreboard as one text, `Runs: `, the runs, a newline, `Balls: `, the balls, a newline, and print it.

```text
DELETE both print statements
BUILD "Runs: " + runs + newline + "Balls: " + balls + newline
PRINT the whole text
```

It works. But the starter's second print was already right, and both labels were already right. Throwing them away and retyping them is extra work, and a retyped label like `balls:` with a small b is a new Wrong Answer.

### Optimal

The targeted fix is one change at the end of the first print: make it end its line. Nothing else moves.

```text
BEFORE: PRINT "Runs: " + runs     (line is not ended)
AFTER:  PRINT "Runs: " + runs     (line is ended with a newline)
        PRINT "Balls: " + balls   (not touched)
```

In C++ add `<< "\n"`. In C add `\n` inside the format. In Java change `print` to `println`. In Python remove `end=""`. In JavaScript use `console.log`.

**A wrong turn.** Some learners see the values stuck together and add a space instead: `cout << "Runs: " << runs << " ";`. Now the screen shows `Runs: 120 Balls: 80`, which looks neater, but it is still 1 line. The judge wants 2 lines. **Lesson: a space and a newline are different characters. Use the one the output asks for.**

**Another wrong turn.** Others add the newline, but at the start: `print("\nRuns: " + str(runs), end="")` in Python. Now the output begins with an empty line, and the runs and balls are still glued. The newline must come **after** `runs`, at the glue point you found.

## Writing The Solution

Before you submit, check:

- Does the first print end its line, in the way your language does it?
- Did I add a newline, not a space?
- Is the newline at the end of line 1, not at its start?
- Are the labels exactly `Runs: ` and `Balls: `, each with a capital letter and one space after the colon?
- Did I count the lines of my output: exactly 2?

[[code-tabs]]

> **Note:** When you compare outputs, count the lines first. If the count is wrong, look for a missing or extra newline before you look at anything else.

## Testing / Reflection

Run the fixed program on the sample `120 80`.

[[visual:score-fix-dry-run]]

| Step | runs | balls | printed so far |
|---|---|---|---|
| read | 120 | 80 | – |
| first | 120 | 80 | `Runs: 120`, then a newline |
| second | 120 | 80 | `Runs: 120`, `Balls: 80` |

Compare again. Line count: 2 and 2. Line 1 is `Runs: 120` in both. Line 2 is `Balls: 80` in both. Then run the second sample, `37 25`, to check it once more.

**What is the time complexity?** O(1). We print 2 short lines, and each number has at most 3 digits.

**What is the space complexity?** O(1). We keep only 2 numbers.

**Interesting observations.**

- The bug was 1 invisible character. The comparison table made it visible by showing where the line should have ended.
- Different languages hide the newline in different places: `\n`, `println`, `end`. Learn where it lives in the language you use.
- The glue point told us exactly which print to fix.

**Common mistakes.**

- Using `print` instead of `println` in Java.
- Adding a space instead of a newline.
- Putting the newline at the start of a line instead of at its end.
- Leaving `end=""` in a Python print.

**Related problems.** Go back to `wrong-variable-printed` (a line prints the wrong variable), then try `prompt-text-removed` (an extra line that the judge does not want).

**Interview follow-up.** "Your output looks right on the screen but the judge says Wrong Answer. What could be invisible?" A missing newline, an extra newline, or extra spaces. Count the lines and compare the ends of lines carefully.

> **Note:** Mistake diary: what happened (WA, 1 line instead of 2), why (the first print did not end its line), and what you will check next time (count the lines, and check how each print ends).

**A newline is a real character: count your lines, and end each line exactly where the output says.**
