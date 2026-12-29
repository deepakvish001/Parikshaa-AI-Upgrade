Count the root-to-leaf paths of a digit tree whose digits can be rearranged into a palindrome. There are `n` boxes. Box `1` is at the door, and every other box `i` is placed after one box `up[i]`. Each box has a label, one digit from `0` to `9`.

A **trail** starts at box `1` and goes box by box away from the door until it reaches a box that has no box after it.

A trail is a **mirror trail** if the digits on it can be put in some order that reads the same from both ends. You may reorder them in any way, but you must use every one of them.

**Count the mirror trails.**

Write the function `mirrorTrails(n, digit, up)` (in Python and C: `mirror_trails`) that returns the count.
