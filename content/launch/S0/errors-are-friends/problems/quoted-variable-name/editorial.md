## Problem

**The Wi-Fi login page of Ganga Hostel must greet each student with one line: `Welcome, <name>!`. The program in the starter runs, but it shows `Welcome, name!` to everyone. We must find the mistake and fix it.**

```text
Input:  Farhan
Output: Welcome, Farhan!
```

The starter is not empty. It runs without any error. It just prints the wrong thing, so the judge says Wrong Answer.

## Understand The Problem

There is no error message to read, so we use the method from the lesson: run, compare, find, fix, run again.

> **Note:** When the output is wrong, do not start changing code at random. First see the wrong output with your own eyes, next to the right one. The bug is almost always visible in that comparison.

**Input.** One line with one word: the student's name. The starter has already read it into the variable `name`.

- Can the name be empty? **No.** It has 1 to 20 letters.
- Can it have spaces or digits? **No.** Only English letters.
- Do we change its case? **No.** We print it exactly as typed.

**Output.** One line, in 3 pieces:

1. The fixed text `Welcome, ` (a comma and one space at the end).
2. The name, unchanged.
3. The mark `!`, with no space before it.

**Run the starter on the sample.** With the input `Farhan`, put the 2 outputs side by side:

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Welcome, Farhan!` | `Welcome, name!` |

Now go character by character. `W`, `e`, `l`, `c`, `o`, `m`, `e`, the comma and the space all match. The first difference is right after the space: the expected line has `F`, the starter has `n`. After that, the starter prints the 4 letters n, a, m, e and then `!`.

So the start and the end are right. Only the middle is wrong. And the middle is not some random text: it is the **name of the variable**, spelled out. That is a strong clue.

```text
RUN the program on the sample input
COMPARE its output with the expected output, character by character
FIND where the wrong characters come from in the code
FIX one thing
RUN again and compare again
```

## Coming Up With The Solution

**Find the line.** The starter has only one print statement, so the bug must be in it. In Python it is `print("Welcome, " + "name" + "!")`. Look at the middle piece: `"name"` has quotes around it.

Quotes change the meaning completely:

- `"name"` with quotes is **text**. The computer prints the 4 letters n, a, m, e, exactly as written.
- `name` without quotes is the **variable**. The computer looks inside it and prints its value, like `Farhan`.

The starter wanted the value but wrote the text. Now let us work out the right output for a few inputs.

**Example 1:** `Farhan` → `Welcome, Farhan!`

Why this example? It is the sample, where we saw the bug. We will run it again after the fix.

**Example 2:** `A` → `Welcome, A!`

Why this example? It is the shortest name allowed. A one-letter name must still sit between `Welcome, ` and `!`.

**Example 3:** `name` → `Welcome, name!`

Why this example? It is a trap. The student's name is the word `name` itself. The buggy starter prints the right answer here, by luck. So one passing test does not prove that a program is right.

**Example 4:** `Subramanyaprasadarao` → `Welcome, Subramanyaprasadarao!`

Why this example? It is the longest name allowed (20 letters). In C the char array must be big enough.

**Observations.**

- The fixed text is right in the starter. We must not touch it.
- The output must change when the input changes. The starter's output never changes. That alone tells you it is not using the input.
- Example 3 shows why the judge runs many tests, not one.

### Brute force

The slow way is to delete the starter and write the program again from scratch: write `Welcome`, then a comma, then a space, then the name, then `!`, then a newline.

```text
DELETE the print statement
WRITE "Welcome"
WRITE ","
WRITE " "
WRITE name
WRITE "!"
WRITE a newline
```

It is correct if you type every piece right. But you have now typed 6 pieces instead of fixing 1, and each one is a new place to slip. You also did not learn the real lesson, which is about quotes.

### Optimal

The targeted fix is one change: remove the 2 quote marks around `name`. Everything else in the line stays as it was.

```text
BEFORE: PRINT "Welcome, " + "name" + "!"
AFTER:  PRINT "Welcome, " + name + "!"
```

In C the same idea looks a little different. The starter has `printf("Welcome, %s!\n", "name")`. The `%s` is filled by whatever comes after the comma, and that is the text `"name"`. The fix is again to remove the quotes, so `%s` is filled by the variable.

**A wrong turn.** In Python some learners remove the quotes and also switch to commas: `print("Welcome,", name, "!")`. Commas in `print` add a space between items, so the output is `Welcome, Farhan !` with a space before `!`. That is a new Wrong Answer. **Lesson: fix the one thing you found, and keep the rest exactly as it was.**

**Another wrong turn.** Others replace `"name"` with `"Farhan"`, the sample's name. Now the sample passes, and the second sample `Pooja` fails. You traded one bug for another.

## Writing The Solution

Before you submit, check:

- Is `name` written **without** quotes in the print?
- Is the fixed text still exactly `Welcome, ` with a capital `W`, one comma and one space?
- Is the `!` right after the name, with no space?
- Did I try a second name, not only the sample?
- In C, does `%s` get the variable `name`, not the text `"name"`?

[[code-tabs]]

> **Note:** In every language, quotes mean "these exact characters". When a program prints the name of a variable instead of its value, look for quotes first.

## Testing / Reflection

Run the fixed program on the sample `Farhan` and compare again.

[[visual:welcome-fix-dry-run]]

| Step | name | line | printed |
|---|---|---|---|
| read | `Farhan` | – | – |
| build | `Farhan` | `Welcome, Farhan!` | – |
| print | `Farhan` | `Welcome, Farhan!` | `Welcome, Farhan!` |

The printed line now equals the expected line, character by character. Then run it once more with `Pooja`. You get `Welcome, Pooja!`, so the output changes with the input, as it should.

**What is the time complexity?** O(L), where L is the length of the name (at most 20). We print each character once.

**What is the space complexity?** O(L) for the joined line. Printing the 3 pieces one by one needs no extra space.

**Interesting observations.**

- The buggy output did not change with the input. "Same output for every input" is a quick sign that the input is not used.
- The bug was 2 characters long: a pair of quotes. Small bugs can give fully wrong output.
- Example 3 passed with the buggy code. Always test with more than one input.

**Common mistakes.**

- Writing `"name"` in quotes when you mean the variable.
- Switching to commas in Python `print` and getting a space before `!`.
- Typing the sample's name into the code.
- Changing `Welcome` to `welcome` while fixing.

**Related problems.** Try `greeting-lines-swapped` (right lines, wrong order) and then `sample-value-hardcoded` (a sample number typed into the code).

**Interview follow-up.** "How would you show the bug to a teammate?" Show one input where the output is wrong (`Farhan`), and one where it looks right only by luck (`name`). The pair explains the bug better than any long message.

> **Note:** Mistake diary: what happened (WA, same line for every student), why (the variable was in quotes, so it became text), and what you will check next time (no quotes around a variable you want to print).

**A variable in quotes is just text: to print the value, write the variable's name without quotes.**
