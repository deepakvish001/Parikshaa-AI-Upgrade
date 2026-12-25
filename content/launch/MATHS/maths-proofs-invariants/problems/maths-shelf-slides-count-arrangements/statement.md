A library shelf has `n` places in a row. A place holds a book (`1`) or is empty (`0`). The librarian may slide a **block of exactly `k` books standing side by side** one place into an empty place right next to the block. So `k` ones followed by a zero can become a zero followed by `k` ones, and the other way round.

Starting from the given shelf, he makes any number of moves, maybe none.

**Count the different shelves he can reach**, the starting one included. Print the count modulo `1000000007`.

Write the function `countShelves(k, shelf)` (in Python and C: `count_shelves`) that returns this count.
