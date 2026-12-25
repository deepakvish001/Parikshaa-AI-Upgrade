An observatory has a row of old sky plates on a light table. Each plate has one lowercase letter, the code of the sky region it shows. The row is the string `s`.

Two volunteers, Tara and Kabir, clear the table in turns. **Tara moves first.** In one turn, a volunteer picks two plates that are next to each other and have the same letter, and takes both away. The row then closes up, so the plates on the two sides of the gap become neighbours.

The volunteer who cannot move on their turn loses. Both may pick any allowed pair, and both play as well as possible.

**Find who wins, and how many plates are left on the table at the end.**

Write the function `plateGame(s)` (in Python and C: `plate_game`) that returns the winner and the number of plates left.
