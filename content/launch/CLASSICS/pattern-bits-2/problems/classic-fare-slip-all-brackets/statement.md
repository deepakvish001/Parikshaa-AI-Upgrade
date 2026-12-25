A bus conductor wrote a fare calculation on a slip: whole numbers joined by `+`, `-` and `*`, with no brackets and no spaces. He forgot the order in which to work it out. So **no operator goes first by itself**: every full way of putting brackets is possible, and in each one every operator joins exactly two parts.

**Find the value of every way of bracketing the slip.** Two different ways that give the same value are **both listed**. Print the values from smallest to largest.

Write the function `allValues(slip)` (in Python and C: `all_values`) that returns this list.
