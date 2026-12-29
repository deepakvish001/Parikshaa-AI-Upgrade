Keep `k` children from a queue of unknown length so that every child seen so far has the same chance to be kept.

The board has `k` **slots**, numbered 0 to `k - 1`. Children arrive in groups and are counted 1, 2, 3 and so on, across **all** groups. Each child brings a random number $u$, at least 0 and less than 1. For the child with count $s$:

- If $s \le k$, the roll number goes into slot $s - 1$; $u$ is not used.
- If $s > k$, work out $j = \lfloor u \cdot s \rfloor$ ($u \cdot s$ without the digits after the point). If $j < k$, the child **replaces** the one in slot $j$. Otherwise the board stays as it is.

**Write the class `CapDraw`:**

- `__init__(self, k)`: an empty board with `k` slots.
- `feed(self, rolls, u)`: one group comes in. `rolls` is a 1-D array of whole numbers and `u` a 1-D float array of the same length, in queue order. A group may be empty. Returns nothing.
- `slots(self)`: the roll numbers on the board, from slot 0 on; fewer than `k` while fewer than `k` children have come.
- `chance(self)`: the chance that any one child who has come is on the board now. It is $k / s$ for $s$ children so far, but 1 as long as $s \le k$, and 0 if nobody has come.

The surrounding program reads the groups, calls `feed` for each and prints `chance()` and `slots()` after it.
