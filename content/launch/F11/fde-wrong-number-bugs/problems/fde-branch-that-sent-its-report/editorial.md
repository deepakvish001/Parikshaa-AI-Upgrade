## Problem

**Make the sheet tell "sold nothing" apart from "said nothing".**

```text
Input
1
{"branches": ["Hazratganj", "Civil Lines", "Sadar"], "reports": [{"branch": "Sadar", "sold": 41000}, {"branch": "Hazratganj", "sold": 90000}, {"branch": "Civil Lines", "sold": 50000}, {"branch": "Sadar", "sold": 40000}]}

Output
{"average": 60000, "lowest": "Sadar", "sent": ["Hazratganj", "Civil Lines", "Sadar"], "total": 180000, "waiting": []}
```

All three branches sent a number above zero, so even the broken program gives the right sheet: total 180000, average 60000, and Sadar is the lowest.

## Understand The Problem

- `sold` may be a number, and 0 is one of them. It says that the shop had no sale.
- `None` says that the form came empty, so an older number stays.
- A branch with no report at all is in `waiting` too.

> **Note:** Most nights no branch sells nothing, so this mistake can live in a report for months before one power cut shows it.

## Coming Up With The Solution

### Example 1: a rainy day

Sadar sends 600, Kothrud sends 0, Mall Road an empty form. `sent` holds Sadar and Kothrud, the total is 600 and the average 300. The broken sheet says 600 and asks for two reports.

**Why this example?** One zero changes four fields at once: both lists, the average and the lowest branch.

### Brute force

For every branch, read the reports backwards until one holds a number. It is correct and slow only when there are thousands of branches, since all the reports are read again for each.

### Optimal

Pass over the reports once and keep the last number of each branch, skipping only `None`. A branch has sent exactly when its name is a key of that dict. The bare condition stood in three places, and all three have to change: while reading, in `sent` and in `waiting`.

## Writing The Solution

Read the input, call `morning_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(b + r) per case and the extra space is O(b).

Common mistake: Mending the first `if` and stopping there. The 0 is then kept in the dict, and the two lists still throw it out.

**Zero is an answer; only a missing value is no answer.**
