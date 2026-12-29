## Problem

**Take back what can be taken back without pulling the ground from under what cannot.**

```text
Input
1
[{"name": "van", "undo": "cancel_van", "ref": "K-1", "on": [], "says": ["ok"]}, {"name": "lift", "undo": "cancel_lift", "ref": "K-2", "on": [], "says": ["ok"]}, {"name": "load", "undo": "unload", "ref": "K-3", "on": ["van"], "says": ["ok"]}]

Output
{"calls": ["K-3", "K-2", "K-1"], "result": {"kept": [], "stuck": [], "undone": ["load", "lift", "van"]}}
```

In sample 1 every undo works, so the steps simply go in reverse. In sample 2 the unloading is refused. The van and its helper are kept, while the lift and the bill have nothing to do with it and go.

## Understand The Problem

- `gone` is a success: the goal is that the thing no longer stands.
- `kept` is no failure of the program. It is a decision that was left to a person.
- Kept steps block others just as stuck ones do.

> **Note:** The two lists `stuck` and `kept` are what Meena gets. The first says whom to call, the second what must wait until then.

## Coming Up With The Solution

### Example 1: a desk on a van, and a text to the customer

Round 1: the text's undo is `ok`, the unloading is `busy`, the van is blocked. Wait. Round 2: the unloading is `gone`, because the driver has done it. Now nothing rests on the van, and it is cancelled in the same round.

**Why this example?** It shows why a round goes from the last to the first: what becomes free is still ahead.

### Brute force

Work out on paper the round in which each step gets free, and sort the calls. It needs all the answers in advance.

### Optimal

Keep the standing steps and those given up. In each round walk backwards, skip a step that any standing one rests on, and call the undo once. A `busy` that is not the third asks for one more round.

## Writing The Solution

Read the input, call `take_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s²) per round and the extra space is O(s).

Common mistake: Catching the error of an undo, writing it to the log and going on with the next. It looks careful, and it is how the van was cancelled.

**A failed undo protects everything it stands on.**
