A librarian checks shelves. A shelf can hold any number of books, and she reads out the page counts one after another.

**Write two functions.**

- `shelf_report(shelf, *pages)`: `shelf` is the shelf's name, and every further argument is the page count of one book. Return the tuple `(shelf, books, total, thickest)`. For a shelf with no books, `total` and `thickest` are `0`.
- `combined(*shelves)`: every argument is the list of page counts of one shelf. Return the `shelf_report` of all these books together, with the name `ALL`.

The program around them is written for you.
