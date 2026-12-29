**Find the final score** of a kabaddi match between Home and Away. Each team starts with `7` players on the court. The events come as a string, read left to right:

- `W`: Home puts one Away player out.
- `L`: Away puts one Home player out.

For each event:

- The scoring team gets `1` point, and the out player leaves the court.
- Then **one** out player of the scoring team comes back, if it has anyone out.
- If a team has **no player left**, it is **all out**: the other team gets `2` extra points at once, and all `7` of the empty team return.

Write `finalScore(events)` (Python and C: `final_score`) that **returns Home's points and Away's points**.
