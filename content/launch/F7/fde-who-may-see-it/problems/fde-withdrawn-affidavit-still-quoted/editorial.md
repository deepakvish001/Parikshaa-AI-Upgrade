## Problem

**Take one file out of an index in which parts may be shared.**

```text
Input
1
{"files": [{"id": "F-7", "parts": ["notice of rent"]}, {"id": "F-9", "parts": ["rent deed", "notice of stay"]}], "steps": [{"find": "notice"}, {"delete": "F-7"}, {"find": "notice"}, {"delete": "F-7"}]}

Output
{"links": 5, "parts": 2, "steps": [["F-7", "F-9"], 1, ["F-9"], 0], "words": ["deed", "notice", "of", "rent", "stay"]}
```

`F-7` has one part. It goes, and its ID leaves the lists of `notice`, `of` and `rent`. Those lists are not empty, because `F-9` uses the words too.

## Understand The Problem

- `files` in a part says who still needs it.
- The words of a part tell you exactly which lists to mend.
- The same deletion may arrive twice.

> **Note:** Saved answers and backups can hold a line of the paper too. An index that is clean is only the first place to look.

## Coming Up With The Solution

### Example 1: a photo studio that shares one page between two orders

Part `P1` is in files A and B, part `P2` only in A. Deleting A leaves `P1` with B, and `P2` goes. The answer is 1. Deleting B afterwards takes `P1`, and again the answer is 1.

**Why this example?** The same page behaves in two ways: it stays with the first deletion and goes with the second.

### Brute force

Forget the index and build it again from the files that are left. It is always right, and for a small office it is even a good plan at night. With millions of parts it is far too slow for one deletion.

### Optimal

List the parts that name the file. Take the name off each. If no file is left, go through the part's own words, take its ID off each list, drop a list that became empty, and drop the part. Only what belongs to this file is touched.

## Writing The Solution

Read the input, call `remove_file`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(parts + words of the parts that go) per deletion and the extra space is O(parts of the file).

Common mistake: Deleting from `index["parts"]` alone. The lists of words then lead to a part that does not exist, and the next search breaks or quotes from a saved copy.

**Whatever put an entry into the index must know how to take it out again.**
