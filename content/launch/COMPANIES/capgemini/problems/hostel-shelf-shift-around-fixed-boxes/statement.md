Rotate the free boxes of a shelf `k` times while bolted ones stay. There are `n` places, numbered `0` to `n - 1`, each with a numbered box. Some boxes are **bolted** and never move. All others are **free**.

One **shift** moves every free box to the **next free place on its right**. The box in the last free place goes to the first free place. Bolted places are jumped over.

**Do `k` shifts and print the numbers on the shelf from left to right.**

Write the function `rotateFree(a, bolted, k)` (in Python and C: `rotate_free`) that changes the array `a` **in place**. `bolted` is a string of length `n`: `#` means bolted and `.` means free.
