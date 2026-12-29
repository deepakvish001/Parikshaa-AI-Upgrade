## Problem

**Give every customer a fixed place, so that only the share decides from when on the new version answers.**

```text
Input
1
{"plan": {"release": "sorter-2", "always_new": ["C-2001"], "always_old": []}, "messages": [{"id": "M-809", "customer": "C-1358", "share": 1000}, {"id": "M-812", "customer": "c-1358", "share": 1000}, {"id": "M-813", "customer": "C-2001", "share": 1000}, {"id": "M-814", "customer": "C-9", "share": 1000}, {"id": "M-815", "customer": null, "share": 10000}]}

Output
["new", "new", "new", "old", "old"]
```

C-1358 has the number 542, so both her messages get the new version at a share of 1000. The number of C-9 is 4445, and that customer has to wait until the share is above it.

## Understand The Problem

- The number belongs to the customer: two messages must not have two numbers.
- The share is the line that moves, the customers stand still.
- `release` is in the text so that the next trial does not always meet the same people first.

> **Note:** Python's own `hash()` of a text differs from one start of the program to the next. For a share that must hold for weeks, use a hash that is the same everywhere.

## Coming Up With The Solution

### Example 1: a growing share

Say a customer has the number 1530. With a share of 1000 the answer is old, with 2000 it is new, and with 5000 it is still new. Nobody whose number is below 1000 loses version 2 on the way.

**Why this example?** It shows why the share may grow, but must not be a part of the text.

### Brute force

Turn the question round: from which share on does this customer get the new version? One value per customer answers all messages. It searches the lists name by name.

### Optimal

Clean the ID first. Leave at once for a missing customer, then for `always_old`, then for `always_new`. Hash `release:ID`, take the first 8 hex digits modulo 10000, and answer new when the number is less than the share.

## Writing The Solution

Read the input, call `which_sorter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · l) per case and the extra space is O(l).

Common mistake: Mending only what Mrs Irani saw. With the message ID gone the two voices disappear, but with the share still in the text everybody is dealt anew at the next step.

**Hash who it is, never what happens to be going on.**
