## Problem

**How can one function turn a typed entry into a number without ever crashing on a bad one?**

```text
Input   Output
3       250
250     bad
ten     40
40      total 290 bad 1
```

`250` and `40` convert, so they are printed and added. `ten` makes `int` raise `ValueError`, so the function returns `None` and the program prints `bad`.

## Understand The Problem

- An entry may be empty, and `int("")` also raises `ValueError`.
- `0` and negative numbers are good entries and must stay numbers.

> **Note:** `None` means "no number", which is different from the number `0`.

## Coming Up With The Solution

### Example 1: a mixed list of entries

Take the entries `8`, `x` and `-3`. The first goes into `int` and comes back as 8. The second raises `ValueError`, the `except` block runs and `None` comes back, so `bad` is printed. The third comes back as -3. The total is 5 and there is one bad line.

**Why this example?** it shows that one bad line does not stop the lines after it.

### Brute force

Check the text yourself before converting: an optional sign, then digits, then underscores only between digits. It works, but it is easy to forget a case that `int` accepts, and the code is long.

### Optimal

Python already knows which texts are whole numbers. So just try it: write `return int(text)` inside `try`. When the text is wrong, `int` raises `ValueError`. Catch exactly that error in `except ValueError` and return `None`. The program then continues with the next line.

## Writing The Solution

Read the input, call `read_amount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total characters) and the extra space is O(1).

Common mistake: testing with `text.isdigit()`, which says no to `-20` and `+5`, or returning `0` for a bad entry, which looks like a real amount.

**When checking is hard, try the action and catch the one error it can raise.**
