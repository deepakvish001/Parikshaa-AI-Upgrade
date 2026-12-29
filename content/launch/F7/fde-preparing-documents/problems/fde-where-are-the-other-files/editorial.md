## Problem

**Give every file of the folder one place: taken, or left out with one reason.**

```text
Input
1
{"files": [{"name": "tr20-c.pdf", "model": "TR-20", "lang": "en", "rev": 3, "status": "final", "pages": 40, "letters": 52000, "sum": "a1"}, {"name": "tr20-b.pdf", "model": "TR-20", "lang": "en", "rev": 2, "status": "final", "pages": 38, "letters": 50000, "sum": "b7"}, {"name": "tr20-c (1).pdf", "model": "TR-20", "lang": "en", "rev": 3, "status": "final", "pages": 40, "letters": 52000, "sum": "a1"}, {"name": "tr40-german.pdf", "model": "TR-40", "lang": "de", "rev": 1, "status": "final", "pages": 30, "letters": 41000, "sum": "c2"}], "languages": ["en", "hi"]}

Output
{"left": [["tr20-b.pdf", "old", "tr20-c.pdf"], ["tr20-c (1).pdf", "copy", "tr20-c.pdf"], ["tr40-german.pdf", "language", null]], "take": ["tr20-c.pdf"]}
```

`tr20-b.pdf` has rev 2 and there is a readable rev 3. `tr20-c (1).pdf` has the same text as a taken file. German is not a language of the search.

## Understand The Problem

- `take` and `left` together have as many entries as the folder has files. This is the first check to show the customer.
- `instead` turns "it is not there" into "read this one".
- Two files with the same newest rev and different text are both needed.

> **Note:** The list belongs in the hands of the customer every time the folder is read, not only when he asks.

## Coming Up With The Solution

### Example 1: a model with rev 1 final, rev 2 scan, rev 3 draft

Rev 3 gets `draft` and rev 2 gets `scan`. Among the files left in, rev 1 is alone, so it is the newest and is taken. The manifest shows that a better file is needed, and the mechanic still has a manual.

**Why this example?** Taking the biggest rev of all files would leave this model with nothing.

### Brute force

Look through the whole folder for each file. It is right and easy to read. At 200 files nobody notices the cost, at 200000 everybody does.

### Optimal

Write the first three rules as a small function. In the first pass remember the newest file of each group, only from files that pass it. In the second pass give the reasons in order, and keep a dict of taken texts for the copies.

## Writing The Solution

Read the input, call `take_in`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) for n files and the extra space is O(n).

Common mistake: Working out the newest rev first and dropping drafts and scans afterwards. Then the old file is out because of the new one, and the new one is out too.

**A document may only be replaced by one that you can really use.**
