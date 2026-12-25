A shop has a price board. Each item on it has one line, and new lines are added at the bottom. The owner also keeps a record of every item that was **ever** posted.

**Write the class `PriceBoard`.**
- `void post(String item, int price)`: an item not on the board gets a new line at the bottom. An item already on it **keeps its line** and only the price changes.
- `void drop(String item)` removes the line. Nothing happens if there is none.
- `void renew(String item)` moves the line to the bottom. Nothing happens if there is none.
- `int price(String item)` returns the price, or `-1`.
- `List<String> top(int k)` returns the first `k` lines from the top as `item=price` (all of them if fewer).
- `List<String> record(int k)` returns the first `k` items ever posted, in the order of their **first** posting. Dropping or renewing changes nothing here.

The program that reads the commands is written for you.
