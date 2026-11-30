## Problem

**The door screen at Vidya Coaching Centre must greet each student with 2 lines: `Good morning, <name>` and then `Your class starts at 9`. The program in the starter runs, but it prints the 2 lines in the wrong order. We must find the mistake and fix it.**

```text
Input:  Tanvi
Output: Good morning, Tanvi
        Your class starts at 9
```

This time we do not start from an empty file. The code is already written. Our job is to be a detective.

## Understand The Problem

A Wrong Answer gives no error message. The program compiled, it ran, and it finished. It just printed something different from what the judge wanted. So we cannot read a message to find the bug. We have to **compare**.

> **Note:** A Wrong Answer is not a failure. It is information. The judge is telling you, "your output and my output are not the same". Your first job is to find exactly where they differ.

**Input.** One line with one word: the student's name. The starter has already read it into the variable `name`.

- Can the name be empty? **No.** It has 1 to 20 letters.
- Can it have spaces or digits? **No.** Only English letters.
- Do we change its case? **No.** We print it exactly as typed.

**Output.** 2 lines, in this order:

1. `Good morning, ` and then the name.
2. `Your class starts at 9`, the same for every student.

**Step 1 of the method: run the starter on the sample.** Press Run with the input `Tanvi`. Now put its output next to the expected output, one line per row:

| Line | Expected | Starter prints |
|---|---|---|
| 1 | `Good morning, Tanvi` | `Your class starts at 9` |
| 2 | `Your class starts at 9` | `Good morning, Tanvi` |

Read the table slowly. Line 1 is wrong. Line 2 is also wrong. But look closer: the words in the starter's line 1 are the words that should be on line 2, and its line 2 is the expected line 1. Nothing is missing. Nothing is misspelled. **The 2 lines are swapped.**

Here is the method we will use for every "fix the bug" problem in this chapter:

```text
RUN the program on the sample input
COMPARE its output with the expected output, line by line
FIND the first line that differs, and say why in one sentence
FIX one thing in the code
RUN again and compare again
```

## Coming Up With The Solution

Before we touch the code, let us work out the right output for a few inputs by hand. These are also the inputs we will use to test the fix.

**Example 1:** `Tanvi` → `Good morning, Tanvi`, then `Your class starts at 9`

Why this example? It is the sample. It is where we caught the bug, and we will run it again after the fix.

**Example 2:** `A` → `Good morning, A`, then `Your class starts at 9`

Why this example? It is the shortest name allowed. The fix must not depend on the length of the name.

**Example 3:** `aDiTi` → `Good morning, aDiTi`, then `Your class starts at 9`

Why this example? It checks the case rule. While fixing the order, we must not start "fixing" the name too.

**Example 4:** `Lakshminarayanaswamy` → `Good morning, Lakshminarayanaswamy`, then `Your class starts at 9`

Why this example? It is the longest name allowed (20 letters). In C the char array must hold all 20 letters and the end marker.

**Observations.**

- In every example the 2 lines are the same as the starter's 2 lines. Only their order changes.
- Line 2 never depends on the input. Line 1 is the only line that uses `name`.
- So the bug is not in the text of any line. It is in **where** each print statement sits.

**Find the line.** The starter has 2 print statements. A program runs from top to bottom, so whatever is printed first becomes line 1 of the output. In the starter, the class line is printed first. That one fact explains the whole table.

### Brute force

The slow way is to delete the starter and write the whole program again from scratch. You type `Good morning, `, the name, a newline, then the class line and a newline, and print it.

```text
DELETE all the code below the input
TYPE line 1 again from the statement
TYPE line 2 again from the statement
PRINT both, in order
```

This can work. But it has 2 real costs. First, every character you retype is a new chance for a new mistake. A very common one is `Good Morning` with a capital M, which is a Wrong Answer of its own. Second, you never learn what the bug was, so you will make it again next week.

### Optimal

The targeted fix is one change: swap the 2 print statements. The text inside them was already right, so we do not retype anything. We only move the greeting print above the class print.

```text
PRINT "Good morning, " + name      (moved up)
PRINT "Your class starts at 9"     (moved down)
```

**A wrong turn.** Some learners see "the order is wrong" and try to fix it by joining everything into one print: `"Good morning, " + name + " Your class starts at 9"`. The order is now right, but the output has 1 line instead of 2. The judge compares line by line, so this is still a Wrong Answer. **Lesson: fix the bug you found, not a new shape of output.**

**Another wrong turn.** Others change the case of the name "to be safe", like `tanvi` or `TANVI`. The statement says to keep the name as typed. A fix must not change anything that was already right.

## Writing The Solution

The fixed code is the starter with 2 lines swapped. Before you submit, check:

- Is the line with `name` printed first, and the class line second?
- Did I keep the exact text: `Good morning, ` with a small `m`, one comma, one space?
- Did I keep `Your class starts at 9` exactly, with a capital `Y` only?
- Does each print end with a newline, so there are 2 lines and not 1?
- Did I print nothing else, like a debug line on the normal output?

[[code-tabs]]

> **Note:** Compare the fixed code with the starter. Only the order of 2 lines changed. A good fix is usually small. If your fix touches many lines, stop and ask whether you really found the bug.

## Testing / Reflection

The last step of the method is to run again. Here is the fixed program on the sample `Tanvi`.

[[visual:greeting-fix-dry-run]]

| Step | name | line | printed so far |
|---|---|---|---|
| read | `Tanvi` | – | – |
| build | `Tanvi` | `Good morning, Tanvi` | – |
| first | `Tanvi` | `Good morning, Tanvi` | line 1 |
| second | `Tanvi` | `Good morning, Tanvi` | line 1, line 2 |

Now compare again, line by line. Line 1 is `Good morning, Tanvi` in both columns. Line 2 is `Your class starts at 9` in both. The outputs match, so we can submit.

**What is the time complexity?** O(L), where L is the length of the name (at most 20). We print the name once and a fixed line once.

**What is the space complexity?** O(L) for the joined line 1. Printing the pieces one after another needs no extra space.

**Interesting observations.**

- The order of print statements is the order of lines in the output. The computer never rearranges them for you.
- A swap bug fails even the sample, so the very first run already shows it. That is lucky: some bugs only show on hidden tests.
- The comparison table did the real work. Once we saw that nothing was missing and nothing was misspelled, only one explanation was left.

**Common mistakes.**

- Retyping the lines and adding a new typo, like `Good Morning` or `Good morning,Tanvi`.
- Joining both lines into one.
- Changing the case of the name.
- Leaving a debug print in the normal output.

**Related problems.** Next try `quoted-variable-name` (the program prints a word instead of a variable), then `wrong-variable-printed` (a line prints the wrong variable).

**Interview follow-up.** "Your program passes the sample but fails a hidden test. What do you do?" Make your own small input, work out the expected output by hand, and run the same compare table on it. The method does not change.

> **Note:** Write this one in your mistake diary: what happened (WA), why (the print statements were in the wrong order), and what you will check next time (read the output top to bottom against the statement).

**Run, compare line by line, find the line, fix one thing, run again: this is how every Wrong Answer is solved.**
