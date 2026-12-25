## Problem

**How would you write `JSON.stringify` yourself, with all its odd rules?**

```text
Input                        Output
3 3                          {"runs":42,"list":[null,null,"at:2"]}
o 3 runs n42 out u list @1   [null,null,"at:2"]
a 3 x nan @2                 undefined
w
@0 @1 u
```

In sample 1 the key `out` is left out because its value is `undefined`, while the same kind of value inside an array would be `null`.

## Understand The Problem

- The rules for objects and arrays differ for `undefined` and functions.
- `toJSON` runs before the type is checked and gets the key as a string.
- A cycle is found on the open path only.

> **Note:** a function that returns `undefined` for "write nothing" lets the caller choose between skipping and `null`.

## Coming Up With The Solution

### Example 1: a player object with `toJSON`

Take `[p]` where `p.toJSON` returns `"at:"` plus its key. The array writes item 0 with key `0`, so `toJSON` gets the string `0` and the result is `["at:0"]`. Given alone, `p` gets the empty key and prints `"at:"`.

**Why this example?** it shows that the key depends on where the object sits.

### Brute force

Recurse with an array of parents and search it at each object. It is right but slower on deep data, and easy to forget to remove from.

### Optimal

One function `write(key, v)`. First call `toJSON` if it exists. Then answer for null, string, number and boolean at once, and return `undefined` for other non-objects. For objects, throw `TypeError` if it is in the open set, add it, write the children, and delete it. In arrays replace a missing piece by `null`; in objects skip the property.

## Writing The Solution

Read the input, call `toText`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size) and the extra space is O(depth).

Common mistake: adding to the set and never deleting, which reports a cycle for any shared object.

**Apply toJSON once, then switch on the type, and keep only the open path.**
