Two friends in class pass chits written in a secret way. The **first and last characters** of a chit are only decoration. To read the message, look at the characters between them, start from the **rightmost** one, and move left, taking **every `k`-th** character.

**Write the function `read_chit(s, k)`** that returns the message as a string.

For `s = "*abcde*"` and `k = 2`, the inside is `abcde`, and we take `e`, `c`, `a`. The message is `eca`. If there is nothing between the two decorations, the message is empty.
