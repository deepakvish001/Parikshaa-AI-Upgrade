## Problem

**How do you collect every piece of text that lies between `<<` and the next `>>`?**

```text
Input                            Output
2                                2|torn page|late
DBMS <<torn page>> ok <<late>>   0
OS <<marks>
```

In the first line each `<<` is closed by the nearest `>>`, which gives `torn page` and `late`. In the second line a single `>` does not close anything, so there is no remark.

## Understand The Problem

- The nearest `>>` closes a remark, not the last one in the line.
- Empty remarks count too.

> **Note:** inside a remark one angle character is ordinary text.

## Coming Up With The Solution

### Example 1: two remarks on one line

Take `<<new>> and <<old>>`. A greedy `<<(.*)>>` first runs to the end of the line and then steps back until `>>` fits. It stops at the last `>>` and returns `new>> and <<old`. The lazy `<<(.*?)>>` tries `>>` after every character, so it stops after `new`, and the next search finds `old`.

**Why this example?** with only one remark both patterns agree, so the mistake hides.

### Brute force

Use `indexOf` to find `<<`, then `indexOf` for `>>` from there, slice the text and move on. It is correct, only longer to write.

### Optimal

Capture the inside with the lazy group `(.*?)`. Add the `g` flag and pass the pattern to `matchAll`, which returns one match object after another, each with its groups. `Array.from` with a mapping function turns them into the list of group 1 texts. The star allows zero characters, so an empty remark is found.

## Writing The Solution

Read the input, call `remarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * L * L) in the worst case and the extra space is O(total length).

Common mistake: using `.+?`, which must take one character; on `<<>>` it walks past the closing mark.

**Between two delimiters, ask for the shortest text.**
