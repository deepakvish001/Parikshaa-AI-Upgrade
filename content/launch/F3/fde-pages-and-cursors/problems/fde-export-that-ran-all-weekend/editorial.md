## Problem

**Follow the cursors, keep every number once, and stop for the first of three reasons.**

```text
Input
2
{"most": 50, "pages": [{"at": null, "rows": [{"no": "T-4", "title": "Silk saree"}, {"no": "T-6", "title": "Cotton shawl"}], "next": "k2"}, {"at": "k2", "rows": [{"no": "T-6", "title": "Cotton shawl"}, {"no": "T-9", "title": "Woollen cap"}], "next": null}]}
{"most": 50, "pages": [{"at": null, "rows": [{"no": "T-1", "title": "Ikat dupatta"}], "next": "k5"}, {"at": "k5", "rows": [{"no": "T-2", "title": "Block print"}], "next": "k5"}]}

Output
{"calls": 2, "ended": "done", "nos": ["T-4", "T-6", "T-9"]}
{"calls": 2, "ended": "loop", "nos": ["T-1", "T-2"]}
```

In case 1 the second page has no `next`, so the export is done. In case 2 the cursor `k5` comes back on its own page.

## Understand The Problem

- "Already sent" means at any time, not only in the call before.
- The rows of the last page are kept, whatever the reason to stop.
- `None` is the end; `0` is a cursor.

> **Note:** Report "loop" and "limit" loudly in real work. An export that stops early and says nothing is worse than one that never stops.

## Coming Up With The Solution

### Example 1: first page → `a` → `b` → `c` → `a`

Four calls are made, with `None`, `a`, `b` and `c`. The page behind `c` gives `a`, which is among the cursors sent. Its rows are kept, and the word is `loop`.

**Why this example?** The circle has three pages, so looking one cursor back would not find it.

### Brute force

Draw the whole chain of pages and search all pages passed at every step. It gives the right answer, but it needs the server's side of the story.

### Optimal

Keep two sets, one for the cursors sent and one for the numbers kept. After each page take the new rows, then test the three reasons in the given order. Each test is one look into a set.

## Writing The Solution

Read the input, call `safe_export`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case, r rows received and the extra space is O(r).

Common mistake: Stopping when a page brings nothing new. A page of repeated rows, or an empty one, happens in healthy exports too, and the rest of the catalogue is lost.

**Remember what you have sent, and always have a last line of defence.**
