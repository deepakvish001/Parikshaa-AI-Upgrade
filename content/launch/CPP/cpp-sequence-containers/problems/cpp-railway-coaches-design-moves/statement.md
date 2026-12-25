A railway yard has `k` tracks, numbered 1 to `k`. Each track holds coaches in a line, from front to back. Next to the tracks is a shed where coaches wait in a queue.

**Write the class `Yard`.** `Yard yard(k, maxCoach)` starts with empty tracks and an empty shed; coach numbers are never larger than `maxCoach`.
- `void arrive(int c, int t)` puts the new coach `c` at the back of track `t`.
- `void moveBehind(int c, int d)` takes coach `c` out and puts it right behind coach `d`.
- `void moveBlock(int a, int b, int t)` takes the unbroken block that starts at coach `a` and ends at coach `b` to the back of track `t` (the same track is allowed), keeping its order.
- `void scrap(int c)` removes coach `c` for good.
- `int behind(int c)` is the coach right behind `c`, or 0.
- `void toShed(int t)` sends the front coach of track `t` to the end of the shed queue.
- `void fromShed(int t)` brings the coach that has waited longest to the front of track `t`.
- `int front(int t)`, `int back(int t)` give the end coaches, or 0.
- `vector<int> coaches(int t)` lists track `t` from front to back.

`toShed` on an empty track and `fromShed` with an empty shed do nothing. Note that `moveBehind`, `moveBlock` and `scrap` do **not** tell you which track the coach is on. Every coach named stands on some track, `c ≠ d`, and `b` is `a` itself or somewhere behind `a` on the same track.
