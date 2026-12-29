**Write the class `FactBook`, which works out each fact about a customer only once, and the rule `AllTrue`.** At a village bank a rule often needs what another rule has found, and some rules are slow because they call other offices.

A fact has a name and a whole number. It is either given by a person or defined by a rule. The interface `Rule` is given. It has one method, `work(book)`, which returns the number of its fact. While it works, it calls `book.get(name)` for each other fact that it needs.

`FactBook()` starts empty:

- `give(name, value)` writes down a given fact, or changes it.
- `define(name, rule)` says that this rule finds the fact. Nothing is worked out yet.
- `get(name)` returns the number of the fact. A name that is neither given nor defined is `0`, and it may be given later.

A defined fact is worked out when somebody first needs it, and then it is kept. **It is worked out again only when it is needed and something under it has changed.** Exactly:

- When `give` changes a number, each defined fact that used this number in its last working is no longer valid, and neither is each fact that used such a fact, and so on.
- All other facts stay valid. A fact that was used in an earlier working, but not in the last one, does not matter.
- Giving the number that the fact has already (also `0` for a new name) changes nothing.

`AllTrue(names)` is a rule: `1` when no fact in the list is `0`, otherwise `0`. It asks in the order of the list and **stops at the first `0`**, so the facts behind it are not worked out for nothing. For an empty list it is `1`.

The program has more rules of its own and writes down each time a defined fact is worked out. It keeps two books, one for each customer. A name is never both given and defined, it is defined at most once in a book, and no fact needs itself, not even through others.
