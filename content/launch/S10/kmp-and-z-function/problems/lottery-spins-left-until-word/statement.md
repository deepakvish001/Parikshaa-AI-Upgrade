Find the expected number of further random letters until the word `w` appears.

The letters are the first `k` lowercase letters, and each spin gives one of them, all equally likely. They are written in order. The game **ends as soon as `w` appears** as consecutive letters.

The board already shows the word `h` (it may be empty). If `w` already appears in `h`, the answer is 0.

For every input here the expected value is a whole number. It can be huge, so **return it modulo `1000000007`**.

Write the function `spinsLeft(k, w, h)` (in Python and C: `spins_left`). An empty board is passed as an empty string.
