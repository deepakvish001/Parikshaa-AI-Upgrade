A library lends books, films and magazines. **Design the classes** that the program below uses.

| Kind | May be kept | Late fee |
|---|---|---|
| `book` | `12` days | `2` a late day |
| `film` | `5` days | `10` a late day, at most `60` |
| `magazine` | `8` days | `15` once, however late |

Something lent on day `d` is due on day `d` plus the days above. Returning it on the due day is not late.

- `State` is an `Enum` with `IN`, `OUT` and `LOST`.
- `Item(price)` is an **abstract** base class with an abstract method `late_fee(days)`, where `days` is at least `1`. `Book`, `Film` and `Magazine` inherit from it. The class method `Item.from_line(text)` turns `"film 300"` into a `Film` of price `300`.
- `Library(items, members)` gets the list of items and the number of members. Every member starts with no items and owes `0`. Items and members are numbered from `1`. Its methods return the text to print:

`lend(day, i, m)`: `not on shelf` if item `i` is not `IN`; else `limit` if member `m` holds `3` items; else `fine due` if the member owes `50` or more; else lend it and return `due D`.

`back(day, i)`: `not lent` if the item is not `OUT`; else the item is `IN` again, the member owes the late fee more, and it returns `fee F`.

`pay(m, a)`: the member pays `a`, but never more than is owed. Returns `owes X`.

`lose(i)`: `not lent` if the item is not `OUT`; else it becomes `LOST`, leaves the member's items, the member owes its price more (no late fee), and it returns `owes X`.

`find(i)`: `not lost` if the item is not `LOST`; else it is `IN` again and returns `found`. Nothing is paid back.

`item(i)`: the state name, and for `OUT` also the member and the due day: `OUT 2 17`.

`member(m)`: `holds`, the item numbers in increasing order (or `-` if none), then `owes X`.
