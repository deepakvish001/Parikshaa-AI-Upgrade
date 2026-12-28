## Problem

**Learn the pairs of neighbouring symbols of each language from labelled lines and give every unlabelled line the language with the best smoothed log score.**

```text
Input        Output
1            0 1 0
2 4 3
0 ab ab ab
0 ba ab
1 xy yx xy
1 yx yx
ab ba
yx
ba ab ab
```

In sample 1, "ab ba" uses pairs like a then b and b then space that language 0 has many times and language 1 never, so its score is far higher for 0; "yx" goes to 1 the same way.

## Understand The Problem

- 27 symbols, plus a start mark before every line: 28 rows, 27 columns per language.
- The answer is accepted at 85 percent agreement with the key, so small differences on hard lines are fine.
- Ties go to the smallest label.

> **Note:** Real pipelines sort web text by language with exactly this kind of model, usually with longer symbol groups and a learned classifier on top, because it is fast and needs almost no data.

## Coming Up With The Solution

### Example 1: two tiny languages

Language 0 is trained on "aab", language 1 on "bba", one line each. For the line "ab": in 0, start then a was seen once out of 1, giving 2/28, and a then b once out of 2, giving 2/29. In 1, start then a was never seen, 1/28, and a then b never, a row of 0, 1/27. Language 0 wins.

**Why this example?** It shows smoothing turn "never seen" into a small number, not zero.

### Brute force

Loop over every test line, language and symbol and add the logs; about 6000 lines times 6 languages times 300 symbols, roughly 10 million steps, slow in plain Python.

### Optimal

Code every symbol as a number, build arrays of (previous, current) pairs for all lines at once, count them with one add.at, turn counts into a table of log probabilities, and for each language gather the values of all test pairs and add them per line with bincount. The prior is a log of line shares.

## Writing The Solution

Read the input, call `label_lines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L · total characters) and the extra space is O(L · 28 · 27 + total characters).

Common mistake: Multiplying probabilities: on a line of 300 symbols the product falls below the smallest float and every language scores 0.

**Count pairs, smooth, add logs, take the largest.**
