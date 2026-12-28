The same news story was often printed in the morning edition, again in the evening edition with a word or two changed, and again in a weekly. A model trained on all copies learns that story far too well, so copies are removed. Pages are read **in order**, and a page is compared only with the pages **kept** so far; the first copy stays.

**Normalising.** Turn every English letter to lowercase and every character that is not a letter or a digit into a space, then split on spaces into words. Every page has at least one word.

**Shingles.** For a whole number $k$, the shingles of a page are all runs of $k$ consecutive words, as a **set** (a run that appears twice counts once). A page with fewer than $k$ words has one shingle: all its words.

**Similarity** of two pages with shingle sets $A$ and $B$:

$$J(A, B) = \frac{|A \cap B|}{|A \cup B|}$$

For each page, in order:

1. If its word list is exactly equal to that of a kept page $j$, its verdict is `exact j`.
2. Otherwise, if some kept page has $100 \cdot J \ge p$, its verdict is `near j`, where $j$ is the kept page with the **largest** $J$ (on a tie, the smallest $j$).
3. Otherwise it is kept: `keep`.

Pages are numbered from 1 in the input.

**Write `dedup_pages(pages, k, p)`.** `pages` is a list of strings. Return the list of verdicts as strings.
