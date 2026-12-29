Rank pages for each query with the BM25 score, which does not let long pages win by size.

For word $w$ and page $D$: $f$ is how often $w$ is on the page, $|D|$ its word count (repeats included), $\text{avg}$ the mean $|D|$ over all `N` pages (empty ones too), $n_w$ the number of pages with $w$.

$$\text{rare}(w) = \ln\left(1 + \frac{N - n_w + 0.5}{n_w + 0.5}\right)$$

$$\text{gain}(w, D) = \text{rare}(w) \cdot \frac{f \cdot (k_1 + 1)}{f + k_1 \cdot \left(1 - b + b \cdot \frac{|D|}{\text{avg}}\right)}$$

A word not on the page gains 0, also when $k_1 = 0$. A page's score is the sum of gains over the query words; a word written twice in the query is **added twice**.

**Write `find_pages(words, lens, V, queries, k1, b, top)`.** `words` is a 1-D integer array with the words of page 0, then page 1, and so on; `lens` `(N,)` the word count of each page. Words are 0 to `V - 1`. `queries` is a list of 1-D integer arrays. For each query return page numbers and scores. Round scores to 9 decimals; largest first, ties by **smaller page number**. Give at most `top` pages, never one with score 0.
