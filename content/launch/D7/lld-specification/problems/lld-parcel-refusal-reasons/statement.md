**Write four rules for a parcel counter that say why a parcel is refused: `AtMost`, `Every`, `OneOf` and `Not`.**

A `Parcel` is given. Its `get(field)` returns a number for `weight`, `length` or `value`. The interface `Rule` is given too. It has one method, `reasons(parcel)`, which returns a list of words. **An empty list means that the rule accepts the parcel.**

- `AtMost(field, limit, reason)` accepts when the field is `limit` or less. Otherwise it returns only `reason`.
- `Every(rules)` accepts when all its rules accept. Otherwise it returns the reasons of all its rules, in the order of the rules. It does not stop at the first refusal. A word that comes more than once is kept only at its first place.
- `OneOf(rules)` accepts when at least one of its rules accepts. When all refuse, it returns their reasons in the same way as `Every`.
- `Not(rule, reason)` accepts when `rule` refuses. When `rule` accepts, it returns only `reason`.

Any rule can be a part of another, also a joined one.

The program has a rule of its own, `Notice`: a board with words on it. It refuses while a word is on the board, and it returns **its own list**, the board itself. Your rules must not change a list that a part returned.

The other way round, the list that you return belongs to the program, which empties it after printing. So return a new list each time.
