**Find the bug** in code that builds one similarity table per attention head.

A batch has `m` texts of `n` words, each word a row of `d` numbers. There are `heads` heads. Each head owns the same number of neighbouring numbers **of every word**: with $r = d / \text{heads}$, head $h$ owns numbers $hr$ to $hr + r - 1$. Heads, words and numbers count from 0.

For each text and head, `head_tables` should build a table of how alike two words are for that head. With $x_{s,j}$ number $j$ of word $s$:

$$T_{s,u} = \frac{1}{\sqrt{r}} \sum_{j=0}^{r-1} x_{s,\,hr+j} \cdot x_{u,\,hr+j}$$

A tester took a text with 4 words and 2 heads and changed **only word 1**. In head 0 the cell of words 2 and 3 moved, though neither was touched. In head 1 nothing moved. With one word, or with one head, no test ever failed.

**Find what is wrong and repair `head_tables(x, heads)`.** `x` has shape `(m, n, d)`, and `heads` divides `d`. Return the tables with shape `(m, heads, n, n)`. Do not change the inputs. The reading and printing around the function are correct.
