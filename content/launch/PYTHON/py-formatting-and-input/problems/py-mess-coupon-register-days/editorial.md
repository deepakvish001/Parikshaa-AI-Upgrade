## Problem

**How do you read every line, empty ones too, when the number of lines is not given?**

```text
Input      Output
20 30 15   3 65
           0 0
50 -10     2 40
           3 105
```

The empty second line becomes an empty list, so it prints `0 0`, and the three days total 105.

## Understand The Problem

- The end of the input is the only sign that the register is over.
- An empty line is a real day and must stay in the list.

> **Note:** `split()` and `split(" ")` are different on an empty line.

## Coming Up With The Solution

### Example 1: a week with a holiday

Take the lines `5 5`, then an empty one, then `12`. The first becomes `[5, 5]`, the second `[]`, the third `[12]`, and then the input ends, so the loop stops. The program prints `2 10`, `0 0`, `1 12` and finally `3 22`.

**Why this example?** the holiday in the middle shows that an empty line is not the end.

### Brute force

Call `input()` in an endless loop and catch `EOFError` to stop. It is correct, only longer: you must remember the `try` and the `break`.

### Optimal

A file can be used in a `for` loop, and `sys.stdin` is a file. It gives one line at a time, with its newline, and stops at the end. `split()` with no argument removes the newline and any spaces, and gives an empty list for an empty line. `map(int, ...)` turns the words into numbers.

## Writing The Solution

Read the input, call `read_days`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total) and the extra space is O(total).

Common mistake: stopping at the first empty line, as if an empty line meant the end of the input.

**Read until the input ends, not until a line looks empty.**
