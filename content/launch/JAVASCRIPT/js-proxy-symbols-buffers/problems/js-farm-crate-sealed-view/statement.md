A farm sells vegetables in crates. A crate has a `name` and a weight `kg`. A buyer may look at a crate through a **sealed view**, which shows everything the crate shows but cannot change it.

**Write `class Crate`, `class Heavy` and `function seal(crate)`.**

- `new Crate(name, kg)`. The weight is kept in a private field `#kg`; `crate.kg` reads it. `crate.add(x)` adds `x` (the weight never goes below `0`) and returns the new weight.
- Where JavaScript needs a **number**, a crate gives its weight. Where it needs a **string** (a template literal), it gives its name. With `+` it gives the string `name:kg`.
- `Object.prototype.toString.call(crate)` gives `[object Crate]`.
- `x instanceof Heavy` is `true` exactly when `x` is a crate (or a view of one) weighing at least `100`.
- `seal(x)` takes a crate or a view and returns a view. All of the above works on a view, and it always shows the crate as it is **now**. `view.add(x)` changes nothing and returns the string `"SEALED"`. Writing any property on a view throws a `TypeError`.
