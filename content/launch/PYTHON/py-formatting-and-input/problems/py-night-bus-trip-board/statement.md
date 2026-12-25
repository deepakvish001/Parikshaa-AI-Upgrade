After a cricket night the team bus keeps a log of money, one trip per line: `amount people night`, separated by spaces. `amount` is what the team owes for the trip; a negative amount is a refund. `night` is `1` or `0`, and a night trip adds `20` to the amount. Some lines of the log are empty, and they are skipped. A line with the word `END` closes the log.

For every trip, with `cost = amount + 20` for a night trip and `cost = amount` otherwise:

- `share`: `cost // people`;
- `left`: `cost % people`;
- `shown`: `round(cost, -1)`;
- `best`: the largest `cost` among all trips so far.

**Write the function `trip_board(lines)`.** `lines` holds the text lines before `END`. Return the list of tuples `(share, left, shown, best)`, one per trip, and the number of night trips.
