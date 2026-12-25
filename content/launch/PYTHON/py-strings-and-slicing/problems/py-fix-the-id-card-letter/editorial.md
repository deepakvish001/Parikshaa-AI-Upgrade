## Problem

**How do you make a corrected copy of a code while all older versions stay as they were?**

```text
Input   Output
ROLL7   TOLL7
3       TOLL9
0 0 T   ROXL7
1 4 9   ROLL7
0 2 X
```

Version 1 is `TOLL7`, made from `ROLL7`. Version 2 changes version 1 to `TOLL9`. Version 3 goes back to version 0 and gets `ROXL7`, which proves version 0 never changed.

## Understand The Problem

- Every correction reads an older version and makes a new string.
- A negative position counts from the end, and a position outside the code changes nothing.

> **Note:** assigning to `code[p]` raises an error, because strings cannot be edited.

## Coming Up With The Solution

### Example 1: a negative position

Take `MESS4` and position `-2`. The length is 5, so `-2` means position 3, the letter `S`. The part before it is `MES`, the new letter is `T`, and the part after it is `4`. Joined they give `MEST4`. If we sliced with `-2` itself, the part after would be `code[-1:]`, which happens to work, but with `-1` it would be `code[0:]`, the whole code.

**Why this example?** it shows why the position is fixed before slicing.

### Brute force

Make a list of the characters, set one item and join the list back. This is correct, and lists can be edited, but it takes an extra step for every correction.

### Optimal

First check `-n ≤ p < n`; if not, return `code` as it is. If p is negative, add n. Then return `code[:p] + c + code[p + 1:]`. Each slice makes a fresh piece and the plus signs make a new string, so the old version stays safe. One correction costs time in the length of the code.

## Writing The Solution

Read the input, call `change_letter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(q * n).

Common mistake: forgetting that `code[-1 + 1:]` is the whole string.

**Never change a string; build the new one you want.**
