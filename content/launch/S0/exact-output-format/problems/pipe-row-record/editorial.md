## Problem

**Gupta Sir shows each quiz result on the hall screen as a small text table. Print the fixed header `| Roll | Name | Marks |` and one row made the same way, with exactly one space on each side of every value.**

```text
Input:  7 Ravi 88
Output: | Roll | Name | Marks |
        | 7 | Ravi | 88 |
```

The pipes and the spaces are what make it a table. Every one of them counts.

## Understand The Problem

In the earlier problems a separator was one character. Here the separator between two values is 3 characters: a space, a pipe and a space. And the line also has a pipe at each end.

> **Note:** Read ` | ` as one unit: space, pipe, space. The row is then easy to say out loud: pipe-space, roll, space-pipe-space, name, space-pipe-space, marks, space-pipe.

**Input.** One line: the roll number, the name and the marks. The starter has already read them into `roll`, `name` and `marks`.

- How big is the roll? From 1 to 999, so 1 to 3 digits.
- Can the marks be 0? **Yes.** Marks go from 0 to 100, and 0 is printed as `0`.
- Can the name have a space? **No.** It is one word of 1 to 15 letters.

**Output.** Exactly 2 lines.

1. The header. It never changes: `| Roll | Name | Marks |`.
2. The row: `| `, the roll, ` | `, the name, ` | `, the marks, ` |`.

Count the characters of the header to see the rule. It starts with `|` and a space. After each word comes a space and a `|`. So each word has exactly one space on its left and one on its right. The row follows the same rule.

There is no space before the first pipe. Also, the line ends with the last pipe. The judge would forgive a space after it, but do not depend on that.

**Process.** None. We join fixed pieces and variables in the right order.

A first plan:

```text
READ roll, name, marks          (already done by the starter)
PRINT "| Roll | Name | Marks |"
PRINT "| " + roll + " | " + name + " | " + marks + " |"
```

## Coming Up With The Solution

**Example 1:** `7 Ravi 88` → `| 7 | Ravi | 88 |`

Why this example? It is the first sample. Short values make every space easy to count.

**Example 2:** `142 Shabnam 100` → `| 142 | Shabnam | 100 |`

Why this example? Longer values make the row longer than the header in some columns. We do **not** add spaces to make the columns line up. The rule is one space on each side, whatever the value.

**Example 3:** `1 A 0` → `| 1 | A | 0 |`

Why this example? The smallest values, and marks of 0. Some beginners think 0 means "nothing to print". It is a real value and must appear.

**Example 4:** `5 Name 50` → `| 5 | Name | 50 |`

Why this example? The name equals a header word. It shows that the header is fixed text and the row comes from the variables.

We follow Example 1 in the dry run.

**Observations.**

- The header and the row are built by the same rule. Only the cells differ.
- Each line has 4 pipes: one at the start, one at the end, and 2 between the 3 columns.
- Each line has 6 spaces, 2 for each cell.

### Brute force

Treat each line as 3 cells. Start the line with `|`. Then for every cell, add a space, the cell, a space and `|`. Do it for the header cells and then for the row cells.

```text
FOR each cells in [["Roll","Name","Marks"], [roll, name, marks]]:
    line ← "|"
    FOR each cell in cells:
        line ← line + " " + cell + " " + "|"
    PRINT line
```

This builds the header with the same code as the row, so you cannot get the two out of step. It is a neat idea for wide tables. For one fixed header and one row, it is more than we need.

### Optimal

Print the header as one fixed string. Then print the row in one line by joining 7 pieces. In C: `printf("| %d | %s | %d |\n", roll, name, marks);`. In C++ use `<<` for each piece. In Java use `+` inside `System.out.println`.

```text
PRINT "| Roll | Name | Marks |"
PRINT "| " + roll + " | " + name + " | " + marks + " |"
```

**A wrong turn.** In Python, you may write `print("| ", roll, " | ", name, " | ", marks, " |")`. It looks right, because each string already has its spaces. But `print` with commas also puts **its own** space between items. So every gap gets 2 spaces: `|  7  |  Ravi  |  88  |`. The judge says Wrong Answer. **Lesson: when the spaces matter, join the pieces yourself, or use `sep=""` in Python.**

**Another wrong turn.** Some people stop after the marks and forget the closing ` |`. The row then has 3 pipes, not 4. On the hall screen, the table breaks. On the judge, the line is shorter than expected.

> **Note:** Copying the header by hand is a common place for a tiny typo, like `Marks|` without the space. Copy it straight from the statement, then count: 4 pipes and 6 spaces.

## Writing The Solution

Checklist before you submit:

- Does the header have 4 pipes and exactly 6 spaces?
- Does the row start with `| ` and end with ` |`?
- Is there exactly one space on each side of `roll`, `name` and `marks`?
- In Python, did I avoid `print(a, b, c)` with commas, or set `sep=""`?
- Do marks of 0 print as `0`?

[[code-tabs]]

> **Note:** `printf` and `+` let you see the whole line in one place. That makes spaces much easier to check than many small prints spread over several lines.

## Testing / Reflection

Let us dry-run the code on the sample `7 Ravi 88`.

[[visual:pipe-dry-run]]

| Step | roll | name | marks | what happens |
|---|---|---|---|---|
| read | 7 | `Ravi` | 88 | values are in the variables |
| header | 7 | `Ravi` | 88 | the fixed header is ready |
| row | 7 | `Ravi` | 88 | the row is built with 4 pipes |
| print | 7 | `Ravi` | 88 | header, then row, are printed |

**What is the time complexity?** O(L), where L is the length of the name (at most 15). The roll and the marks have at most 3 digits each.

**What is the space complexity?** O(L) for the row string, or O(1) extra if you print the pieces directly.

**Interesting observations.**

- A table in plain text is only characters: pipes, spaces and values. No magic, just exact output.
- The space next to the pipe is what makes the table readable to people. The judge reads it as one more character.
- Writing the header and the row with the same rule, as the brute force does, is how real report programs avoid mismatched columns.

**Common mistakes.**

- No spaces next to the pipes.
- 2 spaces in a gap, often from Python's `print` with commas.
- The closing pipe missing.
- A typo in the header, like `Marks|`.
- Adding spaces to "line up" the row under the header.

**Related problems.** Compare with `tab-separated-bill`, where a single tab is the separator. Then try `receipt-box`, which mixes pipes, dashes, tabs and quotes in one output.

**Interview follow-up.** What if the columns had to line up, with the name always 15 characters wide? Then you would pad the name with spaces to a fixed width. That is a format rule too, and you will meet width formatting in S1.

**Spaces inside a line are part of the answer: one on each side, every time.**
