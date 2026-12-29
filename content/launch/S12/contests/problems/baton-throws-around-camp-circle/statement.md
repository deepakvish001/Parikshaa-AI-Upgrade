**Count the scouts who hold the baton at least once.** The scout in place `0` counts.

- `n` scouts sit in a circle, in places `0, 1, ..., n - 1` clockwise. After place `n - 1` comes place `0` again.
- The scout in place `0` has the baton at the start.
- A card has `m` numbers `a_1, ..., a_m`. At each throw the baton goes clockwise by the next number on the card: first `a_1` places, then `a_2` places, and so on.
- After `a_m` the card starts again from `a_1`. The game **never stops**.

Write the function `holders(n, a)` that returns this count.
