A shopkeeper is arranging `n` items on two shelves. An item whose price is **at most `cap`** goes on the `budget` shelf. Every other item goes on the `premium` shelf.

**Write `static List<String> shelves(List<Item> items, int cap)`**, where `Item` is `record Item(String name, int price)`. Return exactly two lines, `budget` first:

`budget <count>: <names>` and `premium <count>: <names>`

The names on a shelf stay in the order given and are joined by `, `. An empty shelf has count `0` and shows `-` in place of the names. Items may share a name; each is counted.
