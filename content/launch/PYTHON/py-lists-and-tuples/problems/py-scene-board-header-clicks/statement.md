Sort a board of film scenes again and again, as its column headers are tapped. Every scene is a tuple `(number, place, cast, minutes)`.

A tap sorts the whole board by that column, **up** (smallest first) or **down** (largest first). Scenes that are equal in that column **keep the order they had just before the tap**, in both directions.

**Write the function `click_sort(scenes, clicks)`.** `scenes` is the board at the start and `clicks` is a list of pairs `(column, direction)` in the order they were tapped. **Return a list** of the scene numbers in the final order. The column is `place`, `cast` or `minutes`, the direction is `up` or `down`.
