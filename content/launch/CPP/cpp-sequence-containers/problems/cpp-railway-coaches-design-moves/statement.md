Write the class `Yard`: `k` tracks numbered 1 to `k`, each a line of coaches from front to back, and a shed where coaches wait in a queue. `Yard yard(k, maxCoach)` starts empty; coach numbers never exceed `maxCoach`.

- `void arrive(int c, int t)`: new coach `c` at the back of track `t`.
- `void moveBehind(int c, int d)`: take coach `c` out and put it right behind `d`.
- `void moveBlock(int a, int b, int t)`: move the unbroken block from coach `a` to coach `b` to the back of track `t` (same track allowed), keeping order.
- `void scrap(int c)`: remove coach `c` for good.
- `int behind(int c)`: the coach right behind `c`, or 0.
- `void toShed(int t)`: front coach of track `t` to the end of the shed queue.
- `void fromShed(int t)`: the longest-waiting coach to the front of track `t`.
- `int front(int t)`, `int back(int t)`: end coaches, or 0.
- `vector<int> coaches(int t)`: track `t` from front to back.

`toShed` on an empty track and `fromShed` with an empty shed do nothing. `moveBehind`, `moveBlock` and `scrap` do **not** tell you the coach's track. Every coach named is on some track, `c ≠ d`, and `b` is `a` or somewhere behind `a` on the same track.
