A chain of medicine shops wants to know how many patients it has in each city. Its sheets say `Bangalore`, `B'lore`, `BENGALURU` and `blr`, and the report shows four cities. Worse, `Aurangabad` is one city in Maharashtra and another in Bihar.

The chain has made a book of names. `book["states"]` maps each official state to a list of its other spellings. `book["cities"]` is a list of cities, each with `name`, `state` and `also`, a list of its other spellings. An official name is always a spelling too.

**Write `find_place(city, state, book)`.** `city` and `state` are two cells as typed. Return a dict with the official `city` and `state`:

1. Two spellings are the same when their letters and digits are the same. `&` stands for `and`. Capital letters, spaces and all other signs do not count.
2. Look up the state. If the cell is empty or not in the book, the state is not known.
3. Take the cities of the book that have this spelling. If the state is known, keep only the ones in that state.
4. If **exactly one** city is left, return its name and its state.
5. Otherwise `city` is `None`, and `state` is the official state, or `None` if it is not known.
