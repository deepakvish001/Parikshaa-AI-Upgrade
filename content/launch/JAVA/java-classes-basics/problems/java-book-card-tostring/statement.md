A library keeps a small card for each of two books. A card knows the title, how many copies the library owns and how many are on the shelf now.

**Write the class `Book`** with private fields and these members:

- `Book(String title, int copies)`: all copies start on the shelf.
- `void lend()`: one copy leaves the shelf. If none is there, nothing changes.
- `void takeBack()`: one copy returns. If all copies are already there, nothing changes.
- `public String toString()`: the text of the card.

The text is `title: f of c free`, where `f` is the number on the shelf and `c` the copies owned. When `f` is `0`, the text is `title: all c out`.

`main` is written for you. It prints a card simply with `System.out.println(book)`.
