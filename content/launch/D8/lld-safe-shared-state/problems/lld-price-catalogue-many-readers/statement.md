**Write the class `Catalogue`**: names and prices in a shop that very many threads read and few change.

Two interfaces are given. `Filter` has `accepts(name, price)`, `Rule` has `next(name, price)`, which answers a new price. Both belong to the program and are slow.

- `Catalogue()` starts empty.
- `int price(String name)`: the price, or `-1` when the name is not there.
- `int put(String name, int price)`: stores the price and returns the old one, or `-1`.
- `int priceOr(String name, int first)`: returns the price; a name that is not there is first added with the price `first`. All this is one step.
- `List<String> find(Filter filter)`: the names that the filter accepts, in alphabetical order. The filter is asked once for each item, in the same order.
- `boolean reprice(Rule rule)`: gives every item the new price of the rule, asked once for each item in alphabetical order. An answer below `1` means "refused": then **no** price changes and `reprice` returns `false`. When the rule throws, nothing changes either and the exception goes on to the caller.
- `SortedMap<String, Integer> snapshot()`: all items as they are now. Later changes of the catalogue do not show in it, and nothing the caller does with it changes the catalogue. It may refuse changes.

What must hold with many threads:

- Many `find` calls run **at the same time**; none waits for another.
- A `find` sees the items as they stood when it began. A `put` in the middle does not show in it.
- Nobody ever sees a half-done `reprice`: all prices are old, or all are new.
- Changes are never lost: a `put` during a `reprice` comes after it.
