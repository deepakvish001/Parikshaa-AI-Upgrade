## Problem

**How do you make a new version of a nested plan that shares everything the edit leaves alone?**

```text
Input                                   Output
{"bat":{"overs":5},"gym":{"reps":10}}   new 2
3                                       {"bat":{"overs":5},"gym":{"reps":10}}
set 0 bat.overs 8                       {"bat":{"overs":8},"gym":{"reps":10}}
show 0
show 1
```

The edit goes through the root and `bat`, so those two are copied. `gym` is not on the way, so both versions hold the same object, and the count is 2.

## Understand The Problem

- A spread copy `{ ...plan }` is new at the top level only; its inner objects are the same ones.
- An edit that changes nothing must hand back the old object, so the count is 0.

> **Note:** writing into a shared inner object would change old versions too.

## Coming Up With The Solution

### Example 1: a fielding slot

Take `{"field":{"slip":2,"gully":1},"pads":{"pairs":4}}` and set `field.slip` to 3. At the root, go to `field`. There `slip` differs, so make a copy of `field` with the new number. It came back different, so copy the root and put the new `field` in. `pads` is carried over as it is.

**Why this example?** two objects are new and one is shared, and the old plan still says 2.

### Brute force

Copy the whole plan with `JSON.parse(JSON.stringify(plan))` and write into the copy. Old versions are safe, but every edit copies every object, up to 200 here for one number, and nothing is shared.

### Optimal

Let the function handle one key and call itself for the rest of the path. At the last key, if the number is already there, return `plan`. Higher up, if the child returned is the same object as before, return `plan` too. Only otherwise return `{ ...plan, [key]: child }`. Removing works the same way, with `delete` on a fresh copy at the last step.

## Writing The Solution

Read the input, call `withValue`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * d * w) and the extra space is O(q * d * w).

Common mistake: copying the root once and then writing down the path; the inner objects are still the old ones.

**Copy the path, share the rest.**
