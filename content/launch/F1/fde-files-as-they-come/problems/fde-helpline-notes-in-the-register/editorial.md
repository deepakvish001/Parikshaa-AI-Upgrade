## Problem

**Read a CSV file whose cells may hold commas, quotes and line ends, and say on which line of the file each record begins.**

```text
Input
1
{"text": "no,note,state\n41,\"ice late, milk warm\",open\n42,\"she said \"\"sour\"\"\",closed\n"}

Output
{"open_line": null, "records": [[1, ["no", "note", "state"]], [2, ["41", "ice late, milk warm", "open"]], [3, ["42", "she said \"sour\"", "closed"]]]}
```

Line 2 has a comma inside quotes, so the note stays one cell. Line 3 has the pair `""` twice, and each becomes one `"`. All cells are closed, so `open_line` is `None`.

## Understand The Problem

- The number is a line of the file, not the number of the record.
- A quote opens a cell only as its first character.
- An open cell at the end of the file means that a quote was forgotten, and that all later records are inside it.

> **Note:** Python's `csv` module knows these rules too. Give it the text through `io.StringIO(text, newline="")`. With `strict=True` it raises an error for an open cell, but it does not tell you on which line the quote stands.

## Coming Up With The Solution

### Example 1: a register with one long note

The lines are `5,"a`, `b",x` and `6,"c`. The record begins on line 1, its note goes over line 2, and it ends there. The next record begins on line 3. Its quote never closes, so line 3 is reported and one record is returned.

**Why this example?** It has a line end inside a cell and an open cell, and the line number is right only if both are counted.

### Brute force

Match a whole cell at a time with a pattern and count the line ends before each place again. It works, but for a long file the counting is repeated for every record.

### Optimal

Walk over the characters once. Outside a quoted cell a comma ends the cell and a line end ends the record. A quote at the beginning of a cell reads on to a quote that has no other quote behind it. Every `\n` adds 1 to the line, wherever it stands. If the text is used up inside a cell, return the line where it was opened.

## Writing The Solution

Read the input, call `read_register`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Trusting that no error means no problem. A reader that is not strict turns the rest of the file into one cell, and the register is short by two hundred calls.

**Whether a character separates or belongs to the note depends on whether you are inside quotes.**
