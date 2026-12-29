**Write the classes `StartWith`, `Bounce`, `RollAgain` and `Game`**, a game of snakes and ladders to which every family can add its own house rules.

The interface `HouseRule` is given, with two methods:

- `move(at, roll, to)`: the token stands on `at`, the dice shows `roll`, and the rules before this one send it to `to`. Returns the square where it shall go instead, or `to` for no change.
- `again(roll, square)`: may the player roll once more, after showing `roll` and ending on `square`?

Your three rules. What is not said here changes nothing, and `again` is false.

- `StartWith(number)`: a token on square `0` stays there, unless `roll` is `number`.
- `Bounce(last)`: a token that would pass `last` goes back by the squares it has too many. With `last` 20, square 23 becomes 17.
- `RollAgain(number)`: `again` is true when `roll` is `number`.

`Game(last, names)`: all tokens start on `0`, and the players take turns in the order of `names`.

- `addJump(start, end)` puts in a snake or a ladder and returns true. It returns false and changes nothing if `start` is not in `1..last-1`, `end` is not in `1..last`, both are equal, or `start` already has a jump. Tokens that stand on `start` stay there.
- `addRule(rule)` adds a rule, which counts from the next roll on.
- `roll(number)` moves the player whose turn it is and returns the square where the token ends:
  1. `to` is `at + number`. Every rule changes it, **in the order in which they were added**.
  2. If `to` is now greater than `last`, the token stays on `at`.
  3. If the token has left `at` and a jump starts on its new square, it takes this one jump, and no second one.
  4. A token on `last` wins and the game is over. Otherwise the turn passes on, unless `again` of any rule is true for the square of step 3.
  
  When the game is over, `roll` returns `-1` and changes nothing.
- `where(name)` returns a player's square. `turn()` returns the name of the player whose turn it is, `-` when the game is over. `winner()` returns the winner's name, or `-`.

The program has house rules of its own. Several games may run at once. In Python: `add_jump`, `add_rule`.
