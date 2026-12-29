## Problem

**Let one object be an old address and a new address at once, on top of a single card.**

```text
Input                             Output
5                                 7 station pune 411001
card asha 7,station PUNE-411001   ok
new asha                          12-b,station PUNE-411001
change asha house 12-b            12-b station pune 411001
old asha
new asha
```

The house changes through the new side. The old side reads the same card, so its first line already says `12-b`.

## Understand The Problem

- `OldAddress` speaks two lines, `NewAddress` speaks four fields. They describe the same thing.
- The card may be written from three sides: old, new and by hand.
- A town may hold dashes, so the last dash is the one that counts.

> **Note:** A two-way adapter has both interfaces, so each side can be handed the same object.

## Coming Up With The Solution

### Example 1: a hostel form

The card says `4,hill` and `KOCHI-682001`. The new office changes the town to `navi-mumbai`. The adapter reads four parts, replaces the third and writes `4,hill` and `NAVI-MUMBAI-682001`. Now the warden writes `5,hill` on paper. The next `house()` gives 5.

**Why this example?** The write by hand comes after a change, which is where a kept copy would be wrong.

### Brute force

Keep house, street, town and pin as fields and copy them to the card after each change. That is two records of one fact, and each writer must remember to renew the other.

### Optimal

Hold only the card. One private method takes its two lines apart, and all readers use it. `change` checks the field and the pin, replaces one part and calls `setLines` once. As it asks only for an `OldAddress`, it can also stand on another adapter.

```text
   old office ---> «interface»        «interface» <--- new office
                    OldAddress         NewAddress
                    line1, line2       house, street, town
                    setLines           pin, change
                    ^       ^            ^
                    |       |            |
             PaperCard     TwoWayAddress-+
                    ^            |
                    +------------+  holds one OldAddress
```

## Writing The Solution

Make one `TwoWayAddress`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a call and the extra space is O(1).

Common mistake: Taking the lines apart in the constructor. Every test from one side passes, and the first write from the other side is lost.

**When two sides share a fact, translate it, do not copy it.**
