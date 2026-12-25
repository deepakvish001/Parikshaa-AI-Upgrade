## Problem

**How do you copy a player so that the data is its own and the computed properties stay computed?**

```text
Input      Output
asha       asha 30 30 #asha name,total,innings,label,kit,best bat=2
1 30       asha 80 50 #asha name,total,innings,label,kit,best bat=2
1 bat:2
4
copy 0
bat 1 50
show 0
show 1
```

In sample 1 the copy gets its own `innings` array. After one more score of 50 its getter adds 30 and 50, while the original still has only 30.

## Understand The Problem

- A getter runs each time the property is read, with `this` set to the object it is read from.
- Reading a getter gives a value; only its descriptor gives the function itself.

> **Note:** `structuredClone` and the JSON round trip both turn getters into plain values.

## Coming Up With The Solution

### Example 1: a profile with a score line

Think of `{ balls: [6, 6], get sum() { return this.balls[0] + this.balls[1]; } }`. Its descriptors are two: `balls` has a `value`, `sum` has a `get`. Copy the array for `balls`, and define `sum` with the same function. Change the copy's first ball to 1: its `sum` gives 7, and the original still gives 12.

**Why this example?** the same getter function gives different answers because `this` is a different object.

### Brute force

Build the copy by hand, field by field, and write `total`, `best` and `label` again. It works for this shape, but the code must change whenever a property is added.

### Optimal

Return plain values as they are. For an object or array make an empty one of the same kind and go through `Object.getOwnPropertyDescriptors` in order. A data descriptor gets a deep copy of its `value`; a getter or setter descriptor is kept, since the function reads `this`. Define each on the new object, which keeps the key order.

## Writing The Solution

Read the input, call `cloneProfile`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * s) and the extra space is O(p * s).

Common mistake: recursing over `Object.entries`, which calls every getter and freezes its answer into the copy.

**Copy the description of a property, not only what it says today.**
