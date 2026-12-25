The choreographer of a drama troupe has `n` dancers, and `n` is a multiple of 3. Dancer `i` has height `height[i]`. All dancers must be split into teams of **exactly three**.

The **gap** of a team is the height of its tallest dancer minus the height of its shortest one. The costumes can be altered only so much: the gaps of all teams added together must be at most `limit`.

**Count the ways to split the dancers into such teams.** Teams have no order and no names. Dancers are different people even when their heights are equal. Print the count modulo `998244353`.

Write the function `countTrios(n, limit, height)` (in Python and C: `count_trios`).
