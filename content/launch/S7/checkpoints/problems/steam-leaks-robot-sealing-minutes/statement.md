A long steam pipe in a factory has `n` leaks. Leak `i` is at position `pos[i]` metres and loses `loss[i]` litres of steam **every minute** until it is sealed.

A repair robot starts at position `start`. It moves 1 metre per minute in either direction. To seal a leak it must stand on it and work for exactly **1 minute**; that leak still loses steam during that minute. A safety rule applies: the **first time** the robot reaches an open leak, it must seal it before it moves on. It can never walk past an open leak.

**Find the least total steam lost until every leak is sealed.**

Write the function `leastSteam(start, pos, loss)` (in Python and C: `least_steam`) that returns this total.
