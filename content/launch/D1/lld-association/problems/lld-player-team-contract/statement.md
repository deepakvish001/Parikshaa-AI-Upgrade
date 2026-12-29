**Write the classes `Player`, `Team` and `Contract`**, so that a player's link with a team can carry a season and a fee.

`Contract` is the link. A `Team` makes it when it signs a player. It has `player()`, `team()`, `season()`, `fee()` and:

- `changeFee(fee)`: sets a new fee and returns true. It returns false and changes nothing when the team's fees of that season would then add up to more than its budget.

`Team(name, budget)`:

- `name()`, `budget()`. The budget holds **for each season separately**.
- `sign(player, season, fee)` returns a word. `taken`: the player has a contract in that season, with any team. `budget`: the fees of the season would add up to more than the budget. `ok`: the contract is made. `taken` is checked first.
- `cancel(player, season)` ends the contract. It returns true, or false when the player has none with this team in that season.
- `contracts(season)`: the `Contract` objects of the season, in the order of signing.
- `spent(season)`: the sum of their fees.

`Player(name)`:

- `name()`.
- `contractIn(season)`: the `Contract` object of that season, or null.
- `contracts()`: all of the player's contracts, by season from the earliest.
- `earned()`: the sum of their fees.

Whatever is changed, the player and the team must tell the same story. You may add methods of your own.

In Python the methods are `change_fee` and `contract_in`. Null is `None` in Python and `nullptr` in C++.
