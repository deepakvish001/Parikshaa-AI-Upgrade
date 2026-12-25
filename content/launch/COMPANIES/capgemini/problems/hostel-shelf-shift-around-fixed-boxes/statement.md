A warehouse shelf has `n` places in a row, numbered `0` to `n - 1`, and each place holds one box with a number on it. Some boxes are **bolted** to their place and can never move. All other boxes are **free**.

One **shift** moves every free box to the **next free place on its right**. The box in the last free place goes to the first free place. Bolted places are jumped over.

**Do `k` shifts and print the numbers on the shelf from left to right.**

Write the function `rotateFree(a, bolted, k)` (in Python and C: `rotate_free`) that changes the array `a` **in place**. `bolted` is a string of length `n`: the character `#` means bolted and `.` means free.
