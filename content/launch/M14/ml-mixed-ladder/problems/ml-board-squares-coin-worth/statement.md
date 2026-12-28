At a village fair Meena plays a board game with squares `0` to `n - 1`. A game ends when she reaches the last square. She owns two fair dice: the small one shows 1 to `small`, the big one 1 to `big`, all sides equally likely. She has fixed habits: on square `s` she always takes the big die with chance `bold[s]` and the small one otherwise.

One turn from square `s` with a roll of `k`:

- If `s + k` is past the last square, she stays on `s` and gets nothing.
- Otherwise she lands on `s + k` and is carried at once to square `to[s + k]`, by a ladder or a snake. On a plain square `to` is the square itself. She is carried only once, even if the new square has its own ladder or snake.
- She then gets `coins[q]`, where `q` is the square where she ends up. It can be negative.

Coins later in the game are worth less to her: the coins of the first turn count fully, those of the second turn times `keep`, of the third times `keep` squared, and so on.

$$\text{worth}(s) = \mathbb{E}\left[ c_1 + \text{keep} \cdot c_2 + \text{keep}^2 \cdot c_3 + \dots \right]$$

Here $c_1, c_2, \dots$ are the coins of her turns when she starts on `s`, and $\mathbb{E}$ is the average over all rolls and choices. A game may go on for ever.

**Write `square_worth(to, coins, bold, small, big, keep)`.** `to` and `coins` are 1-D integer arrays, `bold` is a 1-D float array, all of length `n`. Return the array of the `n` worths. A start on a square with a ladder or a snake is allowed: she is not carried before her first roll. The last square is worth 0. Do not change the inputs.

The program around your function reads the cases and prints the results.
