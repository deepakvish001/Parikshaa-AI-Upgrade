## Problem

**Take the old system's news every night without touching what the desk corrected.**

```text
Input
1
{"start": {"name": "Sr. Leela", "phone": "7000010001"}, "days": [{"edits": {"phone": "7000010009"}, "sent": {"name": "Leela Nair", "phone": "7000010005"}}]}

Output
[{"conflicts": ["phone"], "shown": {"name": "Leela Nair", "phone": "7000010009"}}]
```

`name` follows the old system. `phone` was edited, and a third value came: a conflict.

## Understand The Problem

- "Edited" is not a flag that somebody sets; it is `shown` against `last`.
- A conflict is an event of one night, not a lasting state.
- When both sides agree again, the field follows the old system once more.

> **Note:** Which side wins is the customer's decision, and often differs from field to field: the desk for phones, the old system for bank accounts. Ask before you write the first line.

## Coming Up With The Solution

### Example 1: a wrong address

The old system sent "Lane 4", and the desk types "Lane 14". Tonight comes "Lane 4" again: nothing new, so no note, and "Lane 14" stays. A week later comes "Lane 40". Now all three values are different: a note, and `last` is "Lane 40".

**Why this example?** The same difference between `shown` and `sent` is silence on one night and a conflict on another. Only `last` tells them apart.

### Brute force

Keep the history of everything that was ever sent and compare its last two entries with the screen. It works, but you store years to look at two values.

### Optimal

For each field compare `shown` with `last`. Equal: take tonight's value. Different: keep ours, and note a conflict if tonight's value differs from both. Then set `last` to tonight's value, always.

## Writing The Solution

Read the input, call `sync`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) a night and the extra space is O(1) besides the answer.

Common mistake: Leaving `last` unchanged for an edited field, "because we did not take the value". Then the same news looks new every night, and the desk learns to ignore the notes.

**Two values show a difference, three show who made it.**
