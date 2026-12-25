## Problem

**What order must `Bus` have so that the standard tools pick the right bus?**

```text
Input          Output
7              ok
add 41 10 30   ok
add 7 25 5     ok
add 19 10 50   7 19 41
list           7
go             19
first          41
last
```

Bus 7 is 25 minutes late, so it is first. Buses 19 and 41 are both 10 late, and 19 has 50 riders against 30. So the list is 7, 19, 41.

## Understand The Problem

- The second rule is used only when lateness is equal.
- The third rule is used only when both earlier values are equal.
- `max` and `>` work from the same `__lt__`, turned around.

> **Note:** the numbers are different, so no two buses are fully equal.

## Coming Up With The Solution

### Example 1: a full tie

Buses 30 and 10 are both 2 late with 2 riders. Their keys are (-2, -2, 30) and (-2, -2, 10). The first two places are equal, so the third decides: 10 < 30, so bus 10 is smaller and leaves first.

**Why this example?** it shows the last rule working alone.

### Brute force

Keep plain records and search all of them for each `go`, about 3000 times 3000 steps in the worst case. It also writes the rule many times.

### Optimal

Python asks `a < b` for sorting, heaps, `min` and `max`, so one `__lt__` is enough. Turn the rules into a key `(-late, -riders, no)`: the minus makes a larger value come first. Tuples compare place by place and move on only on a tie, which is exactly the three rules.

## Writing The Solution

Make one `Bus`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) per list and the extra space is O(q).

Common mistake: joining the three comparisons with `or`, which lets riders overrule lateness.

**One honest `__lt__` serves every tool that needs an order.**
