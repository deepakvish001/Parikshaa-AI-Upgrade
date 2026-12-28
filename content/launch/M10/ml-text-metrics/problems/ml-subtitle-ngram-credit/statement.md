A tool translates film subtitles. For each line we have the tool's **candidate** and one or more **references** written by people. We want one score from 0 to 1 for the whole film.

An **n-gram** is a run of $n$ words that stand next to each other. For each $n$ from 1 to `top`, over **all** lines of the film:

- $T_n$ is the number of n-grams in the candidates, repeats included. A candidate of $m$ words has $\max(0, m - n + 1)$ of them.
- $M_n$ is the number that earn credit. In one line, an n-gram that is in the candidate $x$ times earns $\min(x, y)$, where $y$ is the **largest** number of times it is in any **one** reference of that line. Add this up over the different n-grams of the line, then over all lines.
- $p_n = M_n / T_n$, or 0 if $T_n = 0$.

A short candidate could win too easily, so there is a **length penalty**. Let $c$ be the number of words in all candidates. For each line take the reference whose length is closest to the candidate's length; if two are equally close, take the **shorter** length. Let $r$ be the sum of these lengths over all lines.

$$B = \exp\left(1 - \frac{r}{c}\right) \text{ if } c < r, \quad B = 1 \text{ if } c \ge r$$

If $c = 0$, then $B = 0$. The score joins everything, with the natural logarithm:

$$S = B \cdot \exp\left(\frac{1}{\text{top}} \sum_{n=1}^{\text{top}} \log p_n\right)$$

**Zero rule:** if any $p_n$ is 0, then $S = 0$.

**Write `subtitle_score(candidates, references, top)`.** `candidates[i]` is a list of words, which may be empty, and `references[i]` is a list of references, each a list of at least one word. Return the list $p_1, \ldots, p_{\text{top}}$, then $B$, then $S$.
