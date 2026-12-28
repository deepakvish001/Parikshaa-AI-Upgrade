## Problem

**After each ring or silence say how likely it is that the cable is worn.**

```text
Input          Output
1              0.083333 0.266667 0.038835
0.010000 2 3
0.900 0.800
0.100 0.200
0 1 0
1 1 0
```

The ratio worn to fine goes from 1/99 to 9/99, 36/99 and 4/99, which are the chances 1/12, 4/15 and 4/103.

## Understand The Problem

- Each answer uses all readings so far, not only the newest one.
- A silence is news too: it uses `1 - hit` and `1 - false`.
- The start chance counts once, before the first reading.

> **Note:** Even a good alarm is wrong most of the time when the fault is rare. In sample 1 a ring lifts the chance only from 1 to 8 percent.

## Coming Up With The Solution

### Example 1: a weak alarm

Start 0.2, so worn to fine is 1 to 4. The alarm has hit 0.6 and false 0.2. A ring multiplies the ratio by 3: 3 to 4, chance 3/7. A silence multiplies it by 0.4/0.8, a half: 3 to 8, chance 3/11.

**Why this example?** The ring counts times 3 but the silence only divides by 2, so they do not cancel.

### Brute force

For each reading multiply everything from the start, with exact whole numbers. For 20,000 readings that is 200 million products of huge numbers.

### Optimal

The chance is worn / (worn + fine), so only their ratio matters. Each reading multiplies it by one number that depends on the alarm and on ring or silence. In logarithms this is an addition, so running sums give every moment at once. The chance is then 1 / (1 + exp(-sum)), written with `logaddexp` so that `exp` cannot overflow.

## Writing The Solution

Read the input, call `fault_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + s) and the extra space is O(n).

Common mistake: Carrying the chance itself along. After enough rings it is stored as exactly 1, fine gets the share 0, and no later silence can bring it back.

**Add up the evidence, and speak of chances only when asked.**
