## Problem

**Tell the engineer what the load would change, without changing anything.**

```text
Input
1
{"table": {"HP-12 2023-04-30": {"kwh": 480, "by": "Asha"}, "HP-12 2023-05-31": {"kwh": 530, "by": "Asha"}, "HP-15 2023-04-30": {"kwh": 77, "by": "Tenzin"}}, "sheet": [{"meter": "HP-12", "day": "2023-04-30", "kwh": 480}, {"meter": "HP-12", "day": "2023-05-31", "kwh": 503}, {"meter": "HP-20", "day": "2023-04-30", "kwh": 12}, {"meter": "HP-15", "day": "2023-04-30", "kwh": null}]}

Output
{"preview": {"changed": [["HP-12 2023-05-31", 530, 503]], "kept": 2, "new": ["HP-20 2023-04-30"]}, "touched": false}
```

The sheet of sample 1 has four rows, but only one changes a reading and only one is new. The other two leave the table as it is.

## Understand The Problem

- `new` and `changed` compare the table before the load with the table after it.
- `kept` counts rows of the present table, so a new row is never in it.
- `touched` shows whether the real table was left alone.

> **Note:** A real preview would also say how many rows were skipped, and why.

## Coming Up With The Solution

### Example 1: a sheet that corrects itself

The table holds 200 for HP-5. The sheet says 260 for hp-5 in small letters, then 200 for HP-5. The copy goes to 260 and back to 200. Before and after are equal, so `changed` is empty and `kept` is 1.

**Why this example?** Reading the sheet row by row would report a change that nobody will find in the morning.

### Brute force

For each key, walk through the sheet from the end and look for its last real reading. It is right, but every key reads the whole sheet, and the rules of the load are written a second time.

### Optimal

Copy the table together with its rows, run `load` on the copy, then compare. Keys only in the copy are new. Keys whose `kwh` differs are changed, and the rest are kept. One pass over the sheet and one over the table are enough.

## Writing The Solution

Read the input, call `preview`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m)) per case and the extra space is O(n).

Common mistake: Copying with `dict(table)`. The outer dict is new, but the rows inside are the same objects, so the dry run changes the real readings and then reports that nothing would change.

**A dry run is the real run on a copy, followed by a comparison.**
