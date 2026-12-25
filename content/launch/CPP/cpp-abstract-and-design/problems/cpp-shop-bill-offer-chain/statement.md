A kirana shop runs offers. Items are numbered, each with a fixed price. Offers are added and removed during the day.

`Line {int item; long long qty;}` and `price` (price of each item) are written for you. **Write the abstract class `Rule`, the rules `FreeUnit(item, k)`, `Percent(p)`, `Flat(m, f)` and the class `Till`.**

A rule works on `due`, the amount still to pay after the rules before it. It takes off at most `due`.

- `FreeUnit`: for every `k` units of `item` **on the whole bill**, one unit's price comes off.
- `Percent`: `due * p / 100` comes off, rounded down.
- `Flat`: if `due` is at least `m`, `f` comes off.

`Till` has:

- `int add(unique_ptr<Rule> r)`: keeps the rule after the others and returns its number, 1, 2, 3, ... Numbers are never used again.
- `bool drop(int id)`: removes that rule; `false` if it is not there.
- `long long checkout(const vector<Line>& bill)`: starts from the full price, applies the rules in the order they were added and returns what is left.
- `int used(int id)`: on how many bills this rule took off more than 0; `-1` if it is not there.
