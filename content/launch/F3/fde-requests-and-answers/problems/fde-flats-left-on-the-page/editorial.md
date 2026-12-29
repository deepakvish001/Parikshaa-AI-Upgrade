## Problem

**After each answer decide whether the page takes a new number, loses its number, or keeps the old one.**

```text
Input
1
{"old": 14, "answers": [{"status": 200, "body": "{\"available\": 12}"}, {"status": 503, "body": "Service down"}, {"status": 200, "body": "{\"available\": 11}"}]}

Output
{"shown": [12, 12, 11]}
```

The page starts with 14. The first answer is a 200 with 12, the 503 changes nothing, and the last 200 brings 11.

## Understand The Problem

- `status` says what kind of answer this is, and `body` has a meaning only after that.
- `None` means that the page shows no number, which is not the same as `0`, sold out.
- `old` is what a buyer sees now, and it is better than a guess.

> **Note:** In a real portal you would also keep the time of the last good answer, so that a number of last week is not shown as if it were fresh.

## Coming Up With The Solution

### Example 1: a small project on a busy Sunday

The page says 5. A 429 arrives with `{"available": 0}`: keep 5. A 200 arrives with 4: show 4. A 404 arrives: show no number.

**Why this example?** All three branches are used once, and the tempting `0` comes with the wrong status.

### Brute force

For every hour, walk back to the last 200 or 404 and use it. The numbers are right, but the same old answers are read again and again.

### Optimal

Check `status` before touching the body. For 200, parse the JSON and return `available`. For 404 return `None`. In every other case return `old`. The body of a failed call is never parsed, so a web page or an empty text cannot break the program.

## Writing The Solution

Read the input, call `page_after`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per answer and the extra space is O(1).

Common mistake: Opening the body first because it has the right field name. An error answer can carry the same field with a value that nobody counted.

**The status tells you whether there is anything to read.**
