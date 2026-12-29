## Problem

**Give each call of the agent one of three verdicts by how often the same call was asked before.**

```text
Input
1
{"calls": [{"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "search_boats", "args": {"place": "Alappuzha", "nights": 1}}, {"tool": "weather", "args": {}}], "changing": ["hold_boat"], "limit": 2}

Output
["run", "run", "warn", "stop"]
```

The search was asked 0, 1, 2 and 3 times before, and `limit` is 2. That gives `run`, `run`, `warn` and `stop`.

## Understand The Problem

- The count is over the whole chat, not only over the call before.
- The model writes the fields of the args in any order it likes.
- After a hold ran, a question about boats may have a new answer.

> **Note:** The warning is worth its place. Most models change their way after "you asked this already, the answer is above", and only a few must be stopped.

## Coming Up With The Solution

### Example 1: an agent between a boat and its price

`limit` is 1. `price` runs, `hold_boat` runs and sets the price back to 0, `price` runs again, and a third `price` gets the warning.

**Why this example?** It shows that the same question can be right once more, but not for ever.

### Brute force

For each call walk back and compare it with all calls before it. With 80 calls this is fast enough, but each comparison must go through the whole args.

### Optimal

Turn a call into one text with `json.dumps(..., sort_keys=True)`, which sorts the fields at every depth and keeps `1`, `"1"` and `true` apart. Count these texts in two dicts, one for changing tools and one for the rest. When a changing call runs, empty the second dict.

## Writing The Solution

Read the input, call `watch_calls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total size of the calls) and the extra space is O(number of different calls).

Common mistake: Comparing args as Python dicts. The order of fields is then no problem, but `{"ac": True}` equals `{"ac": 1}`, and a dict cannot be a key.

**A repeated question may be fine after a change; a repeated change needs a reason.**
