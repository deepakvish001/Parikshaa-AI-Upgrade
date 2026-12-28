**Interviewer:** "Earlier you chose one next word. Now our railway station wants whole announcements. A small model tells how well each word follows the word before it. Do not follow only one line of words: carry the best few along. One warning. Every word makes the sum lower, so the short lines win too easily. We correct for that."

Words are the numbers from 0 to $V-1$. Word 0 is the **end word**: a line that has it is finished. `table[a][b]` is the log-probability of word $b$ right after word $a$. Row 0 is used for the first word of a line. The rows need not sum to anything.

A line with $L$ words, the end word counted too, has the score

$$\text{score} = \frac{1}{L^{\alpha}} \sum_{j=1}^{L} \text{table}[w_{j-1}][w_j], \qquad w_0 = 0$$

Start with one empty line. One **step** is this:

1. Replace every open line by its $V$ longer lines, one for each next word. Finished lines stay as they are, with their score, and compete with the new ones.
2. Of all these lines keep the `beam` best ones, or all if there are fewer.

Stop when every kept line is finished, or after `longest` steps. A line that is still open then counts as it is.

**Write `best_lines(table, beam, longest, alpha)`.** Return the kept lines, best first, as pairs of a list of words and the score.

The highest score is best. Scores are compared **after rounding them to 9 decimals**. If two are equal, compare the lines word by word: at the first place where they differ, the smaller word is better. Return the score without this rounding.
