## Problem

**What does a Python scoreboard show after each innings, and how often does it disagree with rounding halves upwards?**

```text
Input      Output
4          2 0
2 3 25 0   2 0
           10 30
           8 30
           1
```

The totals are 2, 5, 30 and 30. The averages are 2, 2.5, 10 and 7.5. The board shows 2 for 2.5 while the players say 3; 7.5 becomes 8 for both. So one kind of half differs and the other does not.

## Understand The Problem

- An exact half is rounded to the even neighbour by `round`.
- `round(total, -1)` follows the same rule for totals that end in 5.
- The players' rule sends every half upwards, also below zero.

> **Note:** a half differs only when the even neighbour is the lower one.

## Coming Up With The Solution

### Example 1: three halves in a row

Take averages 4.5, 5.5 and -0.5. The board shows 4, 6 and 0. The players say 5, 6 and 0. Only the first one differs, because there the even neighbour lies below.

**Why this example?** it shows that half of all halves agree, which is why the bug looks random to the players.

### Brute force

For every innings add all scores from the start, divide with whole numbers, and move up when the remainder is more than half, or exactly half with an odd quotient. It is correct but does about 1.8 billion additions for the largest input.

### Optimal

Carry the total from one innings to the next. `round(total / k)` is exactly what the board does: when the true average is a half, the float holds it exactly, and when it is not, it is too far from a half to be confused at these sizes. `round(total, -1)` works on the whole number itself. For the players, rounding a half upwards is the floor of the average plus one half, and `(2 * total + k) // (2 * k)` computes that without floats, correct below zero too.

## Writing The Solution

Read the input, call `scoreboard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: assuming `round` sends `.5` upwards, or writing `int(x + 0.5)`, which is wrong for negative numbers.

**Python's `round` sends an exact half to the even neighbour.**
