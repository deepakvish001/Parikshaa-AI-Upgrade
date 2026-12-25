A metro line keeps its settings in objects. Object 1 is the line itself, a plain `{}`. A station is made from the line, a gate from a station, and so on. A new object uses every setting of the object it was made from, until it gets its own.

**Write four functions.**

- `makeChild(parent)` returns a new empty object whose prototype is `parent`.
- `find(obj, key)` returns `[steps, holders]`, or `null` if no object on the chain has `key`. `steps` is how many links up the nearest holder is (`0` for `obj` itself). `holders` is how many objects on the chain have `key` of their own.
- `change(obj, key, d)` adds `d` to the value in the nearest holder itself. It does nothing if there is no holder.
- `remove(obj, key)` deletes `key` only if `obj` has it of its own, and returns `true` if it did, else `false`.

Only settings stored by the program count. Names that every JavaScript object already has, such as `toString`, are not settings until the program sets them.
