## Problem

**Decide whether the whole code fits the whole slip pattern.**

```text
Input   Output
kaaj    YES
ka*.
```

The code `kaaj` is matched by `k`, then `a*` with two letters, then `.` with `j`, so the answer is `YES`.

## Understand The Problem

- The match must use every letter of the code and every sign of the pattern.
- `*` works only together with the sign before it.
- A starred sign may take zero letters.

> **Note:** Nobody knows in advance how many letters a star should take. That choice is what a table handles.

## Coming Up With The Solution

### Example 1: a star that must not be greedy

Take code `ttt` and pattern `t*t`. The unit `t*` could take all three letters, but then the last `t` has nothing left. If it takes two, the last `t` takes the third. So the answer is yes.

**Why this example?** Taking as much as possible fails here, so the choice cannot be made by a greedy rule.

### Brute force

Try each count of letters for every star and go back on failure. With hundreds of stars this repeats the same places an enormous number of times.

### Optimal

Let row `i` say, for every `j`, whether the first `i` letters fit the first `j` signs. A plain letter or a dot needs a match and the earlier row at `j - 1`. A starred unit is either skipped (`cur[j - 2]`), or it takes this letter and stays (`prev[j]`). Row 0 is true only for prefixes made of starred units.

## Writing The Solution

Read the input, call `fitsSlip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-address-pa-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: forgetting that a star may take zero letters, above all in the very first row.

**A pattern with a repeat sign is a table over two prefixes.**
