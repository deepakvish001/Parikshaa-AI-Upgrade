## Problem

**How do we keep values of many types in one container and still get the right type back?**

```text
Input            Output
6                new
int gate 40      new
str gate open    40
get int gate     refused
sneak int gate   40
get int gate     2
count any
```

`gate` is stored once as `Integer` and once as `String`, so both puts are new. The raw call tries to store a word as `Integer`; `cast` throws, the old `40` stays, and two values are counted.

## Understand The Problem

- The key is the pair of name and declared type.
- `count` looks at values, not at declared types.
- Both kinds of list share the class `List`.

> **Note:** `Integer` is a subclass of `Number`, so one value can count for both.

## Coming Up With The Solution

### Example 1: one value, two counts

Store `5` under `Number`. `get` with `Integer` finds nothing, because the key says `Number`. `countOf(Integer.class)` still finds it, because the object itself is an `Integer`. So the two questions have different answers.

**Why this example?** the declared type chooses the drawer, the real class of the object answers `isInstance`.

### Brute force

Keep a map from name and type to value and test every value for each count. At most 2000 operations and 2000 records make about four million tests, which is fast enough.

### Optimal

Use a `HashMap<Key, Object>` where `Key` holds the name and the `Class`. `put` first does `type.cast(value)`, so a raw call with the wrong value throws before the map changes. `get` returns `type.cast(map.get(key))`, and `cast(null)` is `null`. `remove` and the replaced flag come from the map's return values. `countOf` loops over the values with `isInstance`.

## Writing The Solution

Make one `Registry`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: trusting the generic signature; a raw call skips that check, because `T` is erased and only `type.cast` really tests the object.

**Generics check at compile time; the `Class` token checks at run time.**
