Write the class `Book` with private fields, for a library card that knows the title, the copies owned and the copies on the shelf.

- `Book(String title, int copies)`: all copies start on the shelf.
- `void lend()`: one copy leaves the shelf. If none is there, nothing changes.
- `void takeBack()`: one copy returns. If all are already there, nothing changes.
- `public String toString()`: `title: f of c free`, where `f` is the number on the shelf and `c` the copies owned. When `f` is `0`, the text is `title: all c out`.

`main` is written. It prints a card with `System.out.println(book)`.
