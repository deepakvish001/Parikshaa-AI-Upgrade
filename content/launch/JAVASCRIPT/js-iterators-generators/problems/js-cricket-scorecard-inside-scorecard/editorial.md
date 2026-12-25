## Problem

**How can one generator walk groups inside groups, give every ball, and give each group's total after it, without reading ahead?**

```text
Input                      Output
10                         4 1
( match ( over 4 0 ) 6 )   0 2
                           over 4 2
                           6 3
                           match 10 3
                           total 10
```

The match first enters the over: 4, then 0, then the line `over 4`. Only then is the 6 read, and last comes `match 10`.

## Understand The Problem

- The order of values is the order of the words, with a group's line where its `)` stands.
- The second number on a line shows how far the match has been read.

> **Note:** a returned value is not yielded; `for...of` never sees it.

## Coming Up With The Solution

### Example 1: an inner group

Take `( m ( a 2 3 ) 1 )`. The generator for `m` delegates to the one for `a`, which yields 2 and 3, then `a 5`, and returns 5. That 5 is the value of `yield*` in `m`. The ball 1 yields 1 and returns 1. So `m` yields `m 6` and returns 6.

**Why this example?** it shows both channels at once: yielded values go out to the caller, the returned total goes back to the parent.

### Brute force

Walk the tree with an ordinary recursive function that pushes into an array, then yield the array. The lines are the same, but all balls are read before the first value, so the counts are wrong, and asking for one value costs the whole match.

### Optimal

A ball yields its runs and returns them. A group keeps a `total`, and for each part does `total += yield* innings(part)`. `yield*` hands all the inner values straight to the caller, pausing as often as needed, and evaluates to the inner return value. After the loop the group yields its line and returns the total.

## Writing The Solution

Read the input, call `innings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size * depth) and the extra space is O(depth).

Common mistake: writing `yield innings(part)`, which hands out a generator object, or forgetting that `yield*` has a value and counting the totals in a shared variable.

**`yield*` sends values up to the caller and brings the return value back to you.**
