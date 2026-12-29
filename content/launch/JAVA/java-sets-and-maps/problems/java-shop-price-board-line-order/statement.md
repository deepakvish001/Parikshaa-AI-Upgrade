Write the class `PriceBoard`, one line per item with new lines at the bottom, plus a record of every item **ever** posted.

- `void post(String item, int price)`: a new item gets a line at the bottom. One already on the board **keeps its line**; only the price changes.
- `void drop(String item)`: remove the line; nothing if none.
- `void renew(String item)`: move the line to the bottom; nothing if none.
- `int price(String item)`: the price, or `-1`.
- `List<String> top(int k)`: the first `k` lines from the top as `item=price` (all if fewer).
- `List<String> record(int k)`: the first `k` items ever posted, in order of **first** posting; drop and renew change nothing here.
