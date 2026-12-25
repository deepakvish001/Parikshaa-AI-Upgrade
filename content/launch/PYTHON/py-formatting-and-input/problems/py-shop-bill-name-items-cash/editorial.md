## Problem

**How do you split a line into a name, any number of prices and the cash?**

```text
Input               Output
2                   asha 3 100 51
asha 40 100 9 200   ravi 0 0 50
ravi 50
```

For `asha` the prices are 40, 100 and 9, the costliest is 100, and 200 minus 149 is 51.

## Understand The Problem

- Only the two ends have a fixed meaning.
- The number of prices can be zero, and then `max` has nothing to choose from.

> **Note:** the words from `split` are text until you turn them into `int`.

## Coming Up With The Solution

### Example 1: a small purchase

Take `neha 15 8 30`. The words are `neha`, `15`, `8`, `30`. `name` gets the first, `cash` gets the last, and the star collects `15` and `8`. There are 2 items, the costliest is 15, and the change is 30 minus 23, which is 7.

**Why this example?** it shows which words each of the three names receives.

### Brute force

Run an index from the second word to the one before last, counting, adding and keeping the largest yourself. It is correct, but the limits of the loop are easy to get wrong by one.

### Optimal

Python can unpack a list into names. A name with a star takes everything that the other names leave, so `name, *words, cash` needs only two words and works for any number in between. Turn the middle into numbers, then use `len`, `sum` and `max` with `default=0`. `print(*result)` uses the star the other way round and prints the values with spaces.

## Writing The Solution

Read the input, call `settle`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length of the line) and the extra space is O(length of the line).

Common mistake: taking the maximum of the words, where `"9"` is larger than `"100"`.

**Name the ends and let the star hold the middle.**
