## Problem

**Bring a half done job to an end: complete, or as if it had never begun.**

```text
Input
2
{"plan": [{"step": "hold", "undo": true}, {"step": "pay", "undo": false}, {"step": "slip", "undo": true}], "journal": [["hold", "start"], ["hold", "done"], ["pay", "start"], ["pay", "done"]], "standing": ["hold", "pay"], "stops": []}
{"plan": [{"step": "hold", "undo": true}, {"step": "pay", "undo": false}, {"step": "slip", "undo": true}], "journal": [], "standing": [], "stops": []}

Output
{"asked": [], "calls": [["do", "slip"]], "result": "forward", "standing": ["hold", "pay", "slip"]}
{"asked": [], "calls": [], "result": "back", "standing": []}
```

In case 1 the payment stands and has no undo, so the slip is printed and nothing goes back. In sample 2 two cases have the very same journal, and only the question tells them apart.

## Understand The Problem

- Write before the call, and the journal knows that something may have happened. Write after it, and it knows that it did.
- A settled step needs no question.
- A finished job may consist only of steps that can be undone. Do not undo it.

> **Note:** `recover` is also the code for a stop inside `recover`. That is why it writes its own steps in the same way.

## Coming Up With The Solution

### Example 1: hold, van and pay, stopped in the undo of the van

The journal ends with `undo` for the van. The question says that it still stands: write `done`. The payment does not stand, so the way is back: `undo`, call, `undone` for the van, then the same for the hold.

**Why this example?** The direction need not be written anywhere. It follows from what stands.

### Brute force

Look at the desk itself and list the missing calls. It is right on paper, but at work it means asking about everything after every stop.

### Optimal

Take the last line of each step. Ask about the open one and write the answer. From the standing steps choose the direction. Then make the missing calls, each between its two lines.

## Writing The Solution

Read the input, call `recover`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(l + s) per run and the extra space is O(s).

Common mistake: Reading a start without a done as "not done". Most stops come while the program waits for an answer, so the call has often arrived.

**Write what you are going to do, do it, write that it is done, and after a stop ask only about the gap.**
