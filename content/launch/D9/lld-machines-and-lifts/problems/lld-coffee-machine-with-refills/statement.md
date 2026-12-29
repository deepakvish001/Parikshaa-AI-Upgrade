**Write the classes `BaseDrink`, `WithExtra` and `CoffeeMachine`**: a machine that makes drinks from recipes and says when a tank runs low.

Two interfaces are given:

- `Drink`: `name()`, and `needs()`, a map from ingredient to the amount for one cup. **Every call of `needs()` returns a map of its own**, which the caller may change.
- `Watcher`: `low(ingredient, left)` is called by the machine.

Your drinks:

- `BaseDrink(name, needs)`: a plain recipe. The caller may change its map afterwards; the drink stays the same.
- `WithExtra(drink, ingredient, amount)`: any drink with `amount` more of one ingredient, which may be new to it. Its name is the drink's name, `-` and the ingredient, like `latte-sugar`. The first drink does not change.

`CoffeeMachine(capacity, lowLevel, watcher)` has a tank for every ingredient. Each holds at most `capacity` and is empty at the beginning.

- `addDrink(drink)`: puts it on the menu. A drink with a name already there takes the old one's place.
- `menu()`: the names, in the order in which they first came.
- `refill(ingredient, amount)`: fills the tank as far as it goes and returns how much went in.
- `left(ingredient)`: the amount in the tank.
- `missing(name)`: the ingredients of which there is not enough for one cup, in alphabetical order. Empty for an unknown drink.
- `cups(name)`: how many cups could be made one after another without a refill; `0` for an unknown drink.
- `make(name)`: returns `unknown`, or `short` when something is missing (then **nothing** is taken), or `ok`.

After a cup, the machine calls `low` for each ingredient whose tank was at `lowLevel` or more before the cup and is below it now, in alphabetical order. The watcher may ask the machine questions during the call, and **all tanks must already show what is left after the cup**.

The program has a drink class of its own, `DoubleDrink`, which changes the map it gets from another drink.

In Python the names are `add_drink` and `low_level`.
