A recipe site has `N` pages and a search box. A long page holds many words, so it would win every search just by its size. This score is fairer.

For a word $w$ and a page $D$:

- $f$ is how often $w$ is on the page, and $|D|$ is the number of words on the page, repeats included;
- $\text{avg}$ is the mean of $|D|$ over all `N` pages, empty pages included;
- $n_w$ is the number of pages that have $w$ at least once.

$$\text{rare}(w) = \ln\left(1 + \frac{N - n_w + 0.5}{n_w + 0.5}\right)$$

$$\text{gain}(w, D) = \text{rare}(w) \cdot \frac{f \cdot (k_1 + 1)}{f + k_1 \cdot \left(1 - b + b \cdot \frac{|D|}{\text{avg}}\right)}$$

A word that is not on the page gains 0, also when $k_1 = 0$. The score of a page is the sum of the gains over the words of the query; a word written twice in the query is **added twice**.

**Write `find_pages(words, lens, V, queries, k1, b, top)`.** `words` is a 1-D integer array with the words of page 0, then page 1, and so on; `lens` has shape `(N,)` and holds the number of words of each page. Words are numbers from 0 to `V - 1`. `queries` is a list of 1-D integer arrays. For each query return a pair of arrays: page numbers and scores. Round scores to 9 decimals; the largest comes first, and equal ones go by the **smaller page number**. Give at most `top` pages, and never a page with score 0.
