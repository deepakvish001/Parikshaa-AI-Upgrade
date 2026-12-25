## Problem

**How do you change what `JSON.stringify` writes, without copying the data?**

```text
Input                                       Output
1 phone                                     {"students":[{"name":"asha","room":12,"due":"Rs 4.05","meals":["lunch","tea"],"paid":[null,"Rs 1.00"]},{"name":"ravi","room":7,"fine":"Rs 2.50","note":"late","meals":[],"paid":[]}],"total":"Rs 5.05"}
2 505
asha 12 99999 405 0 - 2 tea lunch 2 0 100
ravi 7 88888 0 250 late 0 0
```

In sample 1 the phone keys vanish, the fine of `0` is not written for asha, and the zero payment inside the array shows as `null`.

## Understand The Problem

- Two hooks: `toJSON` on a class, and the replacer argument.
- `undefined` removes a property but becomes `null` in an array.
- A `Set` has no own keys, so without help it prints as `{}`.

> **Note:** the replacer is also called once for the whole value, with the key empty.

## Coming Up With The Solution

### Example 1: a zero fine

For `{fine: money of 0}` the engine first calls `toJSON` and gets `Rs 0.00`. Then it calls the replacer with key `fine` and that string, with `this` set to the object. `this.fine` is still the `Money`, its paise is 0, so the replacer returns `undefined` and the text is `{}`.

**Why this example?** it shows that the check must use the original object.

### Brute force

Build a second copy of everything with the changes made by hand, then stringify it. It costs memory and code, and a field added later is easily forgotten.

### Optimal

Let `toJSON` format money. Write the replacer as a normal function, not an arrow, so that `this` is the holder. Return `undefined` for hidden keys of objects and for a holder value that is a zero `Money`. Turn a `Set` into a sorted array. Return every other value as it came.

## Writing The Solution

Read the input, call `makeReport`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size) and the extra space is O(size).

Common mistake: testing `value instanceof Money`, which is never true because `toJSON` has already run.

**toJSON changes the value first; the replacer decides last.**
