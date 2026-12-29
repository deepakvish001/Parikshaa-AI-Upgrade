Order a robot's leak repairs so that the total steam lost is as small as possible.

- A pipe has `n` leaks. Leak `i` is at position `pos[i]` metres and loses `loss[i]` litres **every minute** until sealed.
- The robot starts at `start` and moves 1 metre per minute, either way.
- To seal a leak it stands on it and works for exactly **1 minute**. The leak still loses steam during that minute.
- The **first time** the robot reaches an open leak, it must seal it before moving on. It can never walk past an open leak.

**Return the least total steam lost until every leak is sealed.**

Write the function `leastSteam(start, pos, loss)` (in Python and C: `least_steam`) that returns this total.
