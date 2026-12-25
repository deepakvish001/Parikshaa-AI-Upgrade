A constellation has `n` satellites. `s` of them carry a dish that can talk to Earth; call them **gateways**. The mission lasts `T` minutes, numbered `1` to `T`.

There are `m` planned laser links. Link `u v l r` joins satellites `u` and `v` in both directions during every minute from `l` to `r`, both ends included.

A satellite is **online** in a minute if it is a gateway, or a chain of links that are active in that minute leads from it to some gateway.

**For every satellite, find the number of minutes in which it is online.**

Write the function `minutesOnline(n, t, gateways, links)` (in Python and C: `minutes_online`) that returns the `n` numbers.
