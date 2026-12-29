Write a scene shooter that retries steps and undoes finished ones on failure. Steps `1` to `s` run in order; every try of a step is a **take**, at most `limit` per step.

Each step has a script word; its `j`-th letter is take `j`, and after the word ends every take is `o`.

| letter | work of the take | closing the camera |
|---|---|---|
| `o` | succeeds | fine |
| `g` | throws `Glitch("glitch")` | fine |
| `j` | succeeds | throws `Jam("jam")` |
| `b` | throws `Glitch("glitch")` | throws `Jam("jam")` |
| `x` | throws `Broken("broken")` | fine |

`Glitch` and `Jam` are temporary: retry if a take is left. `Broken` is final: stop at once. A take passes only if work and closing both succeed. When a step gives up, undo the finished steps, **latest first**, and the scene fails.

- Checked `Glitch`, `Jam`, `Broken`, and `SceneFailed(int step, int tries, Exception cause)` with public fields `step` and `tries`.
- `Take implements AutoCloseable`: opening a take of step `i` appends `oi ` to the log, closing appends `ci ` (e.g. `o2 `, `c2 `).
- `static int shoot(String[] scripts, int limit, StringBuilder log) throws SceneFailed`: return takes used. Open each take with try-with-resources. Before throwing, append `ui ` for every finished step `i`. The cause is the last take's exception.

`main` is written.
