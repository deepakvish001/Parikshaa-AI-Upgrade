Write the classes `Gear` and `FilmSet` so that they print a line when gear is set up and struck (packed away), even when something throws.

`Gear(name, broken)`:
- if `broken` is true, print `<name> broke` and throw `runtime_error(name)`;
- otherwise print `set <name>`. When such a gear is destroyed, print `strike <name>`.

`FilmSet(light, camera, actor, fail)` owns three `Gear` objects, set up in the order light, camera, actor (the actor's costume).
- `fail = 1`, `2` or `3`: the light, camera or actor's gear is broken.
- After all three are set up, if `fail = 4` the constructor prints `check failed` and throws `runtime_error("check")`; otherwise it prints `ready`.
- A destroyed `FilmSet` prints `wrap` first, then its gear is struck in **reverse** order of setting up.

The rest is written: for each of `t` takes it prints `take i`, builds a `FilmSet` inside a `try` block, prints `action`, throws `runtime_error("rain")` if `fail = 5`, else prints `cut`. A caught error prints `stop <message>`, after everything the unwinding printed.
