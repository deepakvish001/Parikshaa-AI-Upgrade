**Find the order of the numbers `1` to `n` in a line, from the XOR of every two neighbours.** Each number is used exactly once, and `n` is **odd**.

`marks[k]` is `line[k] XOR line[k + 1]`. XOR compares two numbers bit by bit: a bit of the result is `1` when the two bits differ. For example, `5 XOR 3` is `6`. The marks always come from a real line, and there is exactly one such line.

Write the function `restoreLine(n, marks)` (in Python and C: `restore_line`) that returns the `n` numbers in order. (In C it fills an array `line`.)
