Write the class `CallSheet`, whose lines remember actors but **must never make an actor stay**. An actor is held by a `shared_ptr<Actor>` in one of `n` rooms.

- `CallSheet(int m)`: lines `1` to `m`, all blank.
- `void note(int k, const shared_ptr<Actor>& a)`: write actor `a` (never empty) on line `k`, over anything there.
- `shared_ptr<Actor> call(int k)`: the actor on line `k`, or an empty pointer if the line is blank or the actor no longer exists.
- `int stale()`: how many written lines name an actor that no longer exists. A blank line is not stale.

The program is written. It keeps the rooms and one `hand` that can hold one actor. An actor exists as long as a room or the hand holds them. New actors get ids `1, 2, 3, ...`.
