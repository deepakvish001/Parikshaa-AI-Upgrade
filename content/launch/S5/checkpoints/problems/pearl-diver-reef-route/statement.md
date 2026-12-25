A diver explores a small reef, drawn as a grid with `r` rows and `c` columns. A cell with `#` is sharp coral that the diver cannot enter. Every other cell has a digit: the number of pearls lying there.

The diver starts in the **top left** cell and must finish in the **bottom right** cell, where the boat waits. In one move she swims to a cell that shares a side (up, down, left or right). She may make **at most `t` moves**. She never enters the same cell twice, and the dive ends as soon as she reaches the boat cell.

She collects the pearls of every cell on her route, including the first and the last.

**Find the largest number of pearls she can bring to the boat.** If she cannot reach the boat within `t` moves, the answer is `-1`.

Write the function `mostPearls(reef, t)` (in Python and C: `most_pearls`), where `reef` is the list of rows, that returns this number.
