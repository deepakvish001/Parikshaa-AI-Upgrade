Two scorers write the card of the same cricket match as nested objects and arrays. They fill it in any order, and each adds private notes for themselves.

**Write the function `sameCard(a, b)`** that returns `true` if the two values mean the same card, and `false` if not.
- Numbers, strings, booleans, `null` and `undefined` are equal only if `===` says so.
- Two arrays are equal if they have the same length and equal values at every index.
- Two objects are equal if they have the same set of keys and equal values under each key. The order of the keys does not matter.
- A key that starts with `_` is a private note. Ignore it, at every depth.
- A key that is there with the value `undefined` is **not** the same as a missing key.
- An array, an object and `null` are never equal to each other.

The program around the function is written for you. It reads the cards, turns every string `"?"` into `undefined` and calls your function.
