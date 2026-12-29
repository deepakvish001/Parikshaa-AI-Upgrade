Count the numbers from `L` to `R` on which the first player wins a digit taking game.

- A number without leading zeros is a strip; each digit is one square.
- Meera and Kabir take turns, Meera first. A turn tears **1 or 2 squares from the right end** and adds those digits to the player's score. With one square left, the player takes it.
- Each wants their own final score **minus** the other's to be as large as possible, and both play perfectly.
- Meera **wins** if her score is strictly larger.

**For how many numbers from `L` to `R` does Meera win?**

Write the function `countStarterWins(l, r)` (in Python and C: `count_starter_wins`).
