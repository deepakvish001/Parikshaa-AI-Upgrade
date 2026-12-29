## Problem

**Make the loaded codes and names equal to what a person reads on the screen.**

```text
Input
1
{"text": "\ufeffV7 001,Asha\nV7 002,Bhola  Yadav\n", "typed": ["V7 001", "V7 002", "V7 003"]}

Output
{"found": ["Asha", "Bhola Yadav", null], "members": {"V7 001": "Asha", "V7 002": "Bhola Yadav"}}
```

The text starts with `\ufeff`, a mark that some programs write in front of a file. The old code stores the key with it, and the clerk types the key without it. The two are not equal, so the first member is lost.

## Understand The Problem

- `strip()` takes away `U+00A0`, `U+202F` and tabs, but not `U+FEFF` and not `U+200B`.
- Files put one behind the other bring their marks into the middle.
- `U+200D` is invisible too, but it is part of how a name is written.

> **Note:** When you read a real file, the encoding `utf-8-sig` drops the mark at the start. It does nothing for the marks in the middle.

## Coming Up With The Solution

### Example 1: one line with three troubles

The line is a mark, a space, `V3`, an odd space, `007`, a comma and `Ali`. Without the mark a space is in front. Splitting `V3 007` at any space and joining with one gives the clean code.

**Why this example?** It shows that the order matters: the mark goes first, or it guards the space behind it.

### Brute force

Build the visible text letter by letter: skip the two characters, remember a gap, write one space before the next letter. It is right and needs no library, but it is longer than the problem.

### Optimal

Replace the two characters by nothing in the whole text. Then go line by line, skip a line that is now blank, cut at the first comma, and pass both parts through `" ".join(part.split())`.

## Writing The Solution

Read the input, call `load_members`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per list and the extra space is O(n).

Common mistake: Repairing only the start of the file. The clerk's first case works, you go home, and the first member of every other village is still missing.

**If two things look the same and are not equal, print them with `repr`.**
