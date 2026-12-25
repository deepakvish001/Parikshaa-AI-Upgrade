## Problem

**How can one generator keep a live score and take the balls one at a time?**

```text
Input   Output
7       1/0 1 2
1 8     2/0 1 2
2 5     4/0 1 1
1 1     2/1 2 3
1 wd    WIN 5/0 2
2 4     WIN 8/1 3
1 W     closed
2 1
1 6
2 0
```

In chase 1 the single moves number 2 to strike, the wide adds a run without a ball, the wicket brings in number 3, and the six reaches the target.

## Understand The Problem

- A returned value travels inside `StopIteration`, as its `value`.
- A finished generator stays finished; only a new call makes a fresh one.

> **Note:** the runs check comes first, so a target reached on the last ball is a win.

## Coming Up With The Solution

### Example 1: the end of an over

Start `innings(2, 20)` and call `next`: it shows `0/0 0 1`. Send `0` five times. Now send `1`: the runs swap the ends, then the sixth ball swaps them back, so number 1 is on strike again and the state is `1/0 6 1`.

**Why this example?** two swaps on one ball is where hand-written scoreboards usually go wrong.

### Brute force

Store all deliveries and count runs, wickets and ends again after each one. It is easy to trust, but ball number thirty thousand repeats all the work before it, hundreds of millions of steps in all.

### Optimal

A generator already remembers its local variables between pauses. Write `while True`, and in it `ball = yield state`. Update the score from `ball`, swap ends where the rules say, then check the end and `return` the result. `return` inside a generator raises `StopIteration` carrying that text.

## Writing The Solution

Read the input, call `innings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: yielding the result and then going on, so a finished chase keeps accepting balls instead of being closed.

**`send` puts a value in, `yield` hands one out, and `return` closes the generator for good.**
