## Problem

**Run each call with the tool of that name and send every answer back with the call's ID.**

```text
Input
1
{"rooms": {"204": "clean", "310": "dirty"}, "bills": {"B7": 45000}, "tools": [{"name": "room_status", "does": "status"}, {"name": "bill_due", "does": "due"}], "calls": [{"id": "c1", "tool": "bill_due", "args": {"bill": "B7"}}, {"id": "c2", "tool": "room_status", "args": {"room": "310"}}]}

Output
[{"id": "c1", "result": 45000}, {"id": "c2", "result": "dirty"}]
```

Bill B7 has 45000 paise due and room 310 is dirty, so those are the two results, in the order of the calls.

## Understand The Problem

- `run` is a function kept in a dict. It is called like any other function.
- The `id` tells the model which answer belongs to which question.
- An empty answer is news too: "nothing is due" is what the guest wanted to hear.

> **Note:** Many first versions use a long chain of `if name == ...`. A table is better: adding a tool is one line of data, and the same table can later list the tools for the model.

## Coming Up With The Solution

### Example 1: a small hotel with its own way of naming rooms

The common list has `room_status`, which gives "clean". The hotel adds its own `room_status`, which gives "Room 5 is clean." The table is filled from left to right, so the second function takes the place of the first. A call for room 5 now gives the sentence.

**Why this example?** It shows that the order of filling decides who wins, without any extra check.

### Brute force

For every call, search the list of tools from the end until the name fits. That is right, but it searches the same list again for each call, and the rule "later wins" hides in the direction of the loop.

### Optimal

Fill a dict once. A name that comes again overwrites the old function. Then each call is one lookup, one run and one dict in the answer list. Use an empty dict when the arguments are missing.

## Writing The Solution

Read the input, call `answer_calls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + c) per case and the extra space is O(n).

Common mistake: Writing `if result:` before sending the answer. A due amount of 0 then disappears, and the model waits for an answer or invents one.

**A table finds the tool, the ID carries the answer home.**
