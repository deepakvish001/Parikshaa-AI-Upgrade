## Problem

**Turn a text of slips, one key and value on a line, into one dict for each slip.**

```text
Input
1
{"text": "MILK TEST\nSample: 12\nFat: 4.1\n\nMILK TEST\nSample: 13\nFat: 3.8\n\n"}

Output
[{"Fat": "4.1", "Sample": "12"}, {"Fat": "3.8", "Sample": "13"}]
```

The file has two blocks with a blank line between them. Each has a heading without a colon and two keys, so there are two dicts with `Sample` and `Fat`.

## Understand The Problem

- A blank line ends a slip; several blank lines end it only once.
- The end of the file ends a slip too.
- A line without a colon carries no data.

> **Note:** Such exports come from small machines and old programs. They have no format document, so ask for a real file of a whole day before you write the reader.

## Coming Up With The Solution

### Example 1: the slips of an evening with one test done again

The lines are `Sample: 9`, `Fat: 3.0`, `Fat: 3.4`, a blank line and `Sample: 10`. The open dict gets 9, then 3.0, then 3.4 in its place. The blank line saves it. The dict with 10 is still open at the end, so it is saved there.

**Why this example?** It shows both ways a slip can end, and a key that comes twice.

### Brute force

Cut the lines into blocks first, then make a dict from every block with a pattern, and drop the empty ones. This is right too, but it holds every line twice.

### Optimal

Walk over the lines once with one open dict. Trim the line. If it is empty, save the dict when it has something and start a new one. If it has a colon, cut at the first colon only and store the pair. After the loop, save the dict once more if it is not empty.

## Writing The Solution

Read the input, call `read_slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per file and the extra space is O(n).

Common mistake: Forgetting the save after the loop. With a file that ends in a blank line all is well, so the test file works and the last can of the real file goes missing.

**A record ends at its separator or at the end of the file, whichever comes first.**
