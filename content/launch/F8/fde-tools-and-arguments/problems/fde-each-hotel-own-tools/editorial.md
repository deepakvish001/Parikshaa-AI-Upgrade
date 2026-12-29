## Problem

**Decide for one tool, one hotel and one person whether it may run at this moment.**

```text
Input
1
{"catalog": [{"name": "bill.show", "needs": ["desk"]}, {"name": "bill.refund", "needs": ["desk", "money"]}, {"name": "spa.book", "needs": []}], "steps": [["change", "hill", ["bill.*"], []], ["offer", "hill", ["desk", "money"]], ["call", "hill", ["desk", "money"], "bill.refund"], ["call", "hill", ["desk"], "spa.book"]]}

Output
[["bill.refund", "bill.show"], "run", "not_available"]
```

`bill.*` opens both bill tools, and the person has both rights for the refund. `spa.book` needs no right, but no entry of the hill hotel fits it.

## Understand The Problem

- The offer and the call must follow one rule. Two copies of a rule drift apart.
- "Not available" for all refusals tells a curious guest nothing about other hotels.
- A tool with an empty `needs` is for everyone, but only in hotels that have it.

> **Note:** Write each refused call to a log with hotel and person. Many of them in one evening mean a wrong setting, or somebody who is trying doors.

## Coming Up With The Solution

### Example 1: the lake hotel, which closes its boat house in the rains

The hotel has `on` with `*` and `off` with `boat.*`. The model still remembers `boat.book` from an earlier turn and calls it. `*` fits, then `boat.*` in `off` fits too, so the answer is "not available". `boathouse.photos` is still open, because its name does not begin with `boat.`.

**Why this example?** It has the strong `off`, the memory of the model and the dot in one small case.

### Brute force

Go back through all changes to find the last one of this hotel, and write out both lists as real names. It is right and slow, and it shows that only the last change counts.

### Optimal

Keep the present lists of each hotel. One helper says whether an entry fits a name. One method asks the three questions in turn, and both `offer` and `call` go through it, so nothing from an old offer is trusted.

## Writing The Solution

Make one `ToolGate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(entries) for a call, O(tools · entries) for an offer and the extra space is O(tools + entries).

Common mistake: Filtering the list for the model and then running whatever it calls. That is a menu, not a lock.

**Show less, and check again at the door.**
