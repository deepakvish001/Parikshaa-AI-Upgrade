A shopkeeper keeps a khata (credit book) with one balance for each customer. He wants to remind the customers who have been **quiet** the longest. A customer is *touched* by buying on credit or by asking the balance. The shopkeeper's own check of whether a name is in the book does **not** touch it.

**Write the class `Khata`.**
- `void add(String name, int amount)` adds `amount` to the balance (a new name starts at 0). It touches the name.
- `long ask(String name)` returns the balance and touches the name. For an unknown name it returns `-1` and adds nothing.
- `boolean has(String name)` says whether the name is in the book. It touches nothing.
- `List<String> quiet(int k)` returns the `k` names untouched the longest, the quietest first, as `name:balance` (all if fewer). It touches nothing.
- `String close()` removes the quietest name and returns it as `name:balance`, or returns `-` if the book is empty.

The program that reads the commands is written for you.
