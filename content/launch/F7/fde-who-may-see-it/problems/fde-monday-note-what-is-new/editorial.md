## Problem

**Tell one reader what differs now from the moment of the last note, and whether its quotes still stand.**

```text
Input
1
{"person": "leela", "then": {"groups": {"@land": ["leela"]}, "files": {"F-1": {"readers": ["@land"], "parts": {"1": "the land is 4 acres", "2": "rent unpaid"}}, "F-2": {"readers": ["leela"], "parts": {"1": "possession in 1998"}}}}, "log": [{"do": "add", "file": "F-3", "readers": ["@land"], "parts": {"1": "no witness"}}, {"do": "delete", "file": "F-2"}], "sources": [["F-1", "2"]]}

Output
{"changed": {}, "gone": ["F-2"], "new": ["F-3"], "note": "holds", "sources": [["F-1", "2"]]}
```

`F-3` was put in for the land team, and Leela is in it: new. `F-2` was deleted: gone. The quoted part 2 of `F-1` is as it was, so the note holds.

## Understand The Problem

- The log is the way, the news is the distance between its two ends.
- A file can be new for a person without being new in the firm.
- A quote is found by its text; its number may have moved.

> **Note:** Keep the state, or at least a print of each quoted text, together with every answer. Without it this question cannot be answered later.

## Coming Up With The Solution

### Example 1: a landlord who looks at the building's notice board once a month

Then: sheet A with parts `x` and `y`. Log: `A` part 1 becomes `z`, then `x` again; part 2 is cut; part 4 gets `y`. Changed are parts 2 and 4. A quote of part 2 now stands in part 4, so it still holds.

**Why this example?** Three lines of the log leave no trace in one place and two traces in another.

### Brute force

Leave the state alone and ask the log, from its end backwards, who spoke last about each reader and each part. It is right, but the log is read again for every single question.

### Optimal

Make a full copy of the old state and apply the log to it, line by line. Work out the files the person could open then and may open now. The difference of the sets gives `new` and `gone`, their common files are compared part by part. For each quote look at the old place first, then at the smallest part with the same text.

## Writing The Solution

Read the input, call `news`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l + files · parts) per case and the extra space is O(files · parts).

Common mistake: Copying only the outer dict. The inner parts are shared, the log changes both ends, and the comparison finds nothing.

**Apply everything, then compare the two ends with the eyes of the one who asks.**
