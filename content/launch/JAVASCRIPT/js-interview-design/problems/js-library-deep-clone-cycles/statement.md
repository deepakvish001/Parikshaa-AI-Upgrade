The school library keeps its catalogue in memory as values that point to each other: plain objects, arrays, `Map`s, `Set`s and objects of the class `Card`. The librarian wants a spare copy to try changes on. The real catalogue must never change.

**Write `deepClone(value)`** and return a full copy.

- Numbers stay as they are. Every object, array, `Map` and `Set` reachable from `value` gets exactly one new copy.
- What was shared stays shared: if two places held the same array, the two places in the copy hold the same new array. Loops (a value that leads back to itself) must work too.
- The keys of a `Map` and the members of a `Set` can be objects. Copy them as well.
- A `Card` must be copied as a `Card`, not as a plain object.
- Keep the order of keys and members.

The program around your function is written for you. It builds the catalogue, calls `deepClone` once, and then makes `q` changes **to the copy only**. A change `i x` goes to container number `i` of the copy: an array gets `x` pushed, a set gets `x` added, an object or card gets the key `new` set to `x`, a map gets the key `x` set to `x`. At the end it prints the original and the copy, and how many containers of the copy were really old ones.
