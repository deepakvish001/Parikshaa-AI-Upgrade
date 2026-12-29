## Problem

**Finish the list of steps over any number of crashes, with one booking for each step and an honest "unsure" where nobody can know.**

```text
Input
1
{"kinds": {"book_cab": "key", "cab_price": "read"}, "steps": [{"tool": "cab_price", "args": {"day": 1}}, {"tool": "book_cab", "args": {"day": 1}}], "crashes": [{"call": 2, "when": "after"}]}

Output
{"booked": [{"args": {"day": 1}, "tool": "book_cab"}], "reads": 1, "returned": [{"result": {"price": 1001}}, {"result": {"code": "C-1"}}], "starts": 2}
```

The price 1001 was written down and is kept. The cab step was begun without a result, and its supplier is of kind `key`, so asking again with the same `ref` returns `C-1`.

## Understand The Problem

- "Begun" must be written before the call; after it may be too late.
- From inside, a crash before and a crash after the booking look the same.
- `ref` belongs to the step and not to its args.

> **Note:** Choose `ref` so that it is unique for the whole operator and not only for the chat, for example with the trip's number in front. Many suppliers forget a key after a day.

## Coming Up With The Solution

### Example 1: a camp step hit two times

Call 1 ends before the booking. At the restart the lookup finds nothing, so call 2 books, and the program ends again. Now the lookup finds `C-1`, and it is written down.

**Why this example?** The same step takes both roads of the kind `find`.

### Brute force

Look from outside, where one sees each crash, and count the calls for each step until none is hit. It gives the right books, but a real agent never sees whether the supplier did it.

### Optimal

Read the journal into two collections, begun and results. For each step: a result is kept. Not begun: write that it begins, then call. Begun: `blind` is unsure, `find` is looked up first, `read` and `key` are simply called again. Write each result at once.

## Writing The Solution

Read the input, call `run_steps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(s + e) per start, for e entries in the journal and the extra space is O(s + e).

Common mistake: Making the `ref` from the args. It survives the restart and looks clever, until a family of nine wants two cabs.

**Write what you are about to do, and know beforehand how you will find out whether it was done.**
