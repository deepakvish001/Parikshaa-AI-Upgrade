Find the official names of a typed city and state.

A chain of medicine shops counts its patients by city, but its sheets say `Bangalore`, `B'lore`, `BENGALURU` and `blr` for one city. And `Aurangabad` is one city in Maharashtra and another in Bihar.

**Write `find_place(city, state, book)`.** `city` and `state` are two cells as typed. `book["states"]` maps each official state to a list of its other spellings. `book["cities"]` is a list of cities, each with `name`, `state` and `also`, its other spellings. An official name is always a spelling too.

1. Two spellings are the same when their letters and digits are the same. `&` stands for `and`. Capital letters, spaces and all other signs do not count.
2. Look up the state. If the cell is empty or not in the book, the state is not known.
3. Take the cities with this spelling. If the state is known, keep only those in that state.

**Return a dict with `city` and `state`:** the names of the city and its state if **exactly one** city is left. Otherwise `city` is `None`, and `state` is the official state, or `None` if not known.
