## Problem

**A quiz scoreboard shows Tagore House's score before and after a recheck. Use one variable `score`: give it the old score and print `Before: <old>`, then give it the new score and print `After: <new>`.**

```text
Input:  40 55
Output: Before: 40
        After: 55
```

The same box `score` is printed twice. In between, it gets a new value.

## Understand The Problem

The output is easy to get right by luck. The point of this problem is to see one box change its value over time, and to print it at the right moments.

**Input.** One line with two whole numbers. The starter has already read them into `oldScore` and `newScore`.

- Can a score be 0? **Yes.** Scores are from 0 to 1000.
- Can the new score be smaller than the old one? **Yes.** A recheck can take marks away.
- Can the two scores be equal? **Yes.** Then both lines show the same number.
- Does `int` hold them? **Yes.** 1000 is tiny next to 2147483647.

**Output.** Exactly 2 lines:

1. The word `Before`, a colon, one space, the old score.
2. The word `After`, a colon, one space, the new score.

**Process.** One variable, two values, in a fixed order:

```text
score ← oldScore
PRINT "Before: ", score
score ← newScore
PRINT "After: ", score
```

> **Note:** Read `=` as "becomes". `score = newScore` means "score becomes the new score". It is not a question and not a maths equation. After that line, the box has forgotten its old value.

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `40 55` → `Before: 40` and `After: 55`

Why this example? It is the sample. The score goes up, and each line shows a different number.

**Example 2:** `70 65` → `Before: 70` and `After: 65`

Why this example? The score goes down. Nothing in our code compares the two numbers, so a drop works exactly like a rise.

**Example 3:** `25 25` → `Before: 25` and `After: 25`

Why this example? The score does not change. Both lines show 25. A wrong program can pass this one by luck, so it is not enough to test only equal scores.

**Example 4:** `30 80` → `Before: 30` and `After: 80`

Why this example? It is our anti test. Two common mistakes, shown below, both give a different output here.

We will follow Example 1 in the dry run, because it is the sample you can see.

**Observations.**

- A variable can be printed, changed, and printed again. Each print shows the value **at that moment**.
- The two input variables never change. Only `score` changes.
- The type is written once. In C++ and Java the first line is `int score = oldScore;`, and the later line is just `score = newScore;`.

### Brute force

The most direct way skips the `score` box. It prints the old score from `oldScore` and the new score from `newScore`.

```text
PRINT "Before: ", oldScore
PRINT "After: ", newScore
```

This gives the right output. But it skips the idea the problem wants you to practise: one box whose value changes. Real programs work like that all the time. A running total, a player's lives, a bank balance: each one is a single variable that is updated again and again, not a new variable for every value.

### Optimal

Use one box and follow the order of events in the story: set, show, change, show.

```text
score ← oldScore      (score is 40)
PRINT "Before: ", score
score ← newScore      (score is 55)
PRINT "After: ", score
```

**A wrong turn.** Some learners write both assignments first and both prints after:

```text
score ← oldScore
score ← newScore
PRINT "Before: ", score
PRINT "After: ", score
```

With `30 80` this prints `Before: 80` and `After: 80`. The second assignment ran before the first print, so the 30 was already gone. **Lesson: a print shows the value at the moment it runs, not the value the box had earlier.** Put each print right after the value it needs.

**Another wrong turn.** In Java, `System.out.print` does not end the line, but `System.out.println` does. If you use `print` for the first line, the output becomes `Before: 30 After: 80` on one line. The numbers are right, but the judge sees 1 line instead of 2 and says Wrong Answer.

> **Note:** In C++, `int score = oldScore;` makes the box. Writing `int score = newScore;` later in the same block is a compile error, because the box already exists. The second time, leave out `int`.

## Writing The Solution

If the order of events is clear, the code is 4 lines. Check these before you submit:

- Does `score` get `oldScore` before the first print?
- Is the first print before `score = newScore`?
- Are the labels exactly `Before: ` and `After: `, with a capital letter, a colon and one space?
- Does each line end with a new line (`"\n"`, `endl`, `println`)?
- Did I write the type of `score` only once?

[[code-tabs]]

> **Note:** In Python, `print("Before:", score)` puts one space between its two items for you. So you do not add a space after the colon there. In C++ and Java you write the space yourself, inside `"Before: "`.

## Testing / Reflection

Let us dry-run the code on the sample `40 55`.

[[visual:score-update-dry-run]]

| Step | oldScore | newScore | score | printed |
|---|---|---|---|---|
| read | 40 | 55 | – | – |
| `score = oldScore` | 40 | 55 | 40 | – |
| print | 40 | 55 | 40 | `Before: 40` |
| `score = newScore` | 40 | 55 | 55 | `Before: 40` |
| print | 40 | 55 | 55 | `Before: 40`, `After: 55` |

Look at the fourth row. `score` has already forgotten 40, but the screen still shows `Before: 40`. Printed output is a record of the past. The box only knows the present.

**What is the time complexity?** O(1). There are 2 assignments and 2 prints, whatever the scores are.

**What is the space complexity?** O(1). One extra box, `score`.

**Interesting observations.**

- Equal scores hide the "assign too early" bug. That is why the tests include many scores that differ.
- The two inputs stay as they were. If a later line needs the old score again, `oldScore` still has it.
- This "set, use, update, use" rhythm is the heart of every loop you will write in the next modules.

**Common mistakes.**

- Changing `score` before the first print, so both lines show the new score.
- Using Java `print` instead of `println`, which joins the 2 lines.
- Missing colon, or no space after it (`Before:40`).
- Writing `int` again before the second assignment in C++ or Java.

**Related problems.** Go back to `swap-bench-partners` if you skipped it (two boxes and a temp). Then try `char-grade-card`, where the box holds one character instead of a number.

**Interview follow-up.** What if the board also had to show how many marks changed? You would need the difference of the old and the new score. Subtraction comes in the next chapter on operators. The key point is already here: once `score` holds the new value, it cannot give you the old one, so you would use `oldScore`, which never changed.

> **Note:** When a test fails, add one print after each assignment and watch the value change. Then remove those extra prints before you submit.

**A variable is a box for now, not forever: print it at the moment it holds the value you want.**
