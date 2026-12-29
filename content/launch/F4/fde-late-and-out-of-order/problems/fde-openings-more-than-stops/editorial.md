## Problem

**Count each door opening once while remembering as few message IDs as possible.**

```text
Input
1
{"keep": 10, "messages": [[100, 100, "a7"], [103, 100, "a7"], [105, 105, "a8"], [112, 111, "a9"]]}

Output
{"held": [1, 1, 2, 2], "words": ["counted", "repeat", "counted", "counted"]}
```

With `keep` 10 the repeat of a7 at 103 is known. At 112 a7 is too old to be accepted, so its ID is not needed any more, and two IDs are held.

## Understand The Problem

- Forgetting is safe only because old messages are refused. The two rules belong together.
- Age is measured from `made`, the time of the opening, and not from the arrival.
- A message made exactly `keep` minutes ago is still accepted, so its ID must still be there.

> **Note:** Choose `keep` with the maker of the box: it must be longer than the box goes on trying. The messages called old are a good sign of trouble, so give them to a person and do not throw them away.

## Coming Up With The Solution

### Example 1: the gate of a wedding hall

Keep 5. A guest's slip made at 20 is counted at 20. At 25 the same slip comes back: 20 is not below 20, so it is known and a repeat. At 26 it would be old, and its number can be rubbed out.

**Why this example?** It shows the last minute in which the memory is needed and the first in which it is not.

### Brute force

For every message look through all the earlier ones. The words are right, but the device keeps everything, which is what filled its memory in the first place.

### Optimal

Keep a dict for the question "is it known?" and a heap ordered by `made` for the question "who may go?". On each call first remove from both what has become old. Then apply the three rules. Each ID goes in once and out once.

## Writing The Solution

Make one `Openings`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) per case and the extra space is O(k) for the k messages that are still young.

Common mistake: Using a plain queue in the order of arrival. A late message sits behind a younger one and stays for too long.

**Refuse the old, and you may forget the old.**
