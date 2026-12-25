A film has `n` scenes, numbered `1` to `n`. One scene is shot each day, so the shoot takes `n` days. Some scenes have a rule: **scene `u` must be shot before scene `v`**. A **schedule** is any order of all `n` scenes that keeps every rule.

Each actor appears in a fixed set of scenes. The actor is **on the payroll** from the day of their first scene to the day of their last scene, both days counted, even on days without a scene of theirs.

**For every actor, find the total number of payroll days, added over all schedules.**

Write the function `actorDays(n, rules, actors)` (in Python and C: `actor_days`) that returns one total per actor.
