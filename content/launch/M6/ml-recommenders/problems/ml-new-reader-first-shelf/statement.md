A district library has a screen at the door. A member who joined today has borrowed nothing yet, so the screen knows nothing about their taste. It shows the books that everybody else liked.

The plain average is a poor guide: a book with a single 5-star rating would beat a book with a hundred ratings and an average of 4.8. So every book first gets `m` **imaginary ratings**, each equal to the average of the whole library:

$$\text{score}(b) = \frac{\text{sum}_b + m \cdot \mu}{\text{count}_b + m}$$

Here $\text{sum}_b$ and $\text{count}_b$ are the sum and the number of the real ratings of book $b$, and $\mu$ is the average of **all ratings in the log**, one vote for each rating. If $\text{count}_b + m$ is 0, the score is $\mu$.

**Write `first_shelf(book, stars, n_books, m, k)`.** `book` and `stars` are 1-D integer arrays of the same length: rating number `r` gave `stars[r]` stars to book `book[r]`. Books are numbered from 0 to `n_books - 1`, and some may have no rating at all; they can still be shown.

Round every score to 9 decimals. Return the indexes of the `k` books with the largest rounded scores, best first, and those scores. If two scores are equal, the smaller index comes first.
