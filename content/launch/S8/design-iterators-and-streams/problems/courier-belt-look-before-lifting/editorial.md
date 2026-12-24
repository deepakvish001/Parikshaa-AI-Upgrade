## Problem

**Add a way to look at the next parcel to a belt that can only hand parcels over.**

```text
Input      Output
2 6        7
7 4        7
peek       7
peek       1
next       4
has_next   0
next
has_next
```

The first peek takes 7 from the belt and holds it. The second peek and the next both use that held 7. Then 4 is taken and given, and nothing is left.

## Understand The Problem

- The belt has only `more` and `take`.
- A peeked parcel is off the belt but still waiting for `next`.
- With nothing waiting, `peek` and `next` return `-1`.

> **Note:** `has_next` must count the held parcel too.

## Coming Up With The Solution

### Example 1: peeking the last parcel

The belt has one parcel, 9. peek takes it, so the belt is now empty. has_next is still true, because 9 sits in the slot. next returns 9 and the slot is empty.

**Why this example?** The belt is empty while a parcel is still waiting. This is where most mistakes happen.

### Brute force

Empty the whole belt into a list at the start and walk along it. It is fast, but it holds all parcels in memory and does not work for a belt that never ends.

### Optimal

Keep one slot. If a method needs the next parcel and the slot is empty, take one from the belt into the slot. `peek` returns the slot, `next` returns it and empties it, and `has_next` checks the slot or the belt. Each is one step, with one item of memory.

## Writing The Solution

Make one `PeekingBelt`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-belt-look-before-lifti-run]]

The time complexity is O(1) per operation and the extra space is O(1).

Common mistake: asking only the belt in `has_next`, which forgets the held parcel.

**To look ahead in a one-way source, hold exactly one item.**
