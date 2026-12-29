## Problem

**Say whether a person may open a file, and show the chain of groups that decides it.**

```text
Input
1
{"groups": {"@appeals": ["@interns", "rohan"], "@interns": ["meera"], "@partners": ["vikram"]}, "asks": [{"person": "meera", "readers": ["@appeals", "@partners"], "walls": []}, {"person": "vikram", "readers": ["vikram", "@partners"], "walls": ["@appeals"]}, {"person": "rohan", "readers": ["@interns"], "walls": []}]}

Output
[{"open": true, "way": ["meera", "@interns", "@appeals"]}, {"open": true, "way": ["vikram"]}, {"open": false, "way": []}]
```

`@appeals` is on the list. It holds `@interns`, and `@interns` holds Meera, so the way has three names. Vikram's own name is the shortest way there is.

## Understand The Problem

- Being in a group passes from the inner group to the outer one, never back.
- A wall is stronger than any right to read.
- The way matters as much as yes or no: it tells the partner which group to mend.

> **Note:** Before you answer the partner, look at the way with him. Usually one group was put into another for a single afternoon and forgotten.

## Coming Up With The Solution

### Example 1: a school where the cricket team is in the sports club

Asha is in `@team`, `@team` is in `@club` and in `@tour`, and `@club` is in `@school`. For the list `@school`, the levels are `@team`, then `@club` and `@tour`, then `@school`: a way of four names.

**Why this example?** Two groups on one level show that a level is finished before the next one begins.

### Brute force

Give every group the best way known so far, and go over the whole directory until nothing gets better. This is correct even with circles, but it reads every group once more for every level.

### Optimal

Turn the directory around once: for each name, the groups that hold it, in alphabetical order. Then keep a queue of ways that starts with the person. Take the first way; if its last name is on the list, it is the answer. Otherwise add each group not reached before. Do this for the walls and then for the readers.

## Writing The Solution

Read the input, call `explain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g · m) per question and the extra space is O(g · depth).

Common mistake: Following groups without noting which were visited. It works until the day someone puts the department into its own team, and then the helper hangs for everybody.

**Go level by level, enter each group once, and ask the walls first.**
