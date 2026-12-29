**Write the class `BatterEntry`**: the line of one batter on the scoreboard of a gully match.

- `BatterEntry(name)`: a batter who has faced no ball yet.
- `name()`: the name given.
- `addBall(runs)`: the batter faces one more ball and makes `runs`, from `0` to `6`.
- `correctBall(number, runs)`: the scorer made a mistake. Ball `number` of this batter gets `runs` in place of what was written; the first ball is number `1`. Returns `true`. When this batter has no ball with that number, returns `false` and nothing changes. A correction is not a new ball.
- `runs()`: the runs of all the balls together.
- `balls()`: how many balls were faced.
- `boundaries()`: how many balls have `4` or `6` runs.
- `strikeRate()`: `runs × 100 ÷ balls`, rounded down, and `0` when no ball was faced.
- `isFasterThan(other)`: `true` when the `strikeRate()` of this batter is larger than that of `other`, another `BatterEntry`. Equal is `false`.

The board may be read at any time, also right after a correction. **Every answer must fit the balls as they are written at that moment.**

In Python the methods are `add_ball`, `correct_ball`, `strike_rate` and `is_faster_than`.
