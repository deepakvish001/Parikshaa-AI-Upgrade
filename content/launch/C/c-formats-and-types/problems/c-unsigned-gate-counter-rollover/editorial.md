## Problem

**What does a 32-bit counter show after many groups, how often did it turn over, and how many people really passed?**

```text
Input          Output
2 4294967290   2 1 8
3 5
```

The counter starts at 4294967290. Adding 3 gives 4294967293. Adding 5 goes past the largest value and leaves 2, which is one turn. In all 8 people walked through.

## Understand The Problem

- The counter has only 32 bits, so it forgets every full round.
- The turns and the true total remember what the counter forgets.
- The start value is not part of the people.

> **Note:** one group is never larger than one full round, so one addition turns the counter at most once.

## Coming Up With The Solution

### Example 1: two groups near the end

Let the counter show 4294967294. A group of 1 gives 4294967295, no turn. A group of 3 gives 2: this is smaller than 4294967295, so count one turn. The people are 4, and the counter shows 2.

**Why this example?** it shows both a step that reaches the end and a step that passes it.

### Brute force

Keep the true total in a very large number and divide by 4294967296 at the end. Python can do that easily; in C you need to know which type is wide enough, and the total here can reach about 2 * 10^14.

### Optimal

C fixes what unsigned overflow does: the result is the true sum modulo 2^32. So add each group to a `uint32_t` and compare: if the new value is smaller than the old one, it passed the end. Add the same group to a `uint64_t` for the true total, which has plenty of room.

## Writing The Solution

Read the input, call `count_gate`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: keeping the total in 32 bits, or testing `now + group > UINT32_MAX`, which is never true because the sum has already wrapped.

**Unsigned numbers wrap by rule; detect it by seeing the result become smaller, and keep totals in 64 bits.**
