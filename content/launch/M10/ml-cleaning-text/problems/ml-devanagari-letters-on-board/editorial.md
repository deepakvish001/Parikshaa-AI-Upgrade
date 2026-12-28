## Problem

**Count the visible letters of a name and cut the text so that no letter is broken.**

```text
Input                      Output
2                          3
3                          0915 093F 0924 093E 092C
0915 093F 0924 093E 092C   3
2                          0915 093F 002E
0915 093F 0924 093E 092C
```

The five code points of `0915 093F 0924 093E 092C` make three letters. Two cells leave room for one letter and the full stop.

## Understand The Problem

- The answer's count is for the whole name, not for the painted part.
- The full stop needs a cell of its own.
- With `w = 1` and a longer name only the full stop is painted.

> **Note:** Text models that cut at a fixed number of code points leave a lone vowel sign at the start of a piece. It shows as a dotted circle, and the model sees a word that nobody wrote.

## Coming Up With The Solution

### Example 1: a short name

Take `0930 093E 092E 0942` and `w = 1`. `0930` starts letter 1 and `093E` stays with it. `092E` starts letter 2 and `0942` stays. Two letters, one cell: the text is `002E`.

**Why this example?** It is short, yet it has a mark of each category: `093E` is `Mc` and `0942` is `Mn`.

### Brute force

Write one letter as a pattern and cut the name into a list of letters. It works, but the pattern is hard to read and to change.

### Optimal

Whether a code point starts a letter depends only on itself and the one before it. So one pass gives the list of starts. Its length is the count. If it is longer than `w`, cut at `starts[w - 1]`, the first place after `w - 1` whole letters, and add the full stop.

## Writing The Solution

Read the input, call `fit_on_board`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Looking only at the category `Mn`. The common sign `093E` is `Mc`, so almost every name would get too many letters.

**Find where letters start, then count and cut only there.**
