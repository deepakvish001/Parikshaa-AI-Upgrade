Write a scoreboard class that holds only the newest `k` balls of a match.

**Write the class `Scoreboard`.** `Scoreboard(k)` makes an empty board for `k` balls. `add(run)` puts the runs of one ball on it; when the board is full, the oldest ball drops off. `reset()` empties it for a new match. `show()` returns a text: the total of the runs on the board, a colon, a space, then the runs from the oldest to the newest, separated by spaces. An empty board gives `0: -`.

`k` can be `0`: such a board never holds anything.

The code that reads the input and calls your class is written for you.
