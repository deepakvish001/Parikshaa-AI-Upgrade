## Problem

**Let one of many equal requests do the booking, though they reach different servers at the same time.**

```text
Input               Output
6                   1 wait
3 30                2 run 1
race 0 c1 1 2       3 wait
begin 10 c1 3       kept
finish 12 c1 1 B7   1 done B7
begin 13 c1 1       1 run 1
begin 13 c2 1
```

Both servers of the race see no value for `c1`. Server 2 swaps first and gets run 1. The swap of server 1 finds another value and fails, so it looks again and waits.

## Understand The Problem

- A look in the store is old as soon as it returns. Only `swap` joins the look and the change.
- "In progress" is a state of its own. Without it the second request would see nothing and book too.
- A server can die while it holds the key, so holding must end by itself.

> **Note:** A run whose lease is over may still be alive, only slow.

## Coming Up With The Solution

### Example 1: a slow server that wakes up

Take `lease` 5. Run 1 starts at 0 and hangs. At 5 server 2 starts run 2. At 6 run 1 wakes up and wants to keep `B1`. The store says that the newest run is 2, so run 1 gets `False` and its answer is thrown away.

**Why this example?** Time alone cannot stop run 1, because it does not know that it slept. Its number tells the store.

### Brute force

Read a common history of all calls. It is easy to judge, but servers that share only a store do not have one.

### Optimal

Keep `[n, since, answer]` for each key. `begin` reads it, decides, and swaps from exactly the value it read. When the swap fails, it reads again and decides anew. `finish` does the same with one try: a failed swap means that a newer run has started.

## Writing The Solution

Make one `Desk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per call and the extra space is O(k) for k keys.

Common mistake: Reading, then trusting what was read. It passes every test with one user, and fails on the day when a father and a daughter press the button together.

**Decide on what you read, but write only if it is still true.**
