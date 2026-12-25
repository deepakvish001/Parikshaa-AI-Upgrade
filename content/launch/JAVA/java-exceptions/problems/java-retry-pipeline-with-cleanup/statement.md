A film scene is shot in `s` steps, numbered `1` to `s`, done in order. Every try of a step is a **take**. A step may be tried at most `limit` times.

Each step has a script, a word. Its `j`-th letter tells what happens in take `j`. After the word ends, every take is `o`.

| letter | work of the take | closing the camera |
|---|---|---|
| `o` | succeeds | fine |
| `g` | throws `Glitch("glitch")` | fine |
| `j` | succeeds | throws `Jam("jam")` |
| `b` | throws `Glitch("glitch")` | throws `Jam("jam")` |
| `x` | throws `Broken("broken")` | fine |

`Glitch` and `Jam` are temporary: take the step again, if a take is left. `Broken` is final: stop at once. A take passes only when both the work and the closing succeed.

When a step gives up, the finished steps are undone, **latest first**, and the scene fails.

**Write these:**

- checked exceptions `Glitch`, `Jam`, `Broken`, and `SceneFailed(int step, int tries, Exception cause)` with the public fields `step` and `tries`;
- a class `Take implements AutoCloseable`. Opening a take of step `i` appends `oi ` to the log, closing appends `ci ` (for example `o2 ` and `c2 `);
- `static int shoot(String[] scripts, int limit, StringBuilder log) throws SceneFailed`: returns the number of takes used. Open each take with try-with-resources. Before throwing, append `ui ` for every finished step `i`.

The cause inside `SceneFailed` is the exception of the last take. `main` is written for you.
