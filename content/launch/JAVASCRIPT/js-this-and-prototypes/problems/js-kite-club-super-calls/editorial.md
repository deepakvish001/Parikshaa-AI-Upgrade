## Problem

**How do you build a family of types from plain objects, with calls up to the parent?**

```text
Input                 Output
5                     17
type Box Kite add 5   red.pro
make red Box 10 red
fly red 2
sign Box pro
title red
```

The kite `red` has no `fly` of its own, so `Box.fly` is found. It asks the method above `Box`, gets 12 and adds 5. The later sign works because the kite looks it up only when called.

## Understand The Problem

- A type is an object; its parent is its prototype.
- Methods are found at call time, not copied.
- A parent call keeps the same kite as `this`.

> **Note:** "above" is measured from the type that holds the method, never from the kite.

## Coming Up With The Solution

### Example 1: three levels

Take `Kite`, then `P` with `add 2`, then `Q` with `mul 4`, and a kite of length 3 from `Q`. For wind 1, `Q` asks above `Q` and reaches `P`; `P` asks above `P` and reaches the base, which gives 4. Then `P` gives 6 and `Q` gives 24.

**Why this example?** each step moves exactly one level, so it ends.

### Brute force

Keep a table of parent names and walk it by hand for each call. It is right, but it rebuilds what the engine already does with prototypes.

### Optimal

`extend` and `make` are the same move: `Object.create` to link, then `Object.assign` for own properties. `superCall` reads `name` from `Object.getPrototypeOf(home)`, which searches further up if needed, and applies it to `self`.

## Writing The Solution

Read the input, call `superCall`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d) and the extra space is O(q).

Common mistake: taking the parent of the kite's parent, so a method in the middle finds itself again and the stack overflows.

**Search from `home`, run on `self`.**
