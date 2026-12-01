The boys of Kaveri Hostel run a mobile game league through the semester. Not everyone plays the same number of matches: some play every night, some only on Sundays. Hostel warden Mr. Rao keeps a record for each player: the player's **name** and the list of **scores** of all the matches that player played.

You get `n` players. Each player is one record: a name and `k` scores, where `k` can be different for each player.

**Print the name of the player with the best average score, and that average with exactly 2 digits after the decimal point.**

- The average of a player is the sum of the scores divided by `k`.
- Two averages that are **equal as fractions** are a tie (for example `161 / 2` and `322 / 4` are both `80.5`). On a tie for the best average, print the player who comes **first** in the input.
- Round the printed average **half up** to 2 digits: `0.125` prints `0.13`, `2 / 3` prints `0.67`, `80.5` prints `80.50`.
- A total can reach `10^11`, so use `long long` in C++ and `long` in Java. The exact comparison and the rounding can both be done with whole numbers only.

Keep each player as a record: `struct Player` with `string name` and `vector<int> scores` in C++, `static class Player` with `String name` and `int[] scores` in Java. Then write three functions:

- `totalOf(p)` returns the sum of the scores of player `p`.
- `bestPlayer(players)` returns the **index** of the player with the best average.
- `avgHundredths(p)` returns the average of `p` times 100, rounded half up to a whole number. For the average `0.125` it returns `13`.

The starter code already reads the input into the list and prints the name and the average from the numbers you return.
