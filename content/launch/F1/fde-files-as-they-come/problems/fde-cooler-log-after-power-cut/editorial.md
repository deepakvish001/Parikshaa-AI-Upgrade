## Problem

**Save every whole record from a log in which some lines were cut, and say which lines a person should look at.**

```text
Input
1
{"text": "{\"id\": 71, \"litres\": 640, \"temp\": {\"top\": 4}}\n{\"id\": 72, \"litres\": 6\n{\"id\": 73, \"litres\": 655}\n"}

Output
{"damaged": [2], "records": [{"id": 71, "litres": 640, "temp": {"top": 4}}, {"id": 73, "litres": 655}]}
```

Lines 1 and 3 are whole objects with an `id`. Line 2 begins an object and never ends it, so it gives no record and its number is reported.

## Understand The Problem

- A line that cannot be parsed is not a line without data.
- An object inside a cut record can be whole. Only the `id` tells that it is not a record.
- Line numbers count all lines, or nobody finds the place in the file.

> **Note:** Send the list of damaged lines back to the centre. The same cooler on it every day means a bad plug, not bad code.

## Coming Up With The Solution

### Example 1: one line with a piece and a record

The line is `{"id": 5, "x{"id": 6}`. At place 0 no whole object begins, so the place moves on and the line is damaged. At the second `{` the object `{"id": 6}` is whole. It has an `id`, it is saved, and the place jumps behind it, to the end.

**Why this example?** It shows why one line gives both a record and a damage note.

### Brute force

From each `{` try every later `}` and let `json.loads` judge the piece between them. It needs no special method, but it parses the same text again and again.

### Optimal

`raw_decode` reads one value from a given place and returns the place behind it. Walk along the line: at a `{` try it. A whole object with `id` is saved. Anything else that is not a space marks the line. After a whole object go to its end, otherwise one character further.

## Writing The Solution

Read the input, call `read_log`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b · l) per line with b brackets and length l and the extra space is O(l).

Common mistake: Writing `except: continue` around `json.loads`. The import never fails, the report is green, and each power cut costs a village one record too many.

**When a line is broken, ask what on it is still whole.**
