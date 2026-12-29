**Write the classes `LargestFirst` and `SnackMachine`**: a machine that sells snacks for coins, gives change, and can be opened for service.

The interface `ChangeMaker` is given. `pick(amount, coins)` gets an amount above `0` and a map from coin value to number of coins. It returns a list of coins that add up to `amount`, or an empty list when it finds none. **It may use up the map it gets**, so the machine must give it a map of its own.

`LargestFirst()` goes from the largest value to the smallest and takes as many of each as fit and exist. If something is left over, it returns an empty list and does not try again.

`SnackMachine(changeMaker)` starts empty and not in service. Coins are `1`, `2`, `5`, `10` and `20`.

- `openService()`: `false` when already in service or when `credit()` is above `0`. `closeService()`: `false` when not in service.
- `load(slot, price, count)`: `false` outside service. A known slot gets the new price, and `count` is added to its snacks.
- `addCoins(value, count)`: coins for change. `false` outside service or for a value that is no coin.
- `insert(value)`: a buyer's coin. `false` in service or for a value that is no coin.
- `credit()`: the sum of the inserted coins not yet spent or given back.
- `buy(slot)` returns the first word that is true: `service` (in service), `unknown` (no such slot), `sold_out`, `short` (credit below the price), `no_change`, `ok`.
- `cancel()`: puts the inserted coins into the tray in the order they came and returns their sum, maybe `0`.
- `takeTray()`: empties the tray and returns its coins, oldest first.
- `cash()`: the sum of the machine's own coins, without the credit and the tray.

With `ok`, the inserted coins become the machine's own **before** the change is picked, so they can be change too. The change goes into the tray as picked, one snack leaves and the credit is `0`. With any other word **nothing changes**.

The program runs many machines at once and has its own `SmallestFirst`.

In Python the names are `open_service`, `close_service`, `add_coins` and `take_tray`.
