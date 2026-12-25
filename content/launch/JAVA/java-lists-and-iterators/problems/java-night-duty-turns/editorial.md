## Problem

**How do you turn, flip and swap a duty list in place?**

```text
Input            Output
3 4              ravi
amit ravi neha   ravi neha amit
F 4
T
V
X 1 3
```

Four forward nights are the same as one for three students, so `ravi` is first. Reversing and swapping the two ends then gives the last line.

## Understand The Problem

- `F` moves the front to the back, `K` does the opposite.
- Positions in `X` start at 1.
- A count may not fit in an `int`.

> **Note:** all three tools change the list you pass; they return nothing.

## Coming Up With The Solution

### Example 1: one night forward

The list is `a b c d`. One forward night gives `b c d a`. `Collections.rotate(duty, 1)` would give `d a b c`, the opposite, so forward needs distance `-1`. Six forward nights are `6 % 4 = 2` nights: `c d a b`.

**Why this example?** it fixes the direction of `rotate` and shows why only the remainder matters.

### Brute force

Move one student at a time for every night. It is correct but with counts up to 10^18 it would never finish. Cutting the list at the remainder and joining the parts is the plain fast way.

### Optimal

`rotate(list, d)` moves every element `d` places towards the end, and a negative `d` moves towards the front. So `F` uses `-(int)(a % n)` and `K` uses `(int)(a % n)`; take the remainder while `a` is still a `long`. `reverse(list)` turns the order around, and `swap(list, i, j)` exchanges two indexes, so subtract 1 from the positions.

## Writing The Solution

Read the input, call `apply`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(1).

Common mistake: writing `(int) a % n`, which casts first and loses the high bits.

**Reduce first, cast after, and remember that positive rotate goes towards the end.**
