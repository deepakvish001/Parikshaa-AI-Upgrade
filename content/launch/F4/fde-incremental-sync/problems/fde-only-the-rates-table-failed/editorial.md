## Problem

**Copy every table that can be copied tonight, and say of each other one why it was not.**

```text
Input
1
{"tables": [{"name": "owners", "needs": []}, {"name": "rates", "needs": []}, {"name": "offers", "needs": ["rates"]}, {"name": "lots", "needs": ["owners"]}], "nights": [{"owners": {"mark": 40}, "rates": {"mark": 41}, "offers": {"mark": 44}, "lots": {"mark": 45}}, {"owners": {"mark": 52}, "rates": {"error": "rate '12,50' is not a number"}, "offers": {"mark": 58}, "lots": {"mark": 57}}]}

Output
{"asked": [["owners", 0], ["rates", 0], ["offers", 0], ["lots", 0]], "marks": {"lots": 45, "offers": 44, "owners": 40, "rates": 41}, "report": {"night": "good", "tables": [["owners", "ok", ""], ["rates", "ok", ""], ["offers", "ok", ""], ["lots", "ok", ""]]}}
{"asked": [["owners", 40], ["rates", 41], ["lots", 45]], "marks": {"lots": 57, "offers": 44, "owners": 52, "rates": 41}, "report": {"night": "partial", "tables": [["owners", "ok", ""], ["rates", "failed", "rate '12,50' is not a number"], ["offers", "waiting", "rates"], ["lots", "ok", ""]]}}
```

On night 2 `rates` fails. `offers` needs it and waits, `lots` does not need it and is copied with its own mark 45.

## Understand The Problem

- Each table has its own mark. One common mark for all would lose the failed table's changes.
- A failure of a table and a source that is gone are two different things: after the second, more calls only waste time.
- `None` means "nothing new", not "no mark".

> **Note:** Copying `lots` without fresh `owners` can look fine for weeks, until a new owner's first lot points to nobody.

## Coming Up With The Solution

### Example 1: owners, lots and slips, each needing the one before

`owners` fails. `lots` waits for `owners`. `slips` needs `lots`, whose state is waiting and not ok, so `slips` waits for `lots`.

**Why this example?** It shows that the trouble travels down the chain.

### Brute force

For each table go back through its needs again and ask whether all end well. It is right, but the same questions are asked many times.

### Optimal

Go through the tables once and write down each state. Before a copy, look for the first needed table whose state is not ok. Put `try` around that one `copy` only, with a branch for each kind of error, and save a mark only when it is not `None`.

## Writing The Solution

Read the input, call `sync_tables`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k + d) per night for k tables and d needs and the extra space is O(k).

Common mistake: Testing `state == "failed"` for the needed tables. A waiting table did not fail, yet its rows are missing too.

**Ask "is it ok?", not "did it fail?".**
