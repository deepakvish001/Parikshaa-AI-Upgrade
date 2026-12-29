## Problem

**Tick the same rows as before while each row of the family's sheet is read only once.**

```text
Input
1
{"guests": [["Sunita Rathore", "Kota"], ["Imran Khan", "Surat"]], "events": [["Sunita Rathore", "Kota"], ["Imran Khan", "Surat"]]}

Output
{"open": [], "rows": [0, 1]}
```

Both envelopes find their row at the first place that is still open, so rows 0 and 1 are ticked and nothing stays open.

## Understand The Problem

- A name with its town is not unique. Two cousins with one name get two envelopes.
- `out` names a row, not a guest. That row is open again and is the first choice if it stands highest.
- The limit is about their server. Your own memory you may use freely, but not by walking through all of it each time.

> **Note:** The first envelopes were quick because their rows stood near the top. Such a program looks fine in every short trial.

## Coming Up With The Solution

### Example 1: a list with three guests called Meena Gill of Ajmer

They stand in rows 4, 9 and 20. Two envelopes tick 4 and 9. Row 4 is taken out again. The open rows are now 4 and 20, and the next envelope gets 4.

**Why this example?** Putting 4 at the end of the waiting rows would tick 20 and leave the wrong guest open.

### Brute force

Search from the top for each envelope. For 3,000 guests that is about 4,500,000 reads over the network, most of them for rows that were read before.

### Optimal

Read the sheet once and build a dict from name and town, in small letters, to the numbers of its open rows, kept as a heap. An envelope takes the smallest number, a smudged one pushes its row back. Both are quick, whatever the size of the sheet.

## Writing The Solution

Read the input, call `tick_off`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + e) log n) per case and the extra space is O(n).

Common mistake: Writing one row number for each name into the dict. The last one wins, and every guest who shares a name gets lost.

**Turn the list into an index once, and let the index remember every row of a key.**
