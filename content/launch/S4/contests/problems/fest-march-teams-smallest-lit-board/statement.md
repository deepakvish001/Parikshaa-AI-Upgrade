**Find the smallest number the board can show.** Write the function `smallestBoard(k, a)` (in Python and C: `smallest_board`) that returns this number.

`n` students stand in a line, and student `i` has badge number `a[i]`. Cut the line into **exactly `k` teams**: each team is one or more neighbouring students, and every student is in one team. A team's **code** is the XOR of its badge numbers. The board shows the bitwise **OR** of the `k` codes, so a bit is lit if it is `1` in **at least one** code.
