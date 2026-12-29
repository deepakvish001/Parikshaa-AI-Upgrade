## Problem

**For each setting find the value in use and say which place it came from.**

```text
Input
1
{"defaults": {"refresh_seconds": 60, "beds_per_page": 8, "title": "Ward"}, "file": {"refresh_seconds": 15, "refresh_rate": 5}, "env": {"title": "Karur, first floor"}}

Output
{"beds_per_page": {"from": "default", "value": 8}, "refresh_seconds": {"from": "file", "value": 15}, "title": {"from": "env", "value": "Karur, first floor"}}
```

15 comes from the file, the title from the environment, and 8 is the default, because nobody set `beds_per_page`.

## Understand The Problem

- Only the names in `defaults` are settings; a misspelt name in a file does nothing.
- `null` sends the search to the next place.
- `from` is what the helpdesk needs on the telephone: it says where to go and change the value.

> **Note:** Many real programs print this very table when they start.

## Coming Up With The Solution

### Example 1: a pharmacy counter's printer

The default is `copies` 2, the file says 1 and the environment says 0. The search opens the environment first and finds 0. That is a value, so it stops: 0 copies, from `env`.

**Why this example?** The 0 shows that a value and "not set" are different things.

### Brute force

Copy all defaults, write the file's values over them, then the environment's. The last writer wins, so the order of writing is the order of power turned round. It is just as fast here; you must only skip unknown names and `null` twice.

### Optimal

Go over the names in `defaults`. Ask the environment, then the file, and stop at the first value that is not `None`. If neither has one, take the default. Store the place together with the value.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d) per server, d the settings in defaults and the extra space is O(d).

Common mistake: Writing `env.get(name) or file.get(name) or default`. It looks neat, and it turns a chosen `false` back into `true`.

**Print where each setting came from, and half of the "it ignores my file" calls end in a minute.**
