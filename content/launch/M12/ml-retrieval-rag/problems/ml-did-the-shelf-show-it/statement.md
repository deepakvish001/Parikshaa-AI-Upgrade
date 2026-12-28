The library's helper answers a question by showing pieces of books, best first. A librarian has noted, for each test question, which books are really right. Now the helper needs two marks.

A student looks for **books**, not pieces. So first turn each row of pieces into a row of books: a book keeps the place of its first piece, its later pieces are dropped, and the books after them move up. Places start at 1.

For one question with at least one right book:

$$\text{found} = \frac{\text{right books among the first } k \text{ books}}{\text{all right books of the question}} \qquad \text{early} = \frac{1}{\text{place of the first right book}}$$

`early` looks at the whole row, not only at the first `k` books. It is 0 when no right book is in the row.

**Write `shelf_marks(shown, right, k)`.** `shown` is an integer array of shape `(q, m)`: `shown[i, j]` is the book of piece `j` for question `i`. When the helper showed fewer pieces, the row ends with `-1`, which is no book. `right` is a boolean array of shape `(q, b)`: `right[i, x]` says that book `x` is right for question `i`. Return the mean of `found` and the mean of `early` over the questions that **have at least one right book**. The other questions are left out. If no question is left, return `0.0` and `0.0`. Do not change the inputs.

The program around your function reads the cases and prints the results.
