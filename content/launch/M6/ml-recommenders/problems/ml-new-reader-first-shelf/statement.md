Recommend the `k` best books to a new member with no history, using a damped average. With a plain average, a book with a single 5-star rating would beat a book with a hundred ratings and an average of 4.8.

Every book first gets `m` **imaginary ratings**, each equal to the average of the whole library:

$$\text{score}(b) = \frac{\text{sum}_b + m \cdot \mu}{\text{count}_b + m}$$

$\text{sum}_b$ and $\text{count}_b$ are the sum and number of real ratings of book $b$, and $\mu$ the average of **all ratings in the log**, one vote per rating. If $\text{count}_b + m$ is 0, the score is $\mu$.

**Write `first_shelf(book, stars, n_books, m, k)`.** `book` and `stars` are 1-D integer arrays of equal length: rating `r` gave `stars[r]` to book `book[r]`. Books are `0` to `n_books - 1`; some have no rating and can still be shown.

Round every score to 9 decimals. **Return the indexes of the `k` books** with the largest rounded scores, best first, **and those scores**. Equal scores: smaller index first.
