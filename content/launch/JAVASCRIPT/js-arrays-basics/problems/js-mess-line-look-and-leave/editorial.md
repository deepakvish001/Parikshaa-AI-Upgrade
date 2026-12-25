## Problem

**How do you read a part of an array, and how do you cut it out?**

```text
Input                  Output
4 3                    ravi meena
ravi meena sonu tara   sonu
look 1 2               ravi
take 3 1               meena tara
take 1 1
```

The look returns the first two names and keeps all four. The first take removes the third name, and the second removes the front name.

## Understand The Problem

- `look` must leave the array untouched.
- `take` must change the very array it was given, because the program uses it again.

> **Note:** making a new array inside `take` and keeping it there changes nothing outside.

## Coming Up With The Solution

### Example 1: a short line

Take the line `a b c d e`. `look(line, 2, 3)` is `line.slice(1, 4)`, which gives `b c d`, and the line still has five names. `take(line, 2, 3)` is `line.splice(1, 3)`, which gives the same `b c d`, but now the line is `a e`.

**Why this example?** both calls return the same names, and only one of them changes the line.

### Brute force

Walk over the line, push each name into either `got` or `rest`, and copy `rest` back into the line for a take. It works, but it is long and easy to get wrong.

### Optimal

`slice(pos - 1, pos - 1 + k)` copies from the start index up to, but not including, the end index. `splice(pos - 1, k)` takes a start and a count, removes those items in place and returns them. Both are happy when the array ends early.

## Writing The Solution

Read the input, call `take`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(k).

Common mistake: writing `slice(pos - 1, k)`, which is right only when `pos` is 1.

**slice reads, splice cuts.**
