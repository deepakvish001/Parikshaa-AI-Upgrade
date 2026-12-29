## Problem

**Write a run that can die in any call, so that the next run repairs the file and goes on.**

```text
Input
2
{"pages": [[{"no": "L-1", "title": "Songs"}, {"no": "L-2", "title": "Star tables"}], [{"no": "L-5", "title": "Boat plans"}]], "cuts": []}
{"pages": [[{"no": "L-1", "title": "Songs"}], [{"no": "L-5", "title": "Boat plans"}]], "cuts": [{"in": "page", "nth": 1}]}

Output
{"file": ["L-1", "L-2", "L-5"], "morning": 0, "too_many_pages": false}
{"file": ["L-1", "L-5"], "morning": 0, "too_many_pages": false}
```

In case 1 nothing goes wrong. In case 2 the first page is asked for twice, which one cut allows.

## Understand The Problem

- After `append` and before `save`, the file knows more than the note. The note is right.
- `finished` is a field of its own: the cursor `None` means the first page as well as the end.
- `keep` can be repeated without harm, so a cut in the middle of the repair costs nothing.

> **Note:** With a database, put the rows and the note into one transaction, and this whole question goes away.

## Coming Up With The Solution

### Example 1: two pages, `[1, 2]` and `[3, 4]`, and a cut while `4` is being written

The note says cursor `p1`, 2 rows. The file has 1, 2, 3. The next run cuts it to 2 rows, asks for `p1`, writes 3 and 4, and saves 4 rows, finished.

**Why this example?** The file holds a row that the note does not know, which is the case that makes records appear twice.

### Brute force

Without power cuts you would append page after page. Every cut must end in the same file, so this is the picture to compare with.

### Optimal

Load the note. If it says finished, return. Cut the file to the number of rows in the note. Then, for each page: ask, append, save the next cursor, the new number of rows and whether it was the last page. At most one page is lost by a cut.

## Writing The Solution

Read the input, call `run_export`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per case besides the pages asked for twice and the extra space is O(1) besides one page.

Common mistake: Saving the cursor first, because it feels safer. Then a cut loses a page, and no later run can know it.

**Write first, note it after, and trust only the note.**
