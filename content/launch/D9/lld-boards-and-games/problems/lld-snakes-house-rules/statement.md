**Write the classes `StartWith`, `Bounce`, `RollAgain` and `Game`**, a game of snakes and ladders to which every family can add its own house rules.

The interface `HouseRule` is given, with two methods:

- `move(at, roll, to)`: the token stands on `at`, the dice shows `roll`, and so far it would go to `to`. Returns the square where it goes instead, or `to` for no change.
- `again(roll, square)`: does a player who showed `roll` and ended on `square` roll once more?

Your three rules (what is not said here changes nothing, and `again` is false):

- `StartWith(number)`: a token on square `0` stays there, unless `roll` is `number`.
- `Bounce(last)`: a token that would pass `last` goes back by the squares it has too many. With `last` 20, square 23 becomes 17.
- `RollAgain(number)`: `again` is true when `roll` is `number`.

`Game(last, names)`: all tokens start on `0`, and turns go in the order of `names`.

- `addJump(start, end)` adds a snake or a ladder and returns true. It only returns false if `start` is not in `1..last-1`, `end` is not in `1..last`, both are equal, or `start` already has a jump. Tokens that stand on `start` stay there.
- `addRule(rule)` adds a rule for the rolls that follow.
- `roll(number)` moves the player on turn and returns the token's final square:
  1. `to` is `at + number`. Every rule changes it, **in the order in which they were added**.
  2. If `to` is now greater than `last`, the token stays on `at`.
  3. If the token has left `at` and a jump starts on its new square, it takes this one jump, no second one.
  4. A token on `last` wins and the game is over. Otherwise the turn passes on, unless `again` of any rule is true for this final square.
  
  After the end, `roll` only returns `-1`.
- `where(name)` returns a player's square. `turn()` returns the name of the player on turn, `-` after the end. `winner()` returns a name, or `-`.

The program has house rules of its own. Several games may run at once. In Python: `add_jump`, `add_rule`.
