At the Diwali fair, a giant board of `n × n` squares is painted on the ground. The squares are numbered `1` to `n²` in a **zigzag**: square `1` is the bottom left corner, the bottom row runs left to right, the row above it right to left, and so on, switching at every row.

You start on square `1`. In one throw you choose what the die shows, from `1` to `6`, and move that many squares forward, never past `n²`. If the square you land on has a **jump**, you must move to its destination, which may be higher or lower. You take only one jump per throw: if the destination has its own jump, you stay where you are.

**Find the fewest throws needed to reach square `n²`, or `-1` if it cannot be reached.**

Write the function `minThrows(n, board)` (in Python and C: `min_throws`). `board` is given row by row from the top; `-1` means no jump, any other value is the destination.
