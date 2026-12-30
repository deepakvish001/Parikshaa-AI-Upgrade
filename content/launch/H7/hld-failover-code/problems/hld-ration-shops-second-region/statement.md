**Write a class `Router` that decides which region serves the billing machines of all ration shops: `home` or `second`.**

Moving costs every shop a new login. So the traffic must leave an ill region, but must not jump to and fro.

The program makes one `Router(slow, bad_for, good_for, hold)`. It then calls `route(now, home, second)` at each round of checks. `now` is in seconds and grows with every call. `home` and `second` are the results of the two checks: the milliseconds the region took, or `None` if it did not answer. Return `"home"` or `"second"`, the region that serves from now on.

**Checks.** A check is **bad** if it is `None` or more than `slow`; otherwise it is **good**.

**Runs.** Take the first bad check that came after a region's last good one (or its very first check, if none was good). The region has been bad for `now` minus the time of that check: 0 seconds in the round when it turns bad. If its check of this round is good, it is not bad at all. How long it has been good is counted in the same way. A move does not touch these counts.

The traffic starts at `home`. In each round, first take in both checks, then move at most once:

- **Escape:** the serving region has been bad for `bad_for` seconds or more, and the other region's check of this round is good. Move to the other region. `hold` does not matter here.
- **Return:** `second` serves, `home` has been good for `good_for` seconds or more, and `hold` seconds or more have passed since the last move. Move to `home`.
- Otherwise **stay**. So when both regions are bad in this round, the traffic stays where it is, however long that lasts.

**In Java, C++ and JavaScript.**

- `bad_for` is `badFor` and `good_for` is `goodFor`.
- No answer is `null` in Java, where `home` and `second` are `Integer`, and in JavaScript. In C++ they are `optional<int>`, and no answer is `nullopt`.
