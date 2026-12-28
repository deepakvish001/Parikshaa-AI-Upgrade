## Problem

**Run five counting checks on a page in a fixed order and print the first one it fails, or keep.**

```text
Input                                                Output
2                                                    keep
1                                                    repeats
The mill workers met on Monday to ask for more pay
3
Rates of rice and wheat today
Rates of rice and wheat today
Ask at the grain shop near the station
```

Page 1 has 11 words with 40 characters, so the mean length 3.6 is fine, no symbols, no dots, no repeats: kept. Page 2 passes four checks, and its repeated line gives 4 · 1 > 3.

## Understand The Problem

- A word is a run of non-space characters, so `--` is a word too.
- Every mark is strict: exactly on the mark passes.
- Only the first failed check is printed.

> **Note:** Real cleaning pipelines use the same kind of rules: too short, odd word lengths, too many symbols, lines cut with dots, lines repeated. They are cheap, so they run on billions of pages before any costly model sees them.

## Coming Up With The Solution

### Example 1: a page of cricket scores

Four score lines: "IND 245/6 (50) ...", "PAK 240/9 (50) ...", "SL 198 (46.2) ...", "BAN 201/8 (50) ...". W = 16, C = 59, mean 3.7, fine. Symbols: slashes, brackets and dots, S = 24, and 5 · 24 = 120 > 59, so the verdict is symbols, before the ellipsis check that would also fail.

**Why this example?** Two checks fail here, and the order decides which one is printed.

### Brute force

Build words character by character and compare each line with every earlier one. With 400 lines that is about 80,000 line compares a page, fine here but wasteful.

### Optimal

Split on spaces, add up lengths and symbols in one pass, and get the repeats as lines minus different lines with a set. Then compare in order with whole numbers only.

## Writing The Solution

Read the input, call `page_verdict`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total characters) and the extra space is O(total characters).

Common mistake: Counting a line that appears twice as two repeated lines. Only the later copy repeats an earlier line.

**Count once, compare with whole numbers, and keep the order of the checks.**
