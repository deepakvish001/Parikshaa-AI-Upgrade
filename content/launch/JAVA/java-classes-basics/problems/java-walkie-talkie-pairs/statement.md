Write the class `Actor` for walkie-talkie pairs, with the rule: **if A's partner is B, then B's partner is A**, and nobody is their own partner. There are `n` actors, numbered `1` to `n`; at the start nobody has a partner.

- `new Actor(int id)`, `int id()`.
- `Actor partner()`: the partner, or `null`.
- `void pair(Actor other)`: the two become partners. Whoever was partner of either one before is left alone. If `other` is this actor, do nothing.
- `void leave()`: this actor and the partner, if any, both become alone.
- `boolean speak()`: the partner hears one message. Return `false` if there is no partner.
- `int heard()`: how many messages this actor has heard in all.

The program around your class is written.
