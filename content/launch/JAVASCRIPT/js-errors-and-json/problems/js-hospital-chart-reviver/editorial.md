## Problem

**How do you change values while JSON text is being parsed?**

```text
Input                                                               Output
2                                                                   {name:"ravi",seenAt:570,pulses:[72,0]}
{"name":"ravi","seenAt":"09:30","temp":"NA","pulses":[72,"NA",0]}   {at:Bed("B",4),note:"10:15"}
{"at":{"ward":"B","bed":4},"note":"10:15"}
```

In sample 1 `seenAt` turns into 570, the `temp` property disappears, and the pulses array becomes `[72,0]`, keeping the zero.

## Understand The Problem

- The reviver is a second argument of `JSON.parse`.
- Inner values are revived before the object that holds them.
- `null` is a real JSON value and is not the same as missing.

> **Note:** the last call has the key empty and gives the value of the whole text.

## Coming Up With The Solution

### Example 1: a missing pulse in a list

For `{"p":["NA",5]}` the reviver first sees `NA` at index 0 and returns `undefined`, so there is a hole. Then 5 stays. Next it sees the array and filters it to `[5]`. Last it sees the whole object. `filter` skips holes by itself.

**Why this example?** it shows why the array must be handled when its turn comes.

### Brute force

Parse normally and then walk the result with your own recursion, building new objects. It works but repeats the walk that `JSON.parse` already does.

### Optimal

Return `undefined` for `NA`. For an array return the filtered copy. For a key that ends with `At`, check that the value is a string with two digits, a colon and two digits, then compute minutes. For an object with own keys `ward` and `bed`, return a `Bed`. Because children come first, a removed `ward` is already gone when the object is checked.

## Writing The Solution

Read the input, call `readChart`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(size) and the extra space is O(size).

Common mistake: writing `if (!value)` to find missing data, which also removes `0`, `false` and the empty string.

**A reviver works from the leaves up, so parents see cleaned children.**
