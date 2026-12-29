**Find the channel given to each tower.**

- There are `n` channels, numbered `1` to `n`, arranged in a circle: after channel `n` comes channel `1`.
- `q` towers are switched on one after another. Each asks for a channel `x`.
- It gets `x` if that is free. If not, it gets the first free channel after `x`, going around the circle.
- A given channel stays taken. There are never more towers than channels.

Write `giveChannels(n, wishes)` (in Python and C: `give_channels`) that returns the channels in order.
