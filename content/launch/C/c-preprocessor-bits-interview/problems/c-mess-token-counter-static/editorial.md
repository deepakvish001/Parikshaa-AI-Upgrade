## Problem

**How can a function hand out token numbers that continue across days and skip nothing?**

```text
Input   Output
5       101
1 2     -1
1 0     102
1 3     5
2       103
1 1
```

Orders of 2 and 3 plates get 101 and 102, the order of 0 gets `-1`, and after closing the next token is 103.

## Understand The Problem

- A token is given only for one plate or more.
- Closing resets the plates of the day, never the tokens.

> **Note:** two counts live here with different lives: one restarts daily and one never does.

## Coming Up With The Solution

### Example 1: a refused order on a new day

Start the day with one order of 6 plates: token 101, plates 6. Close: print 6 and set the plates to 0. An order of `-2` comes: return `-1`, touch nothing. Then an order of 1 plate: token 102 and plates 1.

**Why this example?** it shows that neither the closing nor the refusal moves the token counter.

### Brute force

Keep a list of all valid orders and take its length at every call. It gives the right numbers but stores everything to learn one count.

### Optimal

Declare `static int last = 100;` inside `serve`. A static local is prepared once, before the first use, and keeps its value when the function returns. Check the order first, then add the plates to the global, then increase `last` and return it. The global is shared with the program, which may reset it.

## Writing The Solution

Read the input, call `serve`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: increasing the counter before checking the order, so a refused student eats a number.

**Use a static local for memory that belongs to one function, and a global for data that others must change.**
