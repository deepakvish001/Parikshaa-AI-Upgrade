## Problem

**Find how far down the queue of boats you must go to send every crate.**

```text
Input   Output
2 3     2
4 3
5 3 4
```

The 4 kg crate fits on boat 1, which holds 5. The 3 kg crate does not fit with it, so boat 2 takes it.

## Understand The Problem

- `cap[b]` is the limit of boat `b`, and the boats leave in this order.
- A boat may leave empty, and empty boats still count in the number.
- The answer is the number of the last boat that carries a crate.

> **Note:** There are at most 17 crates, so there are at most 131072 sets of loaded crates.

## Coming Up With The Solution

### Example 1: a small first boat

Take crates of 5 and 2 kg and boats of 3, 6 and 5 kg. Boat 1 can take only the 2 kg crate. Boat 2 can then take the 5 kg crate. The answer is 2. Sending both on boat 2 is not possible, since 7 is more than 6.

**Why this example?** The first boat is useful only for the light crate, so the order of loading matters.

### Brute force

Try every boat for every crate. With 100 boats and 17 crates this is beyond any computer.

### Optimal

Think of the crates in the order they are loaded. For a set of loaded crates, one situation is better than another if its current boat is earlier, or the boat is the same and its load smaller. So `dp[mask]` keeps only the smallest pair `(boat, load)`. To add a crate, put it on this boat if it fits. If not, jump to the next later boat that can carry it, found from a table built beforehand.

## Writing The Solution

Read the input, call `lastBoat`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fishing-boats-in-queue-crates-run]]

The time complexity is O(2^n · n + n · k) and the extra space is O(2^n + n · k).

Common mistake: filling boats with the heaviest crates first. A lighter pair can use a boat completely.

**When two answers compete, a pair compared in the right order can be the whole state.**
