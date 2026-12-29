**Find the smallest number of carries after which every trunk is under its owner's bed.** Write the function `fewestCarries(n, t)` (in Python and C: `fewest_carries`) that returns it.

`n` beds are numbered `1` to `n`, and student `i` sleeps on bed `i`. `t_i` is the owner of the trunk under bed `i`, or `0` if there is none. No student has two trunks, and **at least one bed has no trunk**.

One **carry**: pick up one trunk and put it under a bed that has no trunk at that moment. It cannot be left anywhere else, and only one is carried at a time.
