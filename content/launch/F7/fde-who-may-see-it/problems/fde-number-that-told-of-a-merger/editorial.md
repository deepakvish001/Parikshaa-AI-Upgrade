## Problem

**Make a page of results that would be the same, letter by letter, if the closed files did not exist.**

```text
Input
2
{"person": {"name": "omar", "groups": ["@trainees"]}, "size": 2, "cap": 100, "files": [{"id": "F-3", "score": 8, "readers": ["@trainees"]}, {"id": "F-1", "score": 5, "readers": ["omar"]}], "between": []}
{"person": {"name": "omar", "groups": ["@trainees"]}, "size": 2, "cap": 1, "files": [{"id": "F-3", "score": 8, "readers": ["@trainees"]}, {"id": "F-2", "score": 8, "readers": ["@trainees"]}, {"id": "F-1", "score": 5, "readers": ["omar"]}], "between": []}

Output
[{"count": 2, "hits": [["F-3", 8], ["F-1", 5]], "next": null}]
[{"count": 1, "hits": [["F-2", 8], ["F-3", 8]], "next": ["F-3", 8]}]
```

In case 1 the second and last visible file is on the page, so `next` is empty. In case 2 a third file follows, and the cursor names `F-3`, which Omar has just seen. The count stops at `cap`.

## Understand The Problem

- `engine.total()` is true for the firm and a leak for the reader.
- `next` promises a file that this person can really open.
- The cursor is a place in the order, given by a row already shown.

> **Note:** Suggestions while typing, filters with numbers beside them and the time an answer takes can leak in the same way. Ask the same question of each.

## Coming Up With The Solution

### Example 1: a hospital's list of appointments, seen from the front desk

Scores and rights in order: 9 closed, 8 open (`A`), 8 closed, 5 open (`B`), 5 closed. With `size` 1 the first page shows `A`, count 2, next `A`. If `A` is closed now, the next page starts behind (8, `A`): it shows `B`, count 1, next empty.

**Why this example?** Closed rows stand before, between and behind the open ones, and none of them can be felt.

### Brute force

Build a firm without the closed files and make the simplest page there. This is the meaning of the task written as code. It sorts everything again for each page, while the engine has done that already.

### Optimal

Read batch after batch. Skip what may not be opened. Count each open file, and collect those behind the place until there are `size + 1`. The extra one is never shown, it only decides whether there is a `next`. Stop early when count and page are both settled.

## Writing The Solution

Read the input, call `page`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f) per page and the extra space is O(cap + size).

Common mistake: Asking whether the engine has more hits instead of whether this person has. Filtering was perfect, and the empty second page still told the story.

**Every number on the page must come from the rows that this reader may see.**
