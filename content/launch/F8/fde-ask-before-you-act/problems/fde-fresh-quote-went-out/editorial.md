## Problem

**Run the reads of a turn at once and let every write wait for a yes.**

```text
Input
1
{"kinds": {"get_stock": "read", "place_order": "write", "pay_advance": "write"}, "calls": [{"id": "c1", "tool": "get_stock", "args": {"item": "sugar"}, "gives": "12 bags"}, {"id": "c2", "tool": "pay_advance", "args": {"mill": "Kisan Sugar", "rupees": 20000}, "gives": "paid"}, {"id": "c3", "tool": "place_order", "args": {"item": "sugar", "bags": 80}, "gives": "order 5512"}], "owner": {"c2": "no", "c3": "yes"}}

Output
{"answers": [{"result": "12 bags", "status": "done"}, {"status": "refused"}, {"result": "order 5512", "status": "done"}], "asked": ["c2", "c3"], "ran": ["c1", "c3"]}
```

The stock is read at once. The advance gets a no, and that does not hold the order after it, which gets a yes.

## Understand The Problem

- `kinds` decides, never the name of the tool.
- A tool that is not in `kinds` is a write.
- `None` is not a no: the call may still be made later.

> **Note:** In a real agent the waiting calls are saved, and the turn goes on when the owner has answered.

## Coming Up With The Solution

### Example 1: a helper who may look into the store but not into the cash box

Calls: read, unknown tool, read, write. The owner has said nothing. The first read runs. The unknown tool is shown to him and waits. The second read runs. The write waits without a question. He was asked once.

**Why this example?** It shows all three rules in four calls, and that one open question is enough.

### Brute force

Find the first write without an answer, then give each call its status by its place. That needs all answers in advance, which a real desk does not have.

### Optimal

Walk over the calls once. If the kind is `"read"`, run it. Otherwise ask, unless a write is already open. `None` sets the flag, anything but `"yes"` is refused, and a yes runs the call.

## Writing The Solution

Read the input, call `run_turn`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: Asking `== "write"` instead of `!= "read"`. The two look equal until somebody adds a tool and forgets the table.

**Name what is free, and treat all the rest as dangerous.**
