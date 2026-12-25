## Problem

**Cut the words into lines of exactly the given width and space them evenly.**

```text
Input                            Output
7 12                             fresh...milk
fresh milk and hot tea for all   and..hot.tea
                                 for.all.....
```

`fresh milk` uses 10 of 12 and `and` would not fit. `and hot tea` uses 11. The last line `for all` keeps one dot and is filled at the end.

## Understand The Problem

- Packing is greedy: a line takes a word whenever it still fits.
- A word fits if the letters plus one dot per gap stay within the width.
- Only the last line and one-word lines are left-aligned.

> **Note:** A dot stands for a space, so that every space can be seen in the output.

## Coming Up With The Solution

### Example 1: a remainder of dots

Put `go`, `to`, `the` in width 12 as a middle line. The letters are 7, so 5 dots go into 2 gaps: each gets 2, and the first gets one more. The line is `go...to..the`.

**Why this example?** The dots do not split equally, so the rule about the left gaps decides.

### Brute force

Join words while the joined line fits, then hand out the dots one at a time, gap after gap. It is correct, but joining again for every word is slow when lines are very wide.

### Optimal

Keep `letters` for the current line. A new word fits if `letters + length + words` is at most `width`, where `words` counts the words already there. If not, finish the line: with `g` gaps and `s = width - letters` dots, each gap gets `s / g` and the first `s % g` get one more. Each word is handled once, and the work equals the size of the output.

## Writing The Solution

Read the input, call `justify`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-shop-poster-even-lines-run]]

The time complexity is O(total output) and the extra space is O(total output).

Common mistake: forgetting that a line with one word has no gap, and dividing by zero.

**Separate the two jobs: choose the words of a line, then space them.**
