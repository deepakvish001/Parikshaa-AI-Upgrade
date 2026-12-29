Write `static List<String> shelves(List<Item> items, int cap)`, with `record Item(String name, int price)`, which arranges `n` items on two shelves. A price **at most `cap`** goes to `budget`, every other to `premium`.

Return exactly two lines, `budget` first:
`budget <count>: <names>` and `premium <count>: <names>`

Names stay in the order given, joined by `, `. An empty shelf has count `0` and shows `-` instead of names. Items may share a name; each is counted.
