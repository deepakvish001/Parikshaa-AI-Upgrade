## Problem

**From a log of movements, find where each tool is now, and which entries cannot be true.**

```text
Input
1
{"tools": ["CP-1", "CP-2", "DR-5"], "log": [{"n": 1, "day": 3, "what": "issue", "tool": "CP-1", "to": "Rafiq"}, {"n": 2, "day": 3, "what": "issue", "tool": "DR-5", "to": "Sundar"}, {"n": 3, "day": 5, "what": "pass", "tool": "CP-1", "to": "Jerome"}, {"n": 4, "day": 6, "what": "return", "tool": "DR-5"}, {"n": 5, "day": 6, "what": "return", "tool": "CP-2"}]}

Output
{"odd": [5], "out": {"CP-1": ["Jerome", 5]}, "room": ["CP-2", "DR-5"]}
```

In sample 2 entry 11 is undone. Without it `CP-1` lies in the room when entry 12 comes, so Naveen holds it since day 9.

## Understand The Problem

- An undo reaches back: it changes whether later entries are possible.
- "Not in the room" has two meanings: a man has the tool, or it is gone for ever.
- `odd` holds only entries that still count. An undone entry is never odd.

> **Note:** The odd numbers are what the storekeeper needs next. Each one is a tool that moved without an entry.

## Coming Up With The Solution

### Example 1: issue, pass, and then an undo of the issue

Entry 1 gives `CP-1` to Rafiq, entry 2 passes it to Jerome, entry 3 undoes entry 1. Take entry 1 away first. Then entry 2 passes a tool that nobody holds: it is odd, and the tool lies in the room.

**Why this example?** A small step back at entry 3 would never look at entry 2 again.

### Brute force

Follow each tool alone through all entries. That is easy to believe and gives the right board, but the log is read once for each tool.

### Optimal

Put the entries into a dict by number, and the copies are gone. Remove the numbers that an undo names. Sort the rest and replay them with two collections: the set of tools in the room and the dict of holders. An entry whose tool is not where it should be goes to `odd`.

## Writing The Solution

Read the input, call `tool_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m log m) for m entries and the extra space is O(m).

Common mistake: Carrying out the undo at its own place in the log. The state goes back, but the entries in between were judged with the mistake still in it.

**First decide what was really written, then tell the story once from the beginning.**
