Add each book's title and shelf to the issue slips, even when the book is not in the catalogue.

**Write the function `fill_slips(slips, books)`.** `slips` has the columns `slip`, `book_id`. `books` has the columns `book_id`, `title`, `shelf`, and no `book_id` repeats in it.

**Return a pair `(found, report)`:**
- `found` is the number of slips whose book is in the catalogue.
- `report` is a DataFrame with the columns `slip`, `title`, `shelf`, one row for **every** slip, in the same order as `slips`. For a book not in the catalogue, `title` is `UNKNOWN` and `shelf` is `-1`. `shelf` must be an integer column.

The program prints `found`, then every row of `report` as `slip title shelf`.
