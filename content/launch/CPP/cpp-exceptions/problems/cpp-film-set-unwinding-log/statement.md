A film unit shoots `t` takes. Every take needs three pieces of gear, set up in this order: a light, a camera and an actor's costume. Anything can fail, and whatever was set up must be struck (packed away) again.

**Write the classes `Gear` and `FilmSet`.**

`Gear(name, broken)`:
- if `broken` is true, it prints `<name> broke` and throws `runtime_error(name)`;
- otherwise it prints `set <name>`. When such a gear is destroyed, it prints `strike <name>`.

`FilmSet(light, camera, actor, fail)` owns three `Gear` objects, set up in the order light, camera, actor. `fail = 1`, `2` or `3` means the light, the camera or the actor's gear is broken. After all three are set up, the constructor prints `check failed` and throws `runtime_error("check")` if `fail = 4`; otherwise it prints `ready`. When a `FilmSet` is destroyed, it prints `wrap` first, and then its gear is struck in the reverse order of setting up.

The program around your classes is written for you. For each take it prints `take i`, builds a `FilmSet` inside a `try` block, prints `action`, throws `runtime_error("rain")` if `fail = 5`, and otherwise prints `cut`. A caught error is printed as `stop <message>`, after everything the unwinding printed.
