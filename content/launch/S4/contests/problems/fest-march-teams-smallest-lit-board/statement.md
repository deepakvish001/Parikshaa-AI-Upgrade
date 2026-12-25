At the college fest, `n` students stand in one line for the march-past. Student `i` wears a badge with the number `a[i]`.

The line must be cut into **exactly `k` teams**. A team is one or more students who stand next to each other, and every student is in one team.

The **code** of a team is the XOR of the badge numbers in it. A score board then shows one number: the bitwise **OR** of the `k` team codes. So a bit of the board is lit if it is `1` in **at least one** code.

**Find the smallest number the board can show.**

Write the function `smallestBoard(k, a)` (in Python and C: `smallest_board`) that returns this number.
