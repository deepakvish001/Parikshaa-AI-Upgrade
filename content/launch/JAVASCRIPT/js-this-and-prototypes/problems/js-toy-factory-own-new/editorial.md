## Problem

**How do you do by hand everything that `new` does for a maker function?**

```text
Input             Output
3                 object maker top 50 hand 1 #top
toy top 2 30 20   object maker car 75 hand 2 #car
toy car 1 75      object maker top 0 hand 3 #top
toy top 0
```

The toy maker only writes fields on `this` and returns nothing. So each result is the fresh object, its prototype is the maker's prototype, and the label method is found there.

## Understand The Problem

- The prototype of the result matters as much as its fields.
- A returned value wins only when it is an object or a function.
- `hand` shows the real `new` was not used.

> **Note:** `typeof null` is `"object"`, so `null` needs its own check.

## Coming Up With The Solution

### Example 1: a maker that returns a number

Take `num ring 2 4 5`. We create an object from `num.prototype` and run the maker on it: it writes tag `ring` and total 9, then returns 9. A number is not an object, so we throw it away and give back the object.

**Why this example?** this is the case where keeping any truthy return value goes wrong.

### Brute force

Make `{}`, call the maker with `F.apply`, and return the object. It loses the prototype, so no labels, and it ignores the shelf that hands back an old toy.

### Optimal

Take `F.prototype` if it is an object, else `Object.prototype`, and give it to `Object.create`. Apply `F` to the new object with every argument. Then test the returned value: a function, or a non-null object, is the answer; anything else is ignored.

## Writing The Solution

Read the input, call `construct`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total parts) and the extra space is O(q).

Common mistake: writing `return result || obj`, which lets a number or a string replace the object.

**`new` is create, link, run, and then choose.**
