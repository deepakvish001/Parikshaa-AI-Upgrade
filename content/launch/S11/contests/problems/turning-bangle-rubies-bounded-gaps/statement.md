A jeweller makes a round bangle with `n` sockets in a circle. She puts a **ruby** in exactly `m` sockets and a gold bead in every other socket.

Her rule for a good bangle: going round, between each ruby and the next ruby there are **at least `a` and at most `b` gold beads**. With one ruby, the next ruby is that same ruby.

Two bangles are the **same design** if one can be turned to look exactly like the other. A bangle cannot be flipped over, because its back is rough.

**Count the different good designs, modulo `998244353`.**

Write the function `countBangles(n, m, a, b)` (in Python and C: `count_bangles`) that returns the count.
