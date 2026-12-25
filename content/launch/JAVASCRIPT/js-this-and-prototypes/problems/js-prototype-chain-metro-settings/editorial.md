## Problem

**How do you find which object really owns a setting, and change or delete it there?**

```text
Input           Output
6               30 2 1
set 1 fare 30   35
new 1           35 0 1
new 2
get 3 fare
add 3 fare 5
get 1 fare
```

The fare is stored in the line, two links above gate 3. Adding 5 changes the line's value, so every object below sees 35.

## Understand The Problem

- Reading goes up the chain; writing with `=` stays on the object.
- `delete` only removes an object's own key.

> **Note:** the chain goes on above the line into `Object.prototype`.

## Coming Up With The Solution

### Example 1: a shadowed fare

The line has `fare` 20. A station is its child and sets `fare` 25. A gate is made from the station. `find(gate, "fare")` checks the gate (nothing), the station (hit at 1 step) and the line (second hit), so it gives `[1, 2]`. `change(gate, "fare", 1)` writes 26 into the station; the line stays 20.

**Why this example?** it shows the nearest holder hiding a farther one.

### Brute force

Keep your own parent numbers and dictionaries. That works, but then the objects are not linked, and reading `obj.fare` directly shows nothing.

### Optimal

`Object.create(parent)` gives an empty object linked to `parent`. Walk with `Object.getPrototypeOf` until `Object.prototype`, and test each level with `Object.hasOwn`, which works even when a setting is called `hasOwnProperty`. One walk gives both numbers. To change a value, write into the holder `o`, not into `obj`. To remove, check ownership first, because `delete` answers `true` also for a missing key.

## Writing The Solution

Read the input, call `find`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * depth) and the extra space is O(objects + settings).

Common mistake: writing `obj[key] += d`, which reads from the holder but writes a new copy on `obj`.

**Reads climb the chain, writes stay where you put them.**
