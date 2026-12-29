## Problem

**Give every call of the turn an answer, also a call whose tool does not exist.**

```text
Input
1
{"tools": {"room_status": "clean", "book_taxi": "Taxi at 18:30"}, "calls": [{"id": "c1", "tool": "book_taxi", "args": {"time": "18:30"}}, {"id": "c2", "tool": "check_minibar", "args": {"room": "204"}}]}

Output
{"answers": [{"id": "c1", "ok": true, "result": "Taxi at 18:30"}, {"did_you_mean": null, "error": "unknown_tool", "id": "c2", "ok": false, "tools": ["book_taxi", "room_status"]}], "ran": ["book_taxi"]}
```

The taxi tool runs. `check_minibar` is like no name in the table, so its suggestion is empty and the two real names are listed.

## Understand The Problem

- An unknown name is normal: models mix up names, or invent a useful one.
- The error is an answer for the model. With the list in it, the next try is usually right.
- A near name is a hint. Running it would be your guess, not the model's wish.

> **Note:** Count these errors in your logs. If many guests lead the model to `check_minibar`, the hotel has just told you which tool to build next.

## Coming Up With The Solution

### Example 1: a guest who wants to sleep longer

The table has `late_checkout`. The model asks for `Late Checkout`. Exact lookup fails. Without capitals and signs both names are `latecheckout`, so the answer says "did you mean `late_checkout`", and nothing was changed in the hotel.

**Why this example?** It keeps apart two questions: may it run, and what could be meant.

### Brute force

For each unknown call, compare the name letter by letter with every tool, skipping the signs. That is right for a short table and does the same cleaning again and again.

### Optimal

Clean each table name once and keep a dict from the cleaned name to the real one. The exact table decides whether a tool runs. Only when it does not, look into the second dict for a suggestion, add the sorted names, and go on.

## Writing The Solution

Read the input, call `answer_turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + c) per case, plus the size of the answers and the extra space is O(n).

Common mistake: Letting the lookup fail with an exception. One wrong name then throws away the good calls of the same turn, and the guest sees nothing.

**Unknown is an answer, not a crash.**
