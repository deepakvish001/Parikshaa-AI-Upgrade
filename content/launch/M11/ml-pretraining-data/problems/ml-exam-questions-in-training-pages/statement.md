The model trained on the archive will be tested on a set of reading questions. If a question already sits in the training pages, the model may simply remember its answer, and the test score says too much. So each test item is checked against the pages.

All text is already turned into **tokens**, whole numbers from 0 to 999. An **m-gram** is a run of $m$ consecutive tokens; an m-gram of the training data lies inside **one** page (it never crosses from one page into the next).

For a test item with $\ell$ tokens there are $\ell - m + 1$ positions. Its **overlap** is

$$\text{overlap} = \frac{h}{\ell - m + 1}$$

where $h$ is the number of positions whose m-gram appears somewhere in the training pages (positions are counted one by one, so an m-gram that appears twice in the item counts twice). An item is **flagged** when $100 \cdot h \ge \tau \cdot (\ell - m + 1)$.

Each item also says whether the model answered it right (1) or wrong (0).

**Write `contamination(pages, items, right, m, tau)`.** `pages` and `items` are lists of 1-D integer arrays, `right` a 1-D array of 0 and 1. Return the overlaps of the items, the number of flagged items, the accuracy (mean of `right`) over **all** items, and the accuracy over the items that are **not** flagged; when every item is flagged, that last one is $-1$.
