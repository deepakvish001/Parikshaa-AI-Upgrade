## Problem

**How do you chain stations so that cans are pulled only when a result is asked for?**

```text
Input       Output
5 2 3       18 2
3 8 1 9 6   19 4
over 5      16 5
add 10
```

The first request pulls 3, which is rejected, then 8, which becomes 18. The next pulls 1 and 9. The last pulls 6.

## Understand The Problem

- The pulled count after each request shows how far the source was read.
- Stations act in the order given, so `over` before `add` is not the same as after.

> **Note:** a finished `first` station must stop before it asks again.

## Coming Up With The Solution

### Example 1: two filters and a counter

Take cans `2 7 4` with `over 3` and then `every 2`. One request reaches `every`, which asks `over`, which pulls 2 and rejects it, then 7 and passes it. `every` counts one and asks again; `over` pulls 4, `every` counts two and gives 4. Three cans were pulled for one result.

**Why this example?** it shows that a request travels backwards through the line.

### Brute force

Give each station a function that calls the one before it until it has a can. It works, but you keep every counter and every end flag yourself.

### Optimal

Write one generator function per station, each with a `for` loop over the station before it. `build` wraps `source` once per station and returns the last wrapper. A generator function keeps its own `x` and counter. `first` returns right after its last `yield`.

## Writing The Solution

Read the input, call `build`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) * s) and the extra space is O(s).

Common mistake: writing generator expressions inside the loop, which all read the last `x`.

**A pipeline is pulled from its end, not pushed from its start.**
