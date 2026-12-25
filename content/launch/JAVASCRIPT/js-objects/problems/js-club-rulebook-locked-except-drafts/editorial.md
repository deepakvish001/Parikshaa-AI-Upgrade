## Problem

**Which function makes a whole nested rulebook read only, except the parts kept under `draft`?**

```text
Input                                       Output
{"fees":{"senior":500},"draft":{"cap":3}}   locked
0                                           written
3                                           locked
set fees.senior 0                           {"fees":{"senior":500},"draft":{"cap":4}}
set draft.cap 4
del draft
```

`fees.senior` sits in an inner object that your function froze, so the write is refused. `draft.cap` is in an open part and changes. Deleting `draft` itself is a change to the book, which is frozen.

## Understand The Problem

- A frozen object refuses writes, new keys and deletes, and in strict mode it throws.
- A reference that was taken earlier points to the same object, so freezing a copy protects nothing.

> **Note:** a part that is already frozen can still hold open objects.

## Coming Up With The Solution

### Example 1: a two level fee table

Take `{"nets":{"slot":{"hour":6}}}`. Freezing the book stops `nets` from being replaced, but `nets.slot.hour` still changes. So the function also visits `nets` and then `slot`, and freezes both. Now the write to `hour` throws.

**Why this example?** one call of `Object.freeze` reaches one level only, and here the number sits three levels down.

### Brute force

Write one loop per level: freeze the book, then its values, then their values. Each extra level needs another loop, so a book with an unknown depth always has a part that is left open.

### Optimal

Freeze the object you are given. Then look at each of its entries. If the key is `draft`, leave that value alone. Otherwise, if the value is not `null` and its `typeof` is `"object"`, call the same function on it. Arrays are objects too, so they are handled by the same line. Every part is visited once.

## Writing The Solution

Read the input, call `lockRules`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) and the extra space is O(d).

Common mistake: returning early because `Object.isFrozen` says yes; someone may have frozen that object on the outside only.

**Freeze is one level deep, so a deep lock is a walk over the whole tree.**
