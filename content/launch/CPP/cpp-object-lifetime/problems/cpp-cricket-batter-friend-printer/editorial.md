## Problem

**How can outside functions print and compare objects whose numbers are private?**

```text
Input        Output
2 3          ravi 7(4) sr=175
asha 30 20   ravi 7(4) sr=175
ravi 7 4
f 1 2
b 1 6
f 1 2
```

ravi starts at 7 from 4, rate 175, and asha at 30 from 20, rate 150, so ravi is faster. After a six asha has 36 from 21. 36 * 4 = 144 and 7 * 21 = 147, so ravi is still faster.

## Understand The Problem

- The strike rate printed is rounded down, but the comparison is not.
- A batter with no ball has rate `0`.

> **Note:** `faster` returns a reference to one of its two arguments, so no batter is copied.

## Coming Up With The Solution

### Example 1: two rates that round to the same number

Take a with 1 run from 3 balls and b with 333 from 1000. Both print `sr=33`. Cross multiply: `1 * 1000 = 1000` and `333 * 3 = 999`, so a is faster.

**Why this example?** a comparison of the printed values would call this a tie.

### Brute force

Compare fractions with a library type that never rounds. It is simple and right, and the class version does the same work with one multiplication on each side.

### Optimal

Declare both functions as `friend` inside the class, so they may read `runs` and `balls`. `operator<<` takes the stream and the batter and returns the stream. `faster` compares `b.runs * a.balls` with `a.runs * b.balls` in `long long`, using 1 for a zero ball count.

## Writing The Solution

Make one `Batter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: comparing the rounded rates, or returning nothing from `operator<<`.

**A friend gets the key to private data without becoming a member.**
