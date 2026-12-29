## Problem

**Give each person the best `k` files out of those they may open.**

```text
Input
2
{"person": {"name": "meera", "groups": ["@interns"]}, "words": ["bail", "order"], "k": 2, "files": [{"id": "F-14", "text": "order on costs", "readers": ["@interns"]}, {"id": "F-20", "text": "bail order of may", "readers": ["@partners", "meera"]}, {"id": "F-31", "text": "rent deed", "readers": ["@interns"]}]}
{"person": {"name": "vikram", "groups": ["@partners"]}, "words": ["will"], "k": 3, "files": [{"id": "F-31", "text": "rent deed", "readers": ["@partners"]}]}

Output
["F-20", "F-14"]
[]
```

`F-20` has both words and Meera's own name among its readers. `F-14` has one word. `F-31` has none, so it is no result, although she may open it.

## Understand The Problem

- The right may come from the person's name or from any one group.
- A missing list, `null` and an empty list all mean nobody.
- `k` limits what is shown, not what is looked at.

> **Note:** In a real search engine the rights go into the query as a filter, so that the engine itself never brings back a closed file.

## Coming Up With The Solution

### Example 1: a clerk in the land records team

`k` is 1. `F-1` (partners only) has 3 of the words, `F-2` (land team) has 2, `F-3` (land team) has 1. The clerk's files are `F-2` and `F-3`, so the answer is `F-2`. Cutting first would have kept only `F-1`, and then nothing.

**Why this example?** It shows that one strong file that is closed can push out everything that is open.

### Brute force

Walk through the scores from the highest down to 1, and at each score pick the files in the order of their IDs that hold so many words and may be opened. It is right, but it reads every text once for every score.

### Optimal

Put the person's name and groups into one set. Skip each file whose readers share nothing with that set. Score the others with sets of whole words, sort by score and ID, and cut to `k` as the last step. Each text is read once.

## Writing The Solution

Read the input, call `search`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f · w + f log f) per case and the extra space is O(f).

Common mistake: Treating a file without a list as open to all. When nobody has said who may read a file, the safe answer is nobody, and a clerk hears about it soon enough.

**Rights decide what is searched, not what is left over at the end.**
