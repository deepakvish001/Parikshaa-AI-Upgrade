## Problem

**How do you read a whole line that comes right after a number?**

```text
Input        Output
2            12 [Asha Verma] 10
12           7 [Ravi] 4
Asha Verma   empty 0
7
Ravi
```

The first passenger has seat `12` and the line `Asha Verma`, ten characters with the space. The second has seat `7` and `Ravi`. Nothing is empty, so the last line says `empty 0`.

## Understand The Problem

- The name is a whole line, not a word.
- Spaces at the start and an empty line are real data here.

> **Note:** `>>` and `getline` treat the newline differently.

## Coming Up With The Solution

### Example 1: the newline left behind

Take the input `25`, newline, `Sunil Jha`. `in >> seat` takes `25` and stops just before the newline. A `getline` now sees the newline at once and returns an empty string. If we first ignore everything up to and including that newline, `getline` starts at `S` and returns `Sunil Jha`.

**Why this example?** the empty name in the old program was the unread end of the seat line.

### Brute force

Read the whole input as a list of lines and take two lines for each passenger. It works, but the function is given a stream and must take just one passenger from it.

### Optimal

Read the seat with `>>`. Then call `in.ignore` with a very large count and `'\n'`, which throws away the rest of the seat line, newline included. Then one `getline` reads the name exactly as typed, with all its spaces, even when the line is empty.

## Writing The Solution

Read the input, call `readPassenger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(length of one name).

Common mistake: using `getline(in >> ws, name)`. It fixes the common case, but `ws` skips every space and newline, so leading spaces vanish and an empty name swallows the next seat number.

**After `>>`, finish the line before you read the next one.**
