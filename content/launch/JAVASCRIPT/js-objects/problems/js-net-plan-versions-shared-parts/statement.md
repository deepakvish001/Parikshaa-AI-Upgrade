**Write two functions** for a practice plan kept as nested objects with numbers at the ends. Every edit gives a **new version**, and every old version must stay exactly as it was. The new version must **reuse** (the very same object, not a copy) every object the edit does not touch. `path` is an array of keys.

- `withValue(plan, path, value)` returns a plan in which the key at the end of `path` holds the number `value`. Keys missing on the way are made as new objects.
- `without(plan, path)` returns a plan in which the key at the end of `path` is removed. Objects that become empty stay.

A request changes nothing if the key already holds that number, if the key to remove is not there, or if a step on the way is a number. Then **return `plan` itself**.

The program around the functions is written for you. It keeps all versions and counts the objects of each new version that are not in the version it came from.
