## Problem

**Mrs. Dubey's result letter has 5 lines: a greeting with the student's name, an empty line, one sentence, another empty line, and the word `Principal`. The name is already read. Print the letter exactly.**

```text
Input:  Ritika
Output:
Dear Ritika,

Your result is ready.

Principal
```

The 2 empty lines are part of the answer. They are not decoration.

## Understand The Problem

Most beginners count the lines they can see. Here, 2 of the 5 lines have nothing on them, and they still count.

> **Note:** An empty line is a newline with nothing before it. It has 0 characters, then a newline. The judge sees it as a real line, and it checks that it is in the right place.

**Input.** One word: the student's name, 1 to 20 English letters. The starter has already read it into `name`.

- Can the name be in any case? **Yes.** We print it as typed.
- Can it have a space? **No.** It is one word.

**Output.** Let us number every line, including the empty ones:

| Line | What is on it |
|---|---|
| 1 | `Dear `, the name, a comma |
| 2 | nothing |
| 3 | `Your result is ready.` |
| 4 | nothing |
| 5 | `Principal` |

Look closely at line 1. There is one space after `Dear`, then the name, then the comma right after the name. There is no space before the comma. Line 3 ends with a full stop.

**Process.** No calculation. We print 5 lines in order. Lines 2 and 4 are only a newline.

A first plan:

```text
READ name                     (already done by the starter)
PRINT "Dear " + name + ","
PRINT an empty line
PRINT "Your result is ready."
PRINT an empty line
PRINT "Principal"
```

## Coming Up With The Solution

**Example 1:** `Ritika` → `Dear Ritika,`, empty, `Your result is ready.`, empty, `Principal`

Why this example? It is the sample, and it shows all 5 lines with both gaps.

**Example 2:** `A` → `Dear A,` and the same 4 lines after it

Why this example? The shortest name. The comma still comes right after the name, so line 1 is `Dear A,`.

**Example 3:** `Principal` → `Dear Principal,` … `Principal`

Why this example? The name is the same as the last line. It proves that line 5 is fixed text and has nothing to do with the input.

**Example 4:** a wrong output with 4 lines: `Dear Ritika,`, empty, `Your result is ready.`, `Principal`

Why this example? It is what you get if you forget the second gap. On a quick look it seems fine, but line 4 should be empty and here it is `Principal`. The judge finds it at once.

We will use Example 1 for the dry run.

**Observations.**

- 3 lines have text and 2 lines are empty. In all, we need 5 newlines.
- The only line that uses the input is line 1.
- An extra empty line is as wrong as a missing one. The count must be exact.

### Brute force

Keep the letter as a list of 5 strings. Use the empty string `""` for each empty line. Then go through the list and print each string followed by a newline.

```text
lines ← ["Dear " + name + ",", "", "Your result is ready.", "", "Principal"]
FOR each line in lines:
    WRITE line
    WRITE newline
```

This is a good way to see the letter as data: 5 items, 2 of them empty. It is a little longer than we need, but it makes the count of lines very clear.

### Optimal

Write 5 print statements in order. In C++, an empty line is `cout << "\n";`. In Java it is `System.out.println();` with nothing inside. In C it is `printf("\n");`.

```text
PRINT "Dear " + name + ","
PRINT ""
PRINT "Your result is ready."
PRINT ""
PRINT "Principal"
```

**A wrong turn.** In Java, someone wants a gap after the greeting and writes `System.out.println("Dear " + name + ",\n");`. Then, to be safe, they also write `System.out.println();`. But `println` already ends the line. The `\n` inside the text makes one empty line, and the empty `println()` makes a second one. Now there are 2 empty lines in the first gap, and the judge says Wrong Answer. **Lesson: in Java, use either `println` or `\n` for a line end, not both.**

**Another wrong turn.** In Python, `print("Dear", name, ",")` puts a space between every pair of items. The output is `Dear Ritika ,`, with a space before the comma. Join the pieces yourself with `+`, so that you decide every space.

> **Note:** "No space at the end of a line" is often forgiven by judges. A missing or extra empty line in the middle is never forgiven, because it moves every line after it.

## Writing The Solution

Checklist before you submit:

- Did I print exactly 5 lines, and are lines 2 and 4 empty?
- Is there one space after `Dear` and no space before the comma?
- Does line 3 end with a full stop?
- In Java, did I avoid putting `\n` inside `println`?
- Did I use `name` and not the sample name?

[[code-tabs]]

> **Note:** You can also print the whole letter in one string with `\n` in it, like `"Dear " + name + ",\n\nYour result is ready.\n\nPrincipal"`. Each `\n\n` gives one line end and one empty line. 5 separate prints are easier to check, so we use them here.

## Testing / Reflection

Let us dry-run the code on the sample `Ritika`.

[[visual:letter-dry-run]]

| Step | name | lines printed so far |
|---|---|---|
| read | `Ritika` | 0 |
| greet | `Ritika` | 1 (`Dear Ritika,`) |
| body | `Ritika` | 3 (empty line, then `Your result is ready.`) |
| sign | `Ritika` | 5 (empty line, then `Principal`) |

**What is the time complexity?** O(L), where L is the length of the name (at most 20). The other lines are fixed and short.

**What is the space complexity?** O(1) extra if you print the pieces directly. The brute force keeps the 5 lines, which is O(L).

**Interesting observations.**

- An empty line is the smallest line there is: just a newline. Still, it changes the whole output.
- In Java, `println` and `\n` are two ways to end a line. Mixing them by accident is the most common cause of an extra empty line.
- Counting lines, including the empty ones, is a quick check you can do before every submit.

**Common mistakes.**

- One empty line missing.
- Two empty lines where there should be one.
- Comma missing, or a space before it.
- `Your result is ready` without the full stop.
- A space on the empty line. Many judges forgive this, but do not depend on it.

**Related problems.** Try `line-per-value` to practise one value per line, and then `receipt-box`, where fixed lines, tabs and quotes all meet in one output.

**Interview follow-up.** What if the school wanted 2 empty lines before `Principal`, to leave space for a signature? Then you print one more newline there. Exactly what the format asks, nothing more and nothing less.

**Count every line, even the empty ones: an empty line is a real line of output.**
