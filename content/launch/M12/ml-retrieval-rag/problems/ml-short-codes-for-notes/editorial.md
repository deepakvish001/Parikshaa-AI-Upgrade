## Problem

**Use short codes to open as few notes as possible and still find the true nearest ones.**

```text
Input         Output
1             2 3 2
4 2 1 2 1 1
0
10
0
10
1 2
9 9
0 10
4 1
3 0
```

Notes 0 and 3 share the stand-in `0 0` with reach 3. Their gaps are about 2.24 and 4.12, so their floors are 0.76 and 1.12. Both are opened, and note 3 wins with squared distance 2.

## Understand The Problem

- The code picks the nearest word in each part on its own.
- `reach` uses the question itself, not a code of it.
- A floor is a promise: the note is never nearer than that.

> **Note:** The answer is exact, although most notes stay closed. Only the count shows how good the codes are.

## Coming Up With The Solution

### Example 1: reach smaller than gap

A question is 1 away from a stand-in, and the note is 6 away from the same stand-in. The note can be at 5 at the nearest and 7 at the farthest. So its floor is 5, not 0. If another note is open at 4, this one stays closed.

**Why this example?** Here the plain difference 1 − 6 is negative, and cutting it off at 0 wastes an opening.

### Brute force

Build all stand-ins, and after each opening sort all open distances again. For 5,000 notes this is hopeless.

### Optimal

Squared distances add up over the parts. So one table of `m` rows and `c` columns gives every reach with `m` look-ups. The floor is the difference of reach and gap without its sign, by the triangle inequality. Sort by floor and keep the `k` best true distances in a heap. When a floor passes the worst of them, all later floors do too.

## Writing The Solution

Read the input, call `open_few`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · c · d + q · (c · d + n · m + n log n)) and the extra space is O(n · c).

Common mistake: Treating the reach as the floor. A note may lie on the question's side of its stand-in, nearer than the code says.

**A code with a known error is not only an estimate, it is a guarantee.**
