A grandson was given glasses made for his grandmother. The opticians' system had put everybody with the same phone and address on one card, and in this town a whole family gives one phone number.

You get all records of **one address**, all with the same phone. Tell the people apart by name and birth year. A grandson often carries his grandfather's name, and the eye camps often did not write the year.

**Write `people_here(records)`.** A record is a dict with `id`, `name` (text) and `born` (a year, or `None` when nobody wrote it). Names are the same when they are equal after making the letters small, taking the spaces off the ends and turning several spaces into one. For every name:

- records with the same year are one person, records with different years are different people;
- if **no** record of this name has a year, they are all one person;
- if exactly **one** year is known for this name, the records without a year belong to that person;
- if **two or more** years are known, nobody can say whose record a missing year is. Each record without a year goes to `ask`.

Return `{"people": […], "ask": […]}`: `people` is a list with one list of ids for each person, `ask` a list of ids. Any order is fine; the program sorts them.
