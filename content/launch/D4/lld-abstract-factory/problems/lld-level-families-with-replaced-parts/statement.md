**Write the classes `ForestKit`, `SnowKit`, `LevelKit` and `Room`**, so that a game level takes a whole world from its parent and replaces only the parts it wants.

Four interfaces are given:

- `Enemy`: `name()`, and `hit(force)`, which takes `force` off its strength and returns the strength left, never below `0`. An enemy with `0` left is beaten.
- `Ground`: `name()`, and `force(damage)`, the force that arrives when a player hits with `damage`.
- `Prize`: `name()` and `coins()`.
- `WorldKit`: `makeEnemy()`, `makeGround()` and `makePrize()`. Each call returns a new object.

| | enemy, strength | ground, force | prize, coins |
|---|---|---|---|
| `ForestKit()` | `wolf`, 30 | `grass`, all of the damage | `honey`, 10 |
| `SnowKit()` | `bear`, 50 | `ice`, half of it, rounded down | `gem`, 25 |

`LevelKit(parent)` is a `WorldKit` too. Its parent is any `WorldKit`, also another `LevelKit`.

- At first it makes what its parent makes **at the time of the call**. If the parent is changed later, the level follows.
- `replaceEnemy(kit)`, `replaceGround(kit)`, `replacePrize(kit)`: from now on this one part is made by `kit`. The other parts, the parent and `kit` itself do not change. A second replacement takes the place of the first.
- `restoreEnemy()`, `restoreGround()`, `restorePrize()`: this one part comes from the parent again.

`Room(kit)` makes its ground first and then its first enemy, both at once. It keeps this ground for good.

- `look()` returns a list of two names: enemy and ground.
- `hit(damage)` hits the enemy with the force that the ground lets through. If strength is left, it returns the enemy's name and the strength, as in `wolf 12`. If the enemy is beaten, the room takes a prize from its kit, then makes the next enemy from its kit, and returns a text like `wolf beaten honey`.
- `coins()` returns the sum of the coins of all prizes won in this room.

The program also has a `WorldKit` of its own. In Python the methods are `make_enemy`, `replace_enemy`, `restore_enemy` and so on.

In Python the methods are `make_ground`, `make_prize`, `replace_ground`, `replace_prize`, `restore_ground` and `restore_prize`.
