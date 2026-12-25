A film set has `n` make-up rooms. An actor in a room is held by a `shared_ptr<Actor>`. The assistant director has a **call sheet** with `m` lines. A line only remembers an actor: **it must never make an actor stay**.

**Write the class `CallSheet`.**

- `CallSheet(int m)` makes a sheet with lines `1` to `m`, all blank.
- `void note(int k, const shared_ptr<Actor>& a)` writes actor `a` on line `k`, over anything written there. `a` is never empty.
- `shared_ptr<Actor> call(int k)` gives the actor on line `k`, or an empty pointer if the line is blank or the actor no longer exists.
- `int stale()` counts the written lines whose actor no longer exists. A blank line is not stale.

The program around the class is written for you. It keeps the rooms, and one `hand` that can hold one actor. An actor exists as long as a room or the hand holds them. New actors get ids `1, 2, 3, ...`.
