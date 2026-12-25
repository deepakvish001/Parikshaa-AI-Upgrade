A festival ground puts up tents, and the manager wants a log of exactly what Java does. **Write the classes `Tent` and `LightTent extends Tent`** as described. Each line is printed with `System.out.println`, at the moment the code runs.

**`Tent`**
- `static int made = 0;` counts all tents, of both kinds.
- A static block prints `load Tent`.
- `final int id;` and an instance block that prints `block Tent`.
- The constructor `Tent()` sets `id = ++made`, then calls `show()`, then prints `end Tent <id>`.
- `void show()` prints `show <id>`.

**`LightTent`**, with its members in this order:
- `static final int ROWS = 12;`
- `static int lit = 0;` counts light tents.
- A static block that prints `load LightTent`.
- `final int bulbs;`
- `final int hooks = 4;`
- `final int ropes = tie();` where the static method `int tie()` prints `tie` and returns `6`.
- An instance block that prints `block LightTent <hooks> <ropes>`.
- The constructor `LightTent(int bulbs)` stores `bulbs`, adds 1 to `lit` and prints `end LightTent <id> <bulbs> <hooks> <ropes>`.
- It **overrides** `show()` to print `show <id> <bulbs> <hooks> <ropes>`.

`show()` is called only by the constructor of `Tent`. The program that reads the commands is written for you.
