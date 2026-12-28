A small model reads recipes. A batch has `m` recipes of `n` words, and every word is a row of `d` numbers. The model looks at the words with `heads` heads. Each head owns the same number of neighbouring numbers **of every word**: with $r = d / \text{heads}$, head $h$ owns the numbers $hr$ to $hr + r - 1$. Heads, words and numbers all count from 0.

For each recipe and each head, `head_tables` should build a table that tells how alike two words are for this head. With $x_{s,j}$ as number $j$ of word $s$ of the recipe, the cell for the words $s$ and $u$ is

$$T_{s,u} = \frac{1}{\sqrt{r}} \sum_{j=0}^{r-1} x_{s,\,hr+j} \cdot x_{u,\,hr+j}$$

A tester took a recipe with 4 words and 2 heads and changed **only word 1**. In head 0 the cell of the words 2 and 3 moved, though neither word was touched. In head 1 nothing moved at all. With recipes of a single word, or with a single head, no test ever failed.

The program runs without an error, and the result has the right shape. **Find what is wrong and repair `head_tables(x, heads)`.** `x` has shape `(m, n, d)`, and `heads` divides `d`. Return the tables with shape `(m, heads, n, n)`. Do not change the inputs. The reading and printing around the function are correct.
