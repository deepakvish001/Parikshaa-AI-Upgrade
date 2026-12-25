## Problem

**Which keys and array items are lost or changed when a card travels as JSON text?**

```text
Input                    Output
1                        {"name":"asha","marks":[7,null,9]}
3                        dropped: greet
name str asha            nulled: -
greet fn                 holes: 1
marks list 3 7 undef 9
```

The card has a name, a function and an array. The function is not data, so its key is left out. The array must keep its three places, so the `undefined` in the middle is written as `null` and counts as one hole.

## Understand The Problem

- `JSON.stringify` turns a value into text and `JSON.parse` turns text back into a value.
- JSON has no word for `undefined`, `NaN`, `Infinity` or a function.
- Objects and arrays treat a missing word differently.

> **Note:** a value that was already `null` has lost nothing.

## Coming Up With The Solution

### Example 1: one card there and back

Take the card with `fee` equal to `Infinity`, `pet` equal to `undefined` and `days` equal to `[1, NaN]`. The text is `{"fee":null,"days":[1,null]}`. Reading it back, `pet` is missing, so it is dropped. `fee` is there but now `null`, so it is nulled. In `days`, the second item changed to `null`, so there is one hole.

**Why this example?** three different kinds of loss appear in one small card.

### Brute force

Write a test for each special value: is it `undefined`, a function, `NaN`, `Infinity`, and is it inside an array or an object. It can be done, but one forgotten case gives a wrong report.

### Optimal

Do not guess the rules in code. Make the text, parse it, and compare the copy with the original. A key that the copy does not own was dropped. A key that turned from something else into `null` was nulled. For arrays, compare position by position and count the changes. `Object.hasOwn` tells whether a key is there.

## Writing The Solution

Read the input, call `sendCard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * k * m) and the extra space is O(k * m).

Common mistake: looking only for `NaN` and forgetting that `Infinity` is also written as `null`.

**JSON keeps data, not everything a JavaScript object can hold.**
