## Problem

**How do you make a crate that behaves as a number or a string, and a live window on it that cannot change it?**

```text
Input         Output
7             okra
NEW okra 40   40
VIEW 1        okra:40okra:40
TEXT 2        [object Crate] YES NO
NUM 2         SEALED
PLUS 1 2
KIND 2
MARK 2 sold
```

The view reads through to the okra crate. In a template it is the name, in `h * 1` the weight, and with `+` the pair. The write is refused because the `set` trap answers `false`.

## Understand The Problem

- `Symbol.toPrimitive` gets the hint `number`, `string` or `default`; `+` uses `default`.
- A view is the same crate seen through a proxy, not a copy.

> **Note:** `instanceof Crate` works on a proxy by itself, because the proxy has the target's prototype.

## Coming Up With The Solution

### Example 1: a view of a growing crate

Make a crate of `98` and a view. `add(5)` on the view returns `"SEALED"`. `add(5)` on the crate gives `103`. Now the view's `kg` is `103` and `view instanceof Heavy` is `true`.

**Why this example?** one object holds the weight, so there is nothing to keep in step.

### Brute force

Copy the crate for each view and update every copy after every change. It breaks as soon as one path is forgotten, and it costs more work for every view made.

### Optimal

Give the class the three symbols: `toPrimitive` answers each hint, `toStringTag` names the type, and a static `hasInstance` on `Heavy` checks the weight. `seal` returns a proxy. Its `get` returns its own `add`, else calls `Reflect.get(target, key)` with the target as receiver, and binds functions to the target. Its `set` returns `false`, which throws in strict code.

## Writing The Solution

Read the input, call `seal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: forwarding with the proxy as receiver: the `kg` getter then looks for `#kg` on the proxy and throws.

**A proxy has no private fields; send the work back to the real object.**
