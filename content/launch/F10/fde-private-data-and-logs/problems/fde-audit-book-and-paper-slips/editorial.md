## Problem

**Check a chained log against itself and against the seals that were kept on paper.**

```text
Input
1
{"lines": [{"n": 1, "body": {"who": "meera", "what": "open R1"}, "digest": "1fc1794cc3cb", "prev": "000000000000", "seal": "07c05bf1d88d"}, {"n": 2, "body": {"who": "b.das", "what": "open R900"}, "digest": "d4a99f4ef761", "prev": "07c05bf1d88d", "seal": "538a06c1d2e8"}, {"n": 3, "body": {"who": "zubin", "what": "open R3"}, "digest": "c371b6b3f9f8", "prev": "538a06c1d2e8", "seal": "531b71513e21"}], "slips": [{"n": 1, "seal": "07c05bf1d88d"}], "emptied": [], "start": "000000000000"}

Output
{"findings": [[2, "body"]], "proven": 1, "window": null}
```

Line 2 has a new body under its old digest, so only `body` is found there. Its seal was not touched and line 3 goes on with it, so the chain itself is whole. The slip at 1 agrees and stands before the finding: 1 is proven, and `window` is `null`.

## Understand The Problem

- A finding belongs to the line that is wrong, not to those after it.
- The digest lets a body be emptied without breaking the chain.
- `window` speaks about the slips only, `findings` about the book only.

> **Note:** The slip must be out of reach of those who can write the file. A slip in the same folder proves nothing.

## Coming Up With The Solution

### Example 1: a careful forger

Four lines, slips at 2 and 4. He changes line 3 and works out the seals of 3 and 4 again. The walk finds nothing. Slip 2 agrees, slip 4 does not, so the window is 3 to 4 and 2 is proven.

**Why this example?** The book alone looks perfect; only the paper disagrees.

### Brute force

Ask one question at a time over the whole book and sort the answers, then test every slip together with all before it. Each part is plain, but the same lines are read again and again.

### Optimal

Walk once with the last number and the written seal, and ask the five questions at each line. Remember the seal of each number. Then walk over the slips and stop at the first that does not agree; before that, `proven` moves on as long as the slip stands before the first finding.

## Writing The Solution

Read the input, call `check_book`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + s) per case and the extra space is O(n).

Common mistake: Going on with the seal a line should have had. One change then looks like two, and one with new seals after it looks like a book full of faults.

**A chain shows careless changes; a seal kept elsewhere shows the careful ones.**
