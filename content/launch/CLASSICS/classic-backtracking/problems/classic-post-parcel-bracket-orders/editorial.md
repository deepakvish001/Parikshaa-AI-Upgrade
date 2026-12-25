## Problem

**Print every balanced string of n pairs whose depth never passes d, in dictionary order.**

```text
Input   Output
3 2     (()())
        (())()
        ()(())
        ()()()
```

Of the five balanced strings of 3 pairs only `((()))` needs three open boxes, so with `d = 2` four strings remain.

## Understand The Problem

- A record has `n` opening and `n` closing brackets.
- At every point, the closing ones are never more than the opening ones.
- The number of boxes open right now is opened minus closed, and it may not pass `d`.

> **Note:** The input promises at most 20000 records, but the number of all bracket strings of this length can be a billion.

## Coming Up With The Solution

### Example 1: two boxes, no limit

For n = 2 and d = 2: write `(`. Then `(` again gives `((`, and only `))` can follow. Back after the first `(`, write `)`: now only `(` then `)` is possible. The records are `(())` and `()()`.

**Why this example?** It shows both choices and the moments where only one character is allowed.

### Brute force

Make all strings of 2n brackets and check each. For n = 15 that is about a billion strings, though only 16384 are wanted.

### Optimal

Keep the counts of opened and closed boxes. Write `(` when `opened < n` and `opened - closed < d`. Write `)` when `closed < opened`. From such a prefix the string can always be completed, so no work is thrown away. Trying `(` first gives dictionary order.

## Writing The Solution

Read the input, call `bracketOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-parcel-bracket-or-run]]

The time complexity is O(n · answers) and the extra space is O(n), not counting the output.

Common mistake: generating everything and filtering at the end, instead of never taking a bad step.

**Prune before you go down, not after you reach the bottom.**
