## Problem

**Compare the shelf with the index and say, file by file, what is wrong and how urgent it is.**

```text
Input
1
{"now": 720, "grace": 60, "files": [{"id": "F-11", "rev": 1, "changed": 540, "readers": ["@juniors"]}, {"id": "F-12", "rev": 2, "changed": 300, "readers": ["@partners"]}, {"id": "F-13", "rev": 1, "changed": 100, "readers": ["@partners"]}, {"id": "F-14", "rev": 1, "changed": 700, "readers": ["@partners"]}], "parts": [{"file": "F-12", "rev": 1, "part": 1, "of": 1, "readers": ["@partners"]}, {"file": "F-13", "rev": 1, "part": 1, "of": 1, "readers": ["@partners"]}, {"file": "F-10", "rev": 4, "part": 1, "of": 3, "readers": ["@juniors"]}]}

Output
{"late": [["F-11", "missing"], ["F-12", "old"]], "since": 300, "urgent": [["F-10", "gone"]]}
```

`F-10` is only in the index: gone. `F-11` has no parts after 180 minutes: missing. `F-12` stands there in an older revision. The two late files changed at 540 and 300, so `since` is 300.

## Understand The Problem

- The shelf is right, the index is only a copy.
- The clock counts for the last three words, not for the first two.
- One file gets one word, the first that fits.

> **Note:** Send `since` to the desk too. One late file is a bad scan; a `since` of four days is a job that has stopped.

## Coming Up With The Solution

### Example 1: a library whose online list lags behind the shelves

`now` is 100, `grace` 10. Book A changed at 95 and is not in the list: still in time. Book B changed at 95 and was locked to staff, but the list shows it to all: urgent. Book C changed at 40, has parts 1, 1 and 3 of 3: torn, and `since` is 40.

**Why this example?** Two books changed at the same minute, and only one of them can wait.

### Brute force

For each of the five words walk through the shelf and the whole index and collect the files it fits, the weakest word first, so that a stronger one replaces it. This is easy to believe, but every file reads the whole index.

### Optimal

Put the parts into groups by file. Groups without a file on the shelf are gone. For each file ask for readers that are too many; then look at the clock; then ask for no parts, for another revision or too few readers, and for a missing number. Stop at the first yes. Each part is read a few times only.

## Writing The Solution

Read the input, call `check_index`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(files + parts + names) per case and the extra space is O(files + parts).

Common mistake: Counting the parts. Three parts of three sounds complete, but the job wrote part 1 twice and part 2 never.

**Too little may wait for the job; too much may not.**
