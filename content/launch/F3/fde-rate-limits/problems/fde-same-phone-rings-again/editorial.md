## Problem

**Decide for each ask whether the phone was called too often in the last `span` seconds.**

```text
Input
1
{"most": 2, "span": 600, "events": [{"at": 100, "phone": "9812300001"}, {"at": 160, "phone": "9812300001"}, {"at": 300, "phone": "9812300001"}, {"at": 300, "phone": "9812300002"}]}

Output
[0, 0, 400, 0]
```

Two calls at 100 and 160 fill the phone. The older one leaves at 700, so an ask at 300 waits 400.

## Understand The Problem

- The rule belongs to the phone, not to the office, so all offices share one gate.
- `ask` notes the call itself when it says yes.
- A dropped call can stand in the middle of the list; the others stay.

> **Note:** On several servers this list has to live in one shared place, or each server will allow its own `most` calls.

## Coming Up With The Solution

### Example 1: ten minutes of rain

`most` 3, `span` 600, calls at 0, 200, 500. An ask at 590 waits 10. At 600 the call of second 0 is out, and the phone rings. The next free second is then 800.

**Why this example?** With a count that starts anew every ten minutes, three calls at 590 and three at 600 would all ring.

### Brute force

Keep everything and count again for each ask. Thousands of phones make this list long and each answer slow.

### Optimal

Keep a list of seconds for each phone. At an ask throw away the ones that are `span` or more seconds old. With fewer than `most` left, note `now` and say `0`. Otherwise the first in the list is the oldest, and it leaves at its second plus `span`.

## Writing The Solution

Make one `CallGate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(most) per event and the extra space is O(phones · most).

Common mistake: Noting refused asks as well. The offices ask again every few seconds, the list never empties, and the farmer hears nothing when the dam opens.

**Remember the calls themselves, not only how many there were.**
