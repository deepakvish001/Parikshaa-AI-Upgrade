On a film set `n` crew members, numbered `1` to `n`, work in walkie-talkie pairs. The rule: **if A's partner is B, then B's partner is A**, and nobody is their own partner. At the start nobody has a partner.

**Write the class `Actor`.**

- `new Actor(int id)`, `int id()`.
- `Actor partner()`: the partner, or `null`.
- `void pair(Actor other)`: the two become partners. Whoever was the partner of either one before is left alone. If `other` is this actor, do nothing.
- `void leave()`: this actor and the partner, if any, both become alone.
- `boolean speak()`: the partner hears one message. Return `false` if there is no partner.
- `int heard()`: how many messages this actor has heard in all.

The program around your class is written.
