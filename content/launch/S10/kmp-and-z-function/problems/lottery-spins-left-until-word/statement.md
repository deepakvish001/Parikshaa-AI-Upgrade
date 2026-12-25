A village lottery has a drum with `k` letters: the first `k` lowercase letters. Each spin gives one of them, all equally likely. The letters are written on a board in order. The game **ends as soon as the lucky word `w` appears** as consecutive letters on the board.

You arrive late. The board already shows the word `h` (it may be empty).

**Find the expected number of further spins until the game ends.** If `w` already appears in `h`, the answer is 0. For every input here the expected value is a whole number. It can be huge, so print it modulo `1000000007`.

Write the function `spinsLeft(k, w, h)` (in Python and C: `spins_left`) that returns it. An empty board is passed as an empty string.
