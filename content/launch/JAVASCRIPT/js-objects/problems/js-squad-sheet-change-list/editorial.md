## Problem

**How do you list every difference between two nested sheets, in a fixed order?**

```text
Input                                           Output
1                                               3
{"cap":"asha","fee":{"junior":0},"kit":[1,2]}   ~ cap
{"fee":{"junior":0,"senior":5},"cap":"ravi"}    + fee.senior
                                                - kit
```

In sample 1 the walk over `before` meets `cap` (changed), `fee` (both objects, so look inside) and `kit` (gone). Inside `fee`, the new key `senior` is reported before `kit`.

## Understand The Problem

- Objects on both sides are opened up; anything else is compared as one value.
- `Object.keys` gives word keys in the order in which they were added.

> **Note:** a key holding `0` or `null` is still a key.

## Coming Up With The Solution

### Example 1: a small sheet

Take `before` as `{"toss":"won","over":{"six":1}}` and `after` as `{"over":{"six":1,"four":2},"venue":"pune"}`. `toss` is missing in `after`, so `- toss`. `over` is an object on both sides: `six` is equal, `four` is new, so `+ over.four`. Last, the new top key gives `+ venue`.

**Why this example?** all three kinds of line appear, and the nested new key comes before the top level one.

### Brute force

Collect every path of both sheets in two lists and search one list for each entry of the other. That is slow and makes it hard to keep the required order or to stop at a removed branch.

### Optimal

Loop over the entries of `before`. If `after` has no such key, report a removal. If both values are plain objects, call the function with the path grown by one key. Otherwise compare them deeply and report a change if they differ. A second loop over `after` reports the keys that `before` does not have.

## Writing The Solution

Read the input, call `changes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s) and the extra space is O(d).

Common mistake: writing `if (!after[key])` to detect a removed key; a value of zero then looks removed.

**Ask whether the key exists, then ask what it holds.**
