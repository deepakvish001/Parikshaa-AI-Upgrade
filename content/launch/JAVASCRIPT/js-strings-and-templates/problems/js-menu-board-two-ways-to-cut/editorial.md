## Problem

**Which string method matches each person's way of counting?**

```text
Input      Output
dalroti    [dal]
2          [roti]
back 0 3
swap 7 3
```

On `dalroti` the cook's `0 3` gives `dal`. The manager's `7 3` is turned into `3 7` and gives `roti`.

## Understand The Problem

- The same two numbers can give two different pieces.
- A number beyond the length is safe in both ways; neither method throws an error.

> **Note:** the end position is never part of the piece.

## Coming Up With The Solution

### Example 1: one request asked twice

Take `kheer` and the numbers `-3` and `5`. The cook's way turns `-3` into position 2 and takes `eer`. The manager's way turns `-3` into `0` and takes the whole `kheer`.

**Why this example?** a single negative number is enough to separate the two methods.

### Brute force

Write the rules yourself: add the length to negative numbers or replace them by zero, limit both to the length, swap when needed, and collect the characters in a loop. It is a good exercise but long, and one forgotten rule breaks it.

### Optimal

The two ways are already in the language. `slice(start, end)` counts negative numbers from the end and returns an empty string when the start is not before the end. `substring(start, end)` changes negative numbers to `0` and swaps the ends when the start is larger. So choose by `way`. Both return a new string and leave `text` as it was.

## Writing The Solution

Read the input, call `cutStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * length) and the extra space is O(length).

Common mistake: using one method for both people because they agree on ordinary positive numbers.

**Reach for `slice` to count from the end; remember that `substring` swaps.**
