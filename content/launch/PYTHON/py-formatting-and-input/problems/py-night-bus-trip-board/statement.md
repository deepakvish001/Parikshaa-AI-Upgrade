Work out a board of values for each trip in a team bus money log.

Each line is `amount people night`, separated by spaces. `amount` is what the team owes; a negative amount is a refund. `night` is `1` or `0`. Empty lines are skipped, and a line `END` closes the log.

For every trip, `cost = amount + 20` for a night trip and `cost = amount` otherwise:

- `share`: `cost // people`;
- `left`: `cost % people`;
- `shown`: `round(cost, -1)`;
- `best`: the largest `cost` among all trips so far.

**Write the function `trip_board(lines)`.** `lines` holds the text lines before `END`. **Return** the list of tuples `(share, left, shown, best)`, one per trip, and the number of night trips.
