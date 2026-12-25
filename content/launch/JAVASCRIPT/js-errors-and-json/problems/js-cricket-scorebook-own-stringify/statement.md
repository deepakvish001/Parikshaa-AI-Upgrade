The club scorer's old tablet has a broken `JSON.stringify`: it only works for a single string. Your code must turn scorebook values into JSON itself.

**Write the function `toText(value)`.** It returns what `JSON.stringify(value)` would return, and throws a `TypeError` where that would throw for a cycle.

- If an object has a `toJSON` method, call it **once** with the key (`""` for the value given, the property name, or the index as a string) and write its result instead.
- `undefined` and functions: left out of objects, written as `null` in arrays; given directly, the result is `undefined` (not a string).
- `NaN` and `Infinity` are written as `null`, `-0` as `0`.
- A cycle means an object or array that contains itself through its properties. The same object in two separate places is allowed.

You may call `JSON.stringify` only on a string, to quote it. The program calls `toText` for several values one after another and prints each result.
