A thief crossed Station Road during one night that lasted `T` seconds, numbered `1` to `T`. There are `n` old cameras on the road. Camera `i` flashes at seconds `a_i, 2·a_i, 3·a_i, ...` and at no other time. Two cameras can have the same `a_i`, and each of them flashes on its own.

One photo shows exactly `k` flashes reflected in a shop window at the moment the thief passed. Inspector Nandini wants to list the possible moments.

**Count the seconds from `1` to `T` at which exactly `k` cameras flash, and find the first such second.**

Write the function `flashSeconds(n, T, k, a)` (in Python and C: `flash_seconds`) that returns the count and the first second.
