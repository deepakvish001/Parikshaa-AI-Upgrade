**Write the class `Book`**: one copy of a book in a village library, which is lent to a reader and comes back.

- `Book(title)`: a new copy. It is on the shelf and was never lent.
- `title()`: the title given.
- `lend(reader)`: gives the copy to `reader`. Returns `true` when the copy was on the shelf. When somebody has it, returns `false` and nothing changes, also when that somebody is the same reader.
- `giveBack()`: puts the copy back on the shelf. Returns the name of the reader who had it, or `-` when it was on the shelf already.
- `holder()`: the name of the reader who has the copy now, or `-` when it is on the shelf.
- `timesLent()`: how often this copy was really lent. A `lend` that returned `false` does not count.

**The library may own many copies with the same title.** Each copy is an object of its own: lending one leaves all the others as they were.

In Python the methods with two words are `give_back` and `times_lent`.
