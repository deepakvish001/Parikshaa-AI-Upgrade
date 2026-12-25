You keep the scoreboard of a village kabaddi match between Home and Away. Each team starts with `7` players on the court.

The match is a string of events, read from left to right:

- `W`: Home puts one Away player out.
- `L`: Away puts one Home player out.

The team that does it gets `1` point. The player who is put out leaves the court. Also, **one** out player of the scoring team comes back, if that team has anyone out.

When a team has **no player left** on the court, it is **all out**: the other team gets `2` extra points at once, and all `7` players of the empty team come back.

**Find the final score.**

Write the function `finalScore(events)` (in Python and C: `final_score`) that returns Home's points and Away's points.
