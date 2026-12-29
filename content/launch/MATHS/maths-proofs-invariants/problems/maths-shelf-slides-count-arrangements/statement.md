A shelf has `n` places, each holding a book (`1`) or empty (`0`). One move slides a **block of exactly `k` books standing side by side** one place into the empty place right next to the block: `k` ones followed by a zero becomes a zero followed by `k` ones, or the other way round.

**Count the different shelves you can reach** with any number of moves, the starting one included. Print the count modulo `1000000007`.

Write the function `countShelves(k, shelf)` (in Python and C: `count_shelves`) that returns this count.
