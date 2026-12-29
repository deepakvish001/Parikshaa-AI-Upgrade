## Problem

**Fill the table from the archive while two other programs write to it, and never cover a live reading.**

```text
Input
1
{"rows": [{"meter": "RJ-1", "day": "2025-05-15", "kwh": 640, "by": "live"}, {"meter": "RJ-2", "day": "2025-05-15", "kwh": 300, "by": "estimate"}], "archive": [{"meter": "RJ-1", "day": "2025-05-15", "kwh": 604}, {"meter": "RJ-2", "day": "2025-05-15", "kwh": 287}, {"meter": "RJ-3", "day": "2025-05-15", "kwh": 91}], "beside": []}

Output
{"left": [["RJ-1", "2025-05-15"]], "puts": 2, "table": [["RJ-1", "2025-05-15", 640, "live"], ["RJ-2", "2025-05-15", 287, "archive"], ["RJ-3", "2025-05-15", 91, "archive"]]}
```

In sample 1 nobody disturbs. One row is live and left alone, one guess is replaced, one missing row is filled.

## Understand The Problem

- `rev` says which state of the row your decision was made on.
- A refused `put` says that the state changed, not who changed it.
- `puts` shows that you looked again instead of forcing the write.

> **Note:** The live sync needs no change at all for this, which is why you can add it on the customer's site.

## Coming Up With The Solution

### Example 1: a row with two visitors

The archive says 80 for RJ-9 and there is no row. You look, and the estimate program writes 75. Your put with rev 0 is refused. You look: a guess, rev 1. Now a smart meter sends 82. Your put with rev 1 is refused. You look: live. You leave the row and note it.

**Why this example?** The right decision changes from "fill" to "replace" to "leave" within one row.

### Brute force

Knowing all writes beforehand, one can list the states that each look meets and find the row's end. Your job cannot know them, so it must be able to decide at any moment.

### Optimal

For each archive row repeat: look; if it is live, note it and stop; otherwise put with the rev of this look, and stop if it is accepted. Each refusal means that somebody else wrote, so the loop ends when they do.

## Writing The Solution

Read the input, call `fill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(a + b) per case and the extra space is O(1) besides the answer.

Common mistake: Reading all rows once, deciding, and then writing for an hour. Between the look and the write a correction comes in, and the archive covers it.

**Decide on what you saw, and write only if it is still so.**
