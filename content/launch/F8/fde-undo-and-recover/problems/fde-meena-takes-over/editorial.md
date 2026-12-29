## Problem

**Turn a trace into a note from which a person can go on at once.**

```text
Input
1
{"goal": "Bed and desk by Friday", "question": "Is 18:30 fine?", "trace": [{"tool": "hold_item", "ok": true, "say": "Bed B-12 held", "until": "17:00"}, {"tool": "read_order", "ok": true, "say": "Address checked", "until": null}, {"tool": "book_van", "ok": false, "why": "no van before 18:00"}, {"tool": "book_van", "ok": false, "why": "no van before 18:00"}, {"tool": "hold_item", "ok": true, "say": "Desk D-3 held", "until": "19:00"}, {"tool": "book_van", "ok": false, "why": "no van before 18:00"}], "now": "16:40", "room": 300}

Output
["WANTS Bed and desk by Friday", "ASK Is 18:30 fine?", "UNTIL 17:00 Bed B-12 held", "UNTIL 19:00 Desk D-3 held", "NO book_van: no van before 18:00 (x3)", "DONE Address checked"]
```

Six calls become four lines behind the goal and the question. The three refusals of the van are one line with `(x3)`.

## Understand The Problem

- The time decides the order of the holds, not the moment when they were made.
- A refusal that was solved later is no news. One that came after the last success still is.
- A skipped line is counted, so that Meena knows there is more.

> **Note:** The question matters most. "Please take over" gives the person the whole problem. "Is 18:30 fine?" gives her one phone call.

## Coming Up With The Solution

### Example 1: a room of 60 characters

Goal and question cost 40. "NO book_lift: office closed" costs 28 and does not fit. "DONE Ravi told" costs 15 and does, so 55 are used. The note ends with "+ 1 more in the log".

**Why this example?** It shows that one long line does not end the note.

### Brute force

Go through the trace again for every part, and for each refusal through everything behind it. It is right and simple, and fine for short traces.

### Optimal

Walk backwards and remember the tools that worked: a refusal of any other tool still counts. Walk forwards and sort the calls that worked into three parts. Sort the running ones by time. Then add the optional lines while they fit.

## Writing The Solution

Read the input, call `handover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(c log c) per case and the extra space is O(c).

Common mistake: Cutting the text at the limit. The last line is then half a sentence, and the most urgent hold may be the half that is missing.

**Write the note for what the person does next, not for what the agent did.**
