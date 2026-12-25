The record hall of a court is a floor of square tiles. Cabinets stand on tiles, and a clerk can walk only one tile north, south, east or west at a time. So the walking distance between tiles `(x, y)` and `(a, b)` is `|x − a| + |y − b|`.

The hall starts empty. Then `q` events happen, one after another:

- `1 x y`: a new case file is put away at tile `(x, y)`. One tile can hold many files.
- `2 x y d`: a clerk standing at tile `(x, y)` asks how many files that are **already in the hall** are at walking distance at most `d`.

**Answer every question.** Write the function `filesNearby(events)` (in Python and C: `files_nearby`) that returns the answers in order.
