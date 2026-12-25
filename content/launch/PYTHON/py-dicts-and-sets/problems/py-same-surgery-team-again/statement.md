A hospital writes one row for every operation: the theatre and the names of the team. Two rows have **the same team in the same theatre** if the theatre is the same and the sets of names are the same. The order of the names does not matter, and a name written twice counts once.

**Write two functions.**

- `team_key(theatre, names)` returns the tuple `(theatre, group)`, where `group` is a `frozenset` of the names. Such a tuple can be a dictionary key.
- `seen_before(rows)` gets a list of `(theatre, names)` pairs and returns a list: for each row, how many **earlier** rows had the same team in the same theatre.

The program around your functions is written for you. It also checks your keys. Do not change the rows.
