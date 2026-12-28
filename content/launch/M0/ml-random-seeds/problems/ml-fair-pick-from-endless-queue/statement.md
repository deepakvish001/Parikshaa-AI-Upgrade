It is sports day and children walk in through the gate in groups. The school has `k` free caps and wants to choose `k` children by luck. Nobody knows how many will come, and the gatekeeper has only `k` **slots** on his board, numbered 0 to `k - 1`. At any moment each child who has come so far must have the same chance to be on the board.

He counts the children as they come, 1, 2, 3 and so on, across **all** groups. Every child also brings a random number $u$, at least 0 and less than 1. For the child with count $s$:

- If $s \le k$, the child's roll number goes into slot $s - 1$. The number $u$ is not used.
- If $s > k$, work out $j = \lfloor u \cdot s \rfloor$, which is $u \cdot s$ without the digits after the point. If $j < k$, the child **replaces** whoever is in slot $j$. Otherwise the board stays as it is and the child is not chosen.

**Write the class `CapDraw`** with four methods:

- `__init__(self, k)`: an empty board with `k` slots.
- `feed(self, rolls, u)`: one group comes in. `rolls` is a 1-D array of whole numbers and `u` a 1-D float array of the same length, in the order of the queue. A group may be empty. It returns nothing.
- `slots(self)`: the roll numbers on the board, from slot 0 on. There are fewer than `k` while fewer than `k` children have come.
- `chance(self)`: the chance that any one child who has come is on the board now. It is $k / s$ for $s$ children so far, but 1 as long as $s \le k$, and 0 if nobody has come.

The program around your class reads the groups, calls `feed` for each one and prints `chance()` and `slots()` after it.
