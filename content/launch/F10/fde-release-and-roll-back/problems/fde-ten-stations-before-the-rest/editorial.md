## Problem

**Tell each station which version to run tonight while a release is still spreading.**

```text
Input
1
{"stations": [{"name": "Lake Road", "runs": "5.8.0", "model": 3, "lane": "early"}, {"name": "Fort Gate", "runs": "5.8.0", "model": 3, "lane": "careful"}, {"name": "Old Town", "runs": "5.8.0", "model": 1, "lane": "early"}], "releases": [{"version": "5.8.0", "percent": 100, "needs_model": 1, "state": "open"}, {"version": "5.9.0", "percent": 10, "needs_model": 2, "state": "open"}]}

Output
["5.9.0", "5.8.0", "5.8.0"]
```

At 10 percent only the early lane is sure to get `5.9.0`. The careful station stays, and the station with model 1 cannot run it.

## Understand The Problem

- Pause and withdrawal differ: one stops the spread, the other calls the version back.
- Going back needs no rule of its own: the withdrawn version drops out and the next one is the newest.
- `None` means that a person must look.

> **Note:** A careful station that must leave a withdrawn version may land two versions back, as it only takes what is out for everybody.

## Coming Up With The Solution

### Example 1: a board with three versions

`6.2.0` is open at 25 percent, `6.1.0` paused, `6.0.0` out for all. A normal station with bucket 40 runs `6.0.0`: `6.2.0` says no since 40 is not below 25, `6.1.0` is paused, so it stays at `6.0.0`. At 50 percent it moves to `6.2.0`.

**Why this example?** It passes three rules in one evening.

### Brute force

Sort the board, newest first, and test the rules one release at a time until one fits. It is right and nearly as quick.

### Optimal

Write the rules as one function in the given order, each with its return. Collect the versions with a yes and take the maximum by three numbers.

## Writing The Solution

Read the input, call `version_for`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) per station and the extra space is O(1).

Common mistake: Asking for the pause before asking what the station runs. Then a pause sends stations back, which nobody ordered.

**Keep the question "may it?" apart from "which is newest?", and going back comes for free.**
