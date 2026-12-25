## Problem

**How can you answer `instanceof` yourself by looking only at prototype links?**

```text
Input                   Output
7                       yes
family Strings -        yes
family Violin Strings   no
player asha Violin      no
ask asha Violin
ask asha Strings
ask asha Array
lit string String
```

Asha was made from `Violin.prototype`, whose prototype is `Strings.prototype`, then `Object.prototype`. So she is a Violin and a Strings, but not an Array.

## Understand The Problem

- The check is about links between objects, not about which function built them.
- `swap` changes what `C.prototype` is, so old players stop matching.
- A primitive has no chain of its own.

> **Note:** `Object.getPrototypeOf("ab")` answers with `String.prototype`, so primitives must be refused first.

## Coming Up With The Solution

### Example 1: a player moved to another section

Take sections `Drums` and `Bass` and a player `neel` from `Drums`. After `move neel Bass` his first link is `Bass.prototype`, then `Object.prototype`. Asking `Drums` walks both links and the end `null` without a match: `no`.

**Why this example?** the answer follows the links as they are now, not the history.

### Brute force

Put every link of the chain in an array and then search the array. It is right, but the list is not needed, because we can compare while walking.

### Optimal

Return `false` for anything that is not an object or function. Then set `link` to the prototype of the value and loop until `null`; return `true` at the first link identical to `C.prototype`.

## Writing The Solution

Read the input, call `isA`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d) and the extra space is O(q).

Common mistake: comparing only the first link, which fails for every inherited section.

**`instanceof` is a walk up the chain looking for one object.**
