## Problem

**Read a document that is too long for one call, and put the parts together so that each entry is there exactly once.**

```text
Input
1
{"size": 10, "lines": ["Luma Lighting Co.", "* Hose, blue", "  two metres", "-- page 2 --", "  pieces 8", "* Tape"]}

Output
{"calls": [[0, 10]], "entries": [{"first": 1, "goods": "Hose, blue two metres", "last": 4, "pieces": 8}, {"first": 5, "goods": "Tape", "last": 5, "pieces": null}]}
```

One call is enough here. The page number inside the hose does no harm: `first` is 1 and `last` is 4.

## Understand The Problem

- `first` in the part plus `start` is the line in the document.
- A part that reaches the end has no doubtful entry.
- Equal boxes at different lines are different entries.

> **Note:** Many programs use a fixed overlap instead. It works as long as no entry is longer than the overlap, and then it fails silently.

## Coming Up With The Solution

### Example 1: a part with one entry

The size is 4 and a part starts at line 10 with an entry of six lines. The model gives one entry, first 0. Moving on to its first line would repeat the same call for ever. So 8 lines are read from line 10. Now a second entry begins at line 16, the first is whole, and the next part starts at 16 with 4 lines.

**Why this example?** It shows why the doubling is needed: without it the loop stands still.

### Brute force

Read the whole text at once and work out the calls from the first lines of the entries. This tells what is right, but a real model cannot do it, and that is the customer's problem.

### Optimal

Keep `start` and `count`. After each call ask three questions: is this the end, is there an entry, does the last one begin at 0? The answers say what to keep, where to go on, and with how many lines. Add `start` to the line numbers when an entry is kept.

## Writing The Solution

Read the input, call `read_long`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l) lines read per case, up to a small factor for repeated ones and the extra space is O(e).

Common mistake: Removing entries that look alike to get rid of doubled ones. The doubling was made by the cuts, and the honest repeats of the supplier go with it.

**Trust everything in a part except its edge.**
