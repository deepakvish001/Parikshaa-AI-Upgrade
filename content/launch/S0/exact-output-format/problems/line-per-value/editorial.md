## Problem

**Sakina types 3 fruit names on one line. Her juice-corner screen shows a board of 4 lines: each name on its own line, and then all 3 names on one line with single spaces between them.**

```text
Input:  Mango Papaya Chikoo
Output:
Mango
Papaya
Chikoo
Mango Papaya Chikoo
```

The same 3 words appear 2 times, in 2 shapes. The first shape is a list. The second shape is a sentence.

## Understand The Problem

This problem is about newlines. You must know exactly where each line ends, and you must not add a line that is not asked for.

> **Note:** Our judge forgives extra newlines at the very **end** of the output. It does **not** forgive a blank line in the **middle**. A blank line between the list and line 4 makes the output 5 lines long, and that is a Wrong Answer.

**Input.** One line with 3 words. The starter has already read them into `f1`, `f2` and `f3`.

- Can a name have only 1 letter? **Yes.** Each name has 1 to 12 letters.
- Can the case be unusual, like `kela` or `AMROOD`? **Yes.** We print every name exactly as typed.
- Can 2 names be the same? **Yes.** We still print all 3.

**Output.** 4 lines:

1. `f1`, then a newline.
2. `f2`, then a newline.
3. `f3`, then a newline.
4. `f1`, one space, `f2`, one space, `f3`, then a newline.

Count them: 4 lines, 4 newlines, 2 spaces. No line is empty.

**Process.** None. We print the same 3 values in 2 shapes.

Here is the shape of the solution:

```text
READ f1, f2, f3                 (already done by the starter)
PRINT f1, newline
PRINT f2, newline
PRINT f3, newline
PRINT f1, " ", f2, " ", f3, newline
```

## Coming Up With The Solution

Let us try a few inputs by hand.

**Example 1:** `Mango Papaya Chikoo` → 4 lines: `Mango`, `Papaya`, `Chikoo`, `Mango Papaya Chikoo`

Why this example? It is the sample. It shows both parts of the board and the fact that line 4 comes right after line 3.

**Example 2:** `A B C` → `A`, `B`, `C`, `A B C`

Why this example? The names are as short as allowed. If the spaces on line 4 are missing, you get `ABC`, and if a newline is missing, you get `AB` or worse. Short names make every mistake easy to see.

**Example 3:** `Anar kela AMROOD` → `Anar`, `kela`, `AMROOD`, `Anar kela AMROOD`

Why this example? It checks the case rule. We must not change `kela` to `Kela` or `AMROOD` to `Amrood`, on any line.

**Example 4:** `Aam Aam Aam` → `Aam`, `Aam`, `Aam`, `Aam Aam Aam`

Why this example? The names repeat. A program must still print 4 lines. Nothing is skipped because it looks the same.

We will follow Example 1 in the dry run.

**Observations.**

- Lines 1 to 3 each hold one value. Line 4 holds all 3 values.
- The only spaces in the whole output are the 2 spaces on line 4.
- There are exactly 4 newlines: one at the end of each line, and no others.

### Brute force

A slow and literal way is to build the whole board as one long text, letter by letter, and write it once at the end.

```text
board ← empty
FOR each word w in [f1, f2, f3]:
    FOR each letter c in w: board ← board + c
    board ← board + newline
board ← board + f1 + " " + f2 + " " + f3 + newline
WRITE board
```

This is correct. Building the text yourself makes you place every newline by hand, so you see that there are 4 of them. But it is much more work than the problem needs.

### Optimal

Use one print per line. In C++ send each name and `"\n"` to `cout`. In Java use `System.out.println`, which prints the value and then a newline. Then print line 4 with spaces between the names.

```text
PRINT f1 + newline
PRINT f2 + newline
PRINT f3 + newline
PRINT f1 + " " + f2 + " " + f3 + newline
```

**A wrong turn.** In Java, a learner writes `System.out.print(f1)` for the list. `print` does not add a newline. The output becomes `MangoPapayaChikooMango Papaya Chikoo` on one line. **Lesson: in Java, `println` ends the line and `print` does not. For a list, each value needs `println`.**

**Another wrong turn.** Some learners add `cout << "\n"` between the list and line 4 "so it looks neater". The screen shows a gap, and the judge sees 5 lines where 4 were expected. Never add blank lines that the statement does not show.

**A third wrong turn.** On line 4, `f1 + f2 + f3` prints `MangoPapayaChikoo`. Strings joined with `+` do not get spaces for free.

## Writing The Solution

Check these before you submit:

- Do I print exactly 4 lines?
- Is there a newline after `f1`, `f2` and `f3` in the list?
- Is there no blank line between line 3 and line 4?
- Does line 4 have exactly one space between each 2 names?
- Did I keep every name's case as typed?

[[code-tabs]]

> **Note:** In C, one `printf` can print many lines. `"%s\n%s\n%s\n"` prints 3 lines, because each `\n` inside the text ends a line. Count the `\n` marks to count the lines.

## Testing / Reflection

Let us dry-run the code on the sample `Mango Papaya Chikoo`.

[[visual:fruit-board-dry-run]]

| Step | printed so far | lines |
|---|---|---|
| read | – | 0 |
| first | `Mango` | 1 |
| list-done | `Mango`, `Papaya`, `Chikoo` | 3 |
| print | `Mango`, `Papaya`, `Chikoo`, `Mango Papaya Chikoo` | 4 |

**What is the time complexity?** O(L), where L is the total length of the 3 names (at most 36 letters). Each letter is printed 2 times, once in the list and once on line 4.

**What is the space complexity?** O(1) extra if you print each piece directly. Joining line 4 into one string takes O(L).

**Interesting observations.**

- One input can be printed in many shapes. The values are the same; only the separators change. Here the separator is a newline in the list and a space on line 4.
- `println` in Java and `"\n"` in C++ do the same job. Know which one your language uses, and never mix up `print` and `println`.
- A blank line is a newline with nothing before it. It is easy to add by mistake, and it is never ignored in the middle of the output.

**Common mistakes.**

- Java `print` instead of `println`, so the lines stick together.
- An extra blank line between the 2 parts.
- No spaces on line 4.
- Changing the case of a name.

**Related problems.** Go back to `marks-on-one-line` for values on one line. Then try `blank-line-letter`, where a blank line **is** part of the expected output and must be printed.

**Interview follow-up.** What if the board should show the list in reverse order, but keep line 4 in the typed order? Only the order of the first 3 prints changes: `f3`, `f2`, `f1`. Reading the format carefully is still the whole job.

> **Note:** After you run, select the output with your mouse. Count the lines and look for a gap. A blank line is easy to miss when you only glance at the screen.

**One print per line, a newline at the end of each line, and no line the statement did not ask for.**
