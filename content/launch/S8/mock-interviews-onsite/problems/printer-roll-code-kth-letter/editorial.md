## Problem

**Find one letter of a text that is written as nested repeats.**

```text
Input      Output
ab3[cd]e   d
6
```

The code prints abcdcdcde. Position 6 is the letter d.

## Understand The Problem

- A digit repeats the bracket that follows it.
- `k` counts from 1 in the printed text, which you must not build.
- A text shorter than `k` gives `-`.

> **Note:** Lengths grow by up to 9 times at each level, so stop them at 10^18.

## Coming Up With The Solution

### Example 1: jumping into the third copy

Take `4[pqr]` and k = 8. Each copy has 3 letters, so 8 sits in the third copy at place (8 − 1) mod 3 + 1 = 2, the letter q.

**Why this example?** It shows that all copies are the same, so only the place inside one copy matters.

### Brute force

Build the whole printed text and index it. Ten nested groups of 9 already print more than three billion letters, far beyond memory and time.

### Optimal

One pass with a stack gives the length of every body, capped at 10^18, and where each group closes. Then walk the code from the left. A letter uses up one position. A group of `d` copies with body length `L` is skipped whole when `k > d·L`, by subtracting `d·L`. Otherwise all copies are alike, so set `k = (k − 1) mod L + 1` and step inside. You never need to come back.

## Writing The Solution

Read the input, call `kthLetter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:printer-roll-code-kth-letter-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using `k mod L`, which becomes 0 at the last letter of a copy.

**With repeats, lengths are enough: jump over what you do not need.**
