A constellation has `n` satellites; `s` of them are **gateways** that can talk to Earth. Minutes are numbered `1` to `T`.

There are `m` laser links. Link `u v l r` joins satellites `u` and `v`, in both directions, during every minute from `l` to `r`, both ends included.

A satellite is **online** in a minute if it is a gateway, or a chain of links active in that minute leads from it to some gateway.

**For every satellite, find the number of minutes in which it is online.**

Write the function `minutesOnline(n, t, gateways, links)` (in Python and C: `minutes_online`) that returns the `n` numbers.
