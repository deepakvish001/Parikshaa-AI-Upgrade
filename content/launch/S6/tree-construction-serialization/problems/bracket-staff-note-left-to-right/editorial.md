## Problem

**Read the bracket note and print the badges in roll call order.**

```text
Input                Output
4(2(1)(3))(6()(5))   1 2 3 4 6 5
```

Badge 2 has 1 on the left and 3 on the right, so that team reads 1 2 3. Then comes 4, and then the right team 6 5.

## Understand The Problem

- A number is one person, and the groups after it are the left team and then the right team.
- `()` means the left team is empty while a right team follows.
- Badges can repeat, so people are told apart by their place in the line.

> **Note:** A badge can have several digits. Read all of them as one number.

## Coming Up With The Solution

### Example 1: a right team only on one side

Take 9(4()(7)). Person 9 opens, then person 4. The `()` says 4 has no left team, so 4 is called. Then 7 opens and closes with no group, so 7 is called. The group of 4 closes, which is the first group of 9, so 9 is called. Result 4 7 9.

**Why this example?** The empty pair changes who comes first, which is the usual point of failure.

### Brute force

Cut the note into the two groups by counting brackets and solve each part. Each level scans the text again, so a deep chain costs about the length times the depth.

### Optimal

A person can be written the moment the left side is finished. That moment is visible in the text: at `()`, at the end of the first group, or at the end of a person with no group. One pass with a stack of open people is enough.

## Writing The Solution

Read the input, call `noteOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bracket-staff-note-left-to-rig-run]]

The time complexity is O(length) and the extra space is O(length).

Common mistake: ignoring `()`. Then the next group is counted as the left team, and the order flips.

**A bracket record can often be used directly, without building the tree.**
