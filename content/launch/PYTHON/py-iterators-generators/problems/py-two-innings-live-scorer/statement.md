A club app follows two chases at once. In a chase a team has `overs` overs to score `target` runs.

**Write the generator `innings(overs, target)`.** Its first value is the state before any ball. After that, each `send(ball)` gives it one delivery, and it answers with the new state `runs/wickets balls striker`.

- `ball` is a text: `0` to `6` (runs off a legal ball), `W` (a wicket on a legal ball, no run) or `wd` (a wide: 1 run, not a legal ball).
- Batters are numbered. Number 1 takes strike, number 2 is at the other end. After a `W` the next number takes the striker's place.
- Odd runs off a legal ball swap the ends. After every 6th legal ball the ends swap too (also after a wicket). A wide swaps nothing.
- The chase ends when `runs ≥ target`, or else when 10 wickets are gone or the overs are used up. On that delivery the generator does not yield: it **returns** `WIN`, `TIE` or `LOSS`, then `runs/wickets balls`. It is a `TIE` when the runs are one less than the target.

`balls` counts legal balls. The program around the generator is written for you: it primes each generator with `next`, sends the balls, prints a returned text, and prints `closed` for a ball sent to a finished generator. The event `new` starts that chase again with a fresh generator.
