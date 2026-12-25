## Problem

**How do you add to one inner list and keep every older register as it was?**

```text
Input           Output
2 3             anu bela
1 anu           chand
0               anu bela dia
add 0 1 bela
add 1 2 chand
add 2 1 dia
```

Each addition builds on the latest version, so club 1 grows from `anu` to three names while club 2 gets one.

## Understand The Problem

- Any old version can be asked for, and any old version can be added to.
- A club that nobody changed looks the same in both versions.

> **Note:** spread copies one level only.

## Coming Up With The Solution

### Example 1: two branches from one register

Let the register be `[["x"], ["y"]]`. `[...clubs]` is a new outer array whose two items are still the same two lists. Put `[...clubs[1], "z"]` at index 1 of the new one. The new register is `[["x"], ["y", "z"]]`, and the old one still has only `y` in its second list.

**Why this example?** one list was replaced and one stayed shared, and the old register is unharmed.

### Brute force

Copy every list and every name for every new version. It is always safe, but it copies far more than it needs.

### Optimal

Make a new outer array with `[...clubs]`. Then give index `c - 1` a new array `[...clubs[c - 1], name]`. The other inner lists are never changed by anyone, so sharing them is fine.

## Writing The Solution

Read the input, call `join`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * (t + members)) and the extra space is O(q * (t + members)).

Common mistake: `next[c - 1].push(name)` after copying only the outer array; every version that shares that list gets the name.

**Copy each level that you change.**
