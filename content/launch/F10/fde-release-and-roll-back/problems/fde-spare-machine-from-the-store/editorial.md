## Problem

**Choose the newest format that no machine in service can stumble over, and say who holds back the newer ones.**

```text
Input
1
{"server": [3, 4, 5, 6], "machines": [{"name": "TM-07", "seen": 0, "reads": [3, 4, 5, 6], "fallback": [3, 4, 5, 6]}, {"name": "TM-02", "seen": 1, "reads": [3, 4, 5], "fallback": null}, {"name": "TM-05", "seen": 0, "reads": [3, 4, 5], "fallback": [3, 4, 5]}], "away_days": 7}

Output
{"before_return": [], "held_back": [[6, ["TM-02", "TM-05"]]], "write": 5}
```

Two machines do not read 6, so 6 is held back by them. 5 is in every list, so the server writes 5.

## Understand The Problem

- A machine with a previous software is really two machines, and both must read the table.
- `null` and an empty list differ: no fallback, and a fallback that reads nothing.
- `held_back` is the work list of the next visit.

> **Note:** Add the new reader everywhere first, and only later the new writer. Then the change can be taken back at any time.

## Coming Up With The Solution

### Example 1: a small station with two machines

The server writes 7, 8 and 9. `TM-1` reads 7, 8, 9 and falls back to 7, 8. `TM-2` reads 7 and 9. 9 is stopped by `TM-1`, 8 by `TM-2`, and 7 is fine for both. So `write` is 7.

**Why this example?** 8 is lower than both machines' highest format and still cannot be used.

### Brute force

Cut all sets together, take the largest that is left, and build the lists in a second round. As quick, but the work is done twice.

### Optimal

Go down from the highest format. List the counted machines that do not understand it. An empty list ends the search, and all lists before it are `held_back`. Then check the away machines against the chosen format.

## Writing The Solution

Read the input, call `choose_format`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(f · m) for f formats and m machines and the extra space is O(m) beside the answer.

Common mistake: Taking the smallest of all highest numbers. Formats are dropped too, so that number may be unknown to somebody.

**Trust the lists, count the fallback, and never let a number stand for "everything below".**
