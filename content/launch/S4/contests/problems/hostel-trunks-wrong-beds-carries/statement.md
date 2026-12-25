A hostel dorm has `n` beds in a row, numbered `1` to `n`. Student `i` sleeps on bed `i`. After the summer break some trunks are back under the beds, but not always under the right one.

`t_i` is the number of the student who owns the trunk under bed `i`, or `0` if there is no trunk there. No student has two trunks, and **at least one bed has no trunk**.

One **carry** means: pick up one trunk and put it under a bed that has no trunk at that moment. A trunk cannot be left anywhere else, and only one trunk is carried at a time.

**Find the smallest number of carries after which every trunk is under its owner's bed.**

Write the function `fewestCarries(n, t)` (in Python and C: `fewest_carries`) that returns it.
