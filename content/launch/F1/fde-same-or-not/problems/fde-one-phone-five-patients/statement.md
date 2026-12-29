**Write `people_here(records)`**: split the records of one address into people, by name and birth year.

An opticians' system put everybody with the same phone and address on one card. But a whole family gives one phone number, and a grandson got his grandmother's glasses. A grandson often has his grandfather's name, and the year is often missing.

`records` holds all records of **one address**, all with the same phone. A record is a dict with `id`, `name` (text) and `born` (a year, or `None` when nobody wrote it).

Two names are the same if they are equal in small letters, without spaces at the ends, and with several spaces turned into one. For every name:

- The same year is one person; different years are different people.
- **No** record of this name has a year: they are all one person.
- Exactly **one** year is known: the records without a year belong to that person.
- **Two or more** years are known: each record without a year goes to `ask`.

**Return `{"people": […], "ask": […]}`**: `people` has one list of ids for each person, `ask` is a list of ids. Any order is fine.
