Score a search system that returns pieces of books, best first. Compute the mean recall at `k` and the mean reciprocal rank, counted per book.

**Write `shelf_marks(shown, right, k)`.**

- `shown`: integer array of shape `(q, m)`. `shown[i, j]` is the book of piece `j` for question `i`. A row with fewer pieces ends with `-1`, which is no book.
- `right`: boolean array of shape `(q, b)`. `right[i, x]` says that book `x` is right for question `i`.

First turn each row of pieces into a row of **books**: a book keeps the place of its first piece, its later pieces are dropped, and the books after them move up. Places start at 1.

For a question with at least one right book:

$$\text{found} = \frac{\text{right books among the first } k \text{ books}}{\text{all right books of the question}} \qquad \text{early} = \frac{1}{\text{place of the first right book}}$$

`early` looks at the whole row, not only the first `k` books. It is 0 when no right book is in the row.

**Return the mean of `found` and the mean of `early`** over the questions that **have at least one right book**. Other questions are left out. If none is left, return `0.0` and `0.0`. Do not change the inputs.
