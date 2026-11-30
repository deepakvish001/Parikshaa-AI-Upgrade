It is Sports Day at Sunrise Public School, and the last event is a long cricket match between two houses: team `A` and team `B`. The scorer, Mr. Bhatt, writes one line for each player: the player's **name**, the **team** letter and the **runs** that player made.

You get `n` players. Each player is one record with three fields: a name, a team and runs.

**Print the total runs of team A and the total runs of team B. Then print the name of the top scorer of the winning team.**

- The team with more total runs wins.
- The top scorer is the player of the winning team with the most runs. If two or more of them share the most runs, print the one who comes **first** in the input.
- If the two totals are **equal**, there is no winner: print `TIE` instead of a name.
- A team may have no players. Its total is then `0`.

The totals can be very big: up to 2·10^4 players with up to 10^9 runs each. Use `long long` in C++ and `long` in Java for a total.

Keep each player as a record: `struct Player` in C++, `static class Player` in Java. Then write two functions:

- `teamTotal(players, t)` takes the list of players and a team letter `t`, and returns the total runs of team `t`.
- `winnerLine(players, totalA, totalB)` returns the text for line 2: the top scorer's name, or `TIE`.

The starter code already reads the input into the list, calls `teamTotal` for `A` and for `B`, and prints both lines.
