A telecom company owns `n` radio channels, numbered `1` to `n`. They are arranged in a circle on the control panel: after channel `n` comes channel `1` again.

`q` new towers are switched on one after another. Each tower asks for a channel `x`. It gets channel `x` if that is free. If not, it gets the first free channel after `x`, going around the circle. A channel that is given stays taken for good. There are never more towers than channels.

**Find the channel given to each tower.**

Write the function `giveChannels(n, wishes)` (in Python and C: `give_channels`) that returns the channels in order.
