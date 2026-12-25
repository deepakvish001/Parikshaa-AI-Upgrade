## Problem

**Find the best total when at most one row may be struck out.**

```text
Input    Output
6        15
ABCDAB
AB.CDA
```

Without any change the marks add to 3. Row 3 is blank. Without it, rows 4 to 6 move up and answer questions 3 to 5 correctly, so the total is 15.

## Understand The Problem

- Rows above the struck row are scored as written.
- Question `i` from the struck row on reads row `i+1`, and question `n` scores 0.
- Striking out nothing is also allowed.

> **Note:** A wrong letter costs a mark, so the row with the most right answers is not always the row with the best total.

## Coming Up With The Solution

### Example 1: a slip at the very top

Key `BAC`, sheet `DBA`. As written all three are wrong: -3. Strike row 1: the sheet reads `BA` and a blank, 6. Strike row 2: `DA` and a blank, 2. Strike row 3: `DB` and a blank, -2. The best is 6.

**Why this example?** It shows that each choice of row splits the questions into a kept top part and a moved bottom part.

### Brute force

Make the new sheet for every row and score it fully. That is n sheets of n rows, about 10^10 steps for n = 10^5.

### Optimal

Let `above` be the score of questions before the struck row, and `below` the score of the later questions, each read one row lower. Start with `above` equal to the whole unchanged score. Move the struck row from the bottom to the top: remove question `p` from `above`, and add question `p` read from row `p+1` to `below`. The answer is the largest `above + below`, or the unchanged score.

## Writing The Solution

Read the input, call `bestScore`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exam-hall-answer-sheet-slipped-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forcing one deletion, or looking only at the first wrong row.

**One deletion means a prefix plus a shifted suffix, and both can be kept while you walk.**
