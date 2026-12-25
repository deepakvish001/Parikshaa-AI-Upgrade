At the camp, `n` scouts sit in a circle and play a game with a baton. The scout in place `0` has it at the start. The places go `0, 1, ..., n - 1` clockwise, and after place `n - 1` comes place `0` again.

The leader holds a card with `m` numbers `a_1, ..., a_m`. At each throw, the baton goes clockwise by the next number on the card: first `a_1` places, then `a_2` places, and so on. After `a_m` the leader starts the card again from `a_1`. The game **never stops**.

**Count the scouts who hold the baton at least once.** The scout in place `0` counts.

Write the function `holders(n, a)` that returns this count.
