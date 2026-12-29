Write `Tent` and `LightTent extends Tent` so the log shows exactly what Java does. Each line is printed with `System.out.println` as the code runs.

**`Tent`**
- `static int made = 0;` counts tents of both kinds.
- A static block prints `load Tent`.
- `final int id;` and an instance block that prints `block Tent`.
- `Tent()` sets `id = ++made`, calls `show()`, then prints `end Tent <id>`.
- `void show()` prints `show <id>`.

**`LightTent`**, members in this order:
- `static final int ROWS = 12;`
- `static int lit = 0;` counts light tents.
- A static block printing `load LightTent`.
- `final int bulbs;`
- `final int hooks = 4;`
- `final int ropes = tie();` where `static` `int tie()` prints `tie` and returns `6`.
- An instance block printing `block LightTent <hooks> <ropes>`.
- `LightTent(int bulbs)` stores `bulbs`, adds 1 to `lit`, prints `end LightTent <id> <bulbs> <hooks> <ropes>`.
- It **overrides** `show()` to print `show <id> <bulbs> <hooks> <ropes>`.

`show()` is called only by `Tent`'s constructor. The command program is written.
