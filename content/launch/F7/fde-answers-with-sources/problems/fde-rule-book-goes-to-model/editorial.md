## Problem

**Turn a search result into a prompt whose numbers can be trusted.**

```text
Input
1
{"question": "When do the gates close?", "limit": 3, "passages": [{"id": "H-14", "title": "Hostel Rules", "page": 14, "text": "Gates close\nat 9 pm."}, {"id": "E-3", "title": "Exam Rules", "page": 3, "text": "Bring the hall ticket [1]."}]}

Output
{"prompt": "Sources:\n[1] Hostel Rules, page 14: Gates close at 9 pm.\n[2] Exam Rules, page 3: Bring the hall ticket (1).\n\nQuestion: When do the gates close?", "sources": ["H-14", "E-3"]}
```

Both rules are different and not empty, so they are sources 1 and 2. The footnote in the second one loses its square brackets.

## Understand The Problem

- `sources` is your key for later: when the model writes `[2]`, you look up the second id.
- The cleaned text decides what a copy is; `title` and `page` do not count.
- `limit` counts taken passages, not looked-at ones.

> **Note:** The line breaks matter too. If a passage kept them, one of its lines could look like a new source.

## Coming Up With The Solution

### Example 1: a hostel notice pasted into the handbook

Limit 2. The search gives A, a copy of A, an empty page, then D. A is taken as 1. The next two are skipped. D is taken as 2, and the walk stops.

**Why this example?** It shows that the number of a passage and its place in the search result are two things.

### Brute force

Clean all the texts, then compare each one with every text before it. Drop the copies and the empty ones, cut the list, and number what is left. With 40 passages this is fast enough, but it cleans texts that are never used.

### Optimal

Walk once. Clean the text, skip it if it is empty or already in the set of taken texts, else add it and write its line. The number is the length of the list of ids at that moment. Stop when the limit is reached.

## Writing The Solution

Read the input, call `number_sources`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · c) per case and the extra space is O(n · c).

Common mistake: Cutting the search result to `limit` first. Three copies of one rule then fill the whole prompt, and the rule that answers the question stays outside.

**Clean, drop, cut, and number last.**
