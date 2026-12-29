## Problem

**Give one verdict for a file before any of its rows is loaded.**

```text
Input
2
{"rows": 40, "findings": [{"row": 5, "level": "error", "problem": "class: empty"}, {"row": 5, "level": "error", "problem": "age: empty"}, {"row": 9, "level": "warning", "problem": "phone: empty"}], "limits": {"few": 2, "reject": 30, "same": 50, "hold": 5}}
{"rows": 8, "findings": [{"row": 2, "level": "error", "problem": "class: empty"}, {"row": 3, "level": "error", "problem": "class: empty"}, {"row": 4, "level": "error", "problem": "age: empty"}], "limits": {"few": 2, "reject": 30, "same": 50, "hold": 5}}

Output
{"bad": 1, "load": 39, "reason": "ok", "verdict": "accept"}
{"bad": 3, "load": 0, "reason": "bad rows", "verdict": "reject"}
```

Row 5 has two errors but is one bad row of 40, and one row is not more than `few`, so the file goes in. The small file has three bad rows of eight, over both `few` and 30 percent.

## Understand The Problem

- Bad rows and the rows of one problem are counted as sets of row numbers.
- `few` protects small schools, in rule 3 too.
- The order of the rules is part of the task: rejecting comes first.

> **Note:** `hold` needs an owner. Tell the customer who gets the held file and by when it is looked at, or it will stay there.

## Coming Up With The Solution

### Example 1: the sheet that was pasted one column to the right

600 rows, and each one has the warning `name: has digits`, because phone numbers stand in the name column. Bad rows are 20, which is 3 percent. By errors alone the file is fine. The same warning on 100 percent of the rows holds it.

**Why this example?** It is the case that hurt the district, and only rule 3 sees it.

### Brute force

Answer every rule by its own walk over the findings, with exact fractions. This is easy to trust, and with many problems it reads the list many times.

### Optimal

Read the findings once. Put rows with an error into one set, and every row into the set of its problem. Pick the problem with the largest set. Then ask the five rules in order, and compare 100 times the count with the percentage times the rows.

## Writing The Solution

Read the input, call `judge_file`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) for f findings and the extra space is O(f).

Common mistake: Rounding the share to a whole percent before the comparison. 1 of 19 is 5.26 percent, more than 5, but the rounded 5 says no.

**Ask first whether the file is right, and only then whether the rows are.**
