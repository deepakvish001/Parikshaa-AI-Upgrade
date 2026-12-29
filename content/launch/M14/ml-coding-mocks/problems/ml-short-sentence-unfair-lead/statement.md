Generate the best sentences word by word, keeping the best few and correcting for the unfair advantage of short lines.

**Write `best_lines(table, beam, longest, alpha)`.** Words are 0 to $V-1$; word 0 is the **end word**, and a line with it is finished. `table[a][b]` is the log-probability of $b$ right after $a$; row 0 is for the first word. Rows need not sum to anything.

A line of $L$ words (end word counted) scores

$$\text{score} = \frac{1}{L^{\alpha}} \sum_{j=1}^{L} \text{table}[w_{j-1}][w_j], \qquad w_0 = 0$$

Start with one empty line. One **step**:

1. Replace every open line by its $V$ extensions. Finished lines stay, with their score, and compete.
2. Keep the `beam` best of all these, or all if fewer.

Stop when all kept lines are finished, or after `longest` steps; an open line then counts as it is.

Highest score is best, compared **after rounding to 9 decimals**. If equal, compare word by word: at the first differing place the smaller word is better.

**Return the kept lines, best first, as (list of words, score)** pairs, with the score unrounded.
