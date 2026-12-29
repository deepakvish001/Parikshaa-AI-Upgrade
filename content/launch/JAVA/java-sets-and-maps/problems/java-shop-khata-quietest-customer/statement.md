Write the class `Khata`, a credit book that knows which customers have been **quiet** longest. A customer is *touched* by buying on credit or asking the balance.

- `void add(String name, int amount)`: add to the balance (new name starts at 0); touches.
- `long ask(String name)`: the balance, and touches. Unknown name: `-1`, adding nothing.
- `boolean has(String name)`: whether the name is in the book; touches nothing.
- `List<String> quiet(int k)`: the `k` names untouched longest, quietest first, as `name:balance` (all if fewer); touches nothing.
- `String close()`: remove the quietest name and return it as `name:balance`, or `-` if empty.
