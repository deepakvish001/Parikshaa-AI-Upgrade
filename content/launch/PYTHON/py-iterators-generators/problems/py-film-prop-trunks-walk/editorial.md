## Problem

**How can one walk go through trunks inside trunks, opening each only when it is reached?**

```text
Input             Output
( 5 ( 2 3 ) 4 )   1 5 1
3                 2 5 2
1 2 5             1 4 2
```

The first request takes 5 from the outer trunk. The second enters the small trunk and takes 2 and 3. The third returns to the outer trunk and finds only 4.

## Understand The Problem

- The same walk is used for all requests, so it must pause and go on from the same place.
- The opened count shows whether a trunk was read too early or twice.

> **Note:** the depth is not fixed, so no number of nested loops is enough.

## Coming Up With The Solution

### Example 1: a trunk that stays shut

Take `( 4 1 ( 7 ) )` and ask for 2 prices. The walk opens the outer trunk, gives 4, gives 1 and pauses. The small trunk was not reached, so only one trunk is open. A third price opens it and gives 7.

**Why this example?** it separates a lazy walk from one that collects everything first.

### Brute force

Keep a stack of pairs, a trunk and a position in it, and move by hand. It is correct, but you manage what the recursion already remembers.

### Optimal

Loop over `trunk.contents`. For a price, `yield` it. For a trunk, `yield from props(thing)`: every price of the inner walk goes straight to the caller, and when the inner walk ends, the outer loop goes on. Each level is a paused generator, so memory is only the depth.

## Writing The Solution

Read the input, call `props`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total words * depth) and the extra space is O(depth).

Common mistake: calling `props(thing)` without `yield from` creates a generator and throws it away.

**`yield from` lets a generator borrow another one until it is empty.**
