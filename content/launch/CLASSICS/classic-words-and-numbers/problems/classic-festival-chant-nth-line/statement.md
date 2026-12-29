**Given line 1 and a number `n`, return line `n`.** Every next line **reads out** the line before it, from left to right: for each block of equal neighbouring digits, write the **length of the block** and then **the digit**.

For example, `111221` has three blocks: three `1`s, two `2`s and one `1`. So the next line is `312211`. A block can be 10 or longer; its length is then written with all its digits.

Write the function `lineAt(first, n)` (in Python and C: `line_at`).
