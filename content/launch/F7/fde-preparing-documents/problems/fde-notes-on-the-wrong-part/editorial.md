## Problem

**Give each part an ID that depends on what it says and not on where it stands.**

```text
Input
1
{"old": [{"model": "TR-20", "path": ["Seal"], "page": 4, "text": "Pull the ring."}, {"model": "TR-20", "path": ["Oil"], "page": 5, "text": "Fill to the red line."}], "new": [{"model": "TR-20", "path": ["Seal"], "page": 4, "text": "Pull the ring."}, {"model": "TR-20", "path": ["Oil"], "page": 6, "text": "Fill to the red line."}, {"model": "TR-20", "path": ["Test"], "page": 7, "text": "Listen for noise."}]}

Output
{"ids": "ok", "notes": [1, 2, null]}
```

The parts "Pull the ring." and "Fill to the red line." have the same model, path and text in both editions, so their notes find them, also on another page.

## Understand The Problem

- The function sees one edition only. So it cannot search, it can only calculate.
- Changed words give a new ID. The old note has then no part, and somebody must look at it.

> **Note:** Do not use Python's own `hash()`. It gives other numbers for the same text in every new run of the program, and the notes are stored for years.

## Coming Up With The Solution

### Example 1: an edition with "Stop." twice in one section

The first copy hashes the content with 1, the second with 2. In the next edition a page is added in front and one more "Stop." at the end. The first two have 1 and 2 again and keep their notes. The third has 3 and is new.

**Why this example?** Equal parts are common in manuals, because every section repeats the same warning.

### Brute force

Compare all old parts with all new ones. This finds the pairs, but it needs both editions at once, and a stored note has only its ID.

### Optimal

Tidy the white space, write model, path and text as one JSON list, and count how often this content has come. Hash the list with the count and keep the first 30 hex letters. JSON keeps the borders, so `["Seal", "Kit"]` and `["Seal Kit"]` stay different.

## Writing The Solution

Read the input, call `part_ids`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n letters and the extra space is O(p) for p parts.

Common mistake: Putting the page or the place into the ID "to be safe". Two equal parts then differ, but every new edition loses all notes.

**An ID says what a part is, never where it stands today.**
