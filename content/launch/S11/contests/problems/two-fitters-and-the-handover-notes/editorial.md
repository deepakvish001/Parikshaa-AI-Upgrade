## Problem

**Share the pumps between two fitters, with a reading cost on every change, so that the larger total is smallest.**

```text
Input   Output
3 3     8
4 6
5 2
3 7
```

Kabir takes the first two pumps and Meera the third after reading, giving totals 6 and 8.

## Understand The Problem

- `a_i` and `b_i` are times of the same pump for the two fitters.
- The reading time is added to the fitter who takes over, not to both.
- The answer is the larger total, not the sum.

> **Note:** The order of the pumps matters only through who did the previous one.

## Coming Up With The Solution

### Example 1: two pumps with expensive reading

Take pumps (2, 9) and (9, 2) with s = 1. Meera then Kabir gives Meera 2 and Kabir 3, so the job ends at 3. Meera for both gives 11. With s = 20, the split gives Kabir 22, so one fitter doing both, 11, is best.

**Why this example?** It shows that the reading cost can change which sharing wins.

### Brute force

Try both fitters for every pump. With 150 pumps that is 2 to the power 150 ways.

### Optimal

Both totals matter, but we only need one as an index. For a fixed total of Meera and a fixed last fitter, a smaller total of Kabir is never worse, so store only it. Adding a pump to Meera moves the index by `a_i`, plus `s` if Kabir was last. Adding it to Kabir adds `b_i` to the value, plus `s` if Meera was last. At the end take the smallest of the larger of index and value.

## Writing The Solution

Read the input, call `earliestFinish`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-fitters-and-the-handover-n-run]]

The time complexity is O(n · T), T is the largest total of one fitter and the extra space is O(T).

Common mistake: Merging the two last-fitter states into one, which loses a choice that saves a reading later.

**When two sums decide the answer, make one the index and the other the value.**
