## Problem

**Give every wagon a lane from its last status, and report every status the depot does not know.**

```text
Input
1
{"lanes": {"ARRIVED": "unload", "MOVING": "wait"}, "events": [{"wagon": "BX-1", "status": "MOVING"}, {"wagon": "BX-2", "status": "MOVING"}, {"wagon": "BX-1", "status": "ARRIVED"}]}

Output
{"lanes": {"BX-1": "unload", "BX-2": "wait"}, "new": []}
```

In sample 1 all words are known. `BX-1` has two events, and the later one sends it to `unload`.

## Understand The Problem

- `lanes` in the answer tells where a wagon stands now, so later events overwrite earlier ones.
- `new` tells what happened in the whole night, so nothing is taken back there.
- Spelling differences are cleaned before the word is looked up.

> **Note:** The report of new words should reach the person who can change `lanes`. After one phone call the word is one more line in that dict.

## Coming Up With The Solution

### Example 1: two wagons, and `HELD` as the only known word

`BX-7` says `HELD`: lane `wait`. `BX-8` says `AT PORT`: unknown, so lane `ask`, and the word is noted with `BX-8`. `BX-7` says `at port`: its lane becomes `ask` too, and the word now has two wagons. `first` stays `BX-8`.

**Why this example?** A lane changes and a report grows from the same event.

### Brute force

Look for each wagon's last event from the end of the night, then search the whole night again for each unknown word. Clear, but every wagon costs one more walk.

### Optimal

Walk once. For each event clean the word and write the lane, which overwrites the old one. If the word is unknown, also put the wagon into that word's own dict. A dict keeps no repeats and remembers the order, so the count and the first wagon are both there at the end.

## Writing The Solution

Read the input, call `plan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(e) per night and the extra space is O(e).

Common mistake: Skipping the event because "we cannot use it". The wagon then stands in the lane of its previous status, and workers go to unload a wagon that was sent elsewhere.

**An unknown value is news for a person, not an error and not a default.**
