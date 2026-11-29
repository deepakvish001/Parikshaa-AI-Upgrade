## Problem

**Two temperatures `m` and `e` are given (−50 to 50 each, may be below zero). Print the size of the change, with no sign, and then the smaller of the 2 readings, on one line.**

```text
Input:  -3 12
Output: 15 -3
```

This looks like plain subtraction. It is not quite. Two things can go wrong: the sign of the change, and the meaning of "smaller" below zero. The lesson's math tools `abs` and `min` handle both, if we use them in the right order.

## Understand The Problem

**Input.** One line with 2 whole numbers, `m` (morning) and `e` (evening). The starter has already read them into `int` variables.

- Can a reading be negative? **Yes.** Dras goes far below zero, so −35 is a normal morning.
- Can the evening be colder than the morning? **Yes.** Then `e - m` is negative.
- Can both readings be equal? **Yes.** Then the change is 0.
- How big can the change get? From −50 to 50 it is 100. That fits in `int` with lots of room.

**Output.** 2 numbers on one line with a space between them. The first is never negative. The second can be negative.

**Process.** "Size of the change" means the distance between the 2 numbers on a number line. The distance from −3 to 12 is 15 steps. The distance from 12 to −3 is also 15 steps. Direction does not matter, only how far.

> **Note:** `abs(x)` is "distance from zero". So `abs(e - m)` is "distance between `e` and `m`". This is the one idea of the problem: subtract first, then let `abs` remove the sign.

## Coming Up With The Solution

Let us try some days by hand.

**Example 1:** `-3 12` → `15 -3`

Why this example? It is the first sample, and it crosses zero. 12 − (−3) = 12 + 3 = 15. The two minus signs make a plus, which many people miss on paper. The smaller reading is −3.

**Example 2:** `8 2` → `6 2`

Why this example? It is the second sample, and the evening is colder. 2 − 8 = −6, but the notebook wants 6. Without `abs` the program prints `-6 2`.

**Example 3:** `-20 -35` → `15 -35`

Why this example? Both readings are below zero. Which is smaller? −35, because it is further left on the number line, and it is the colder day. A beginner who thinks "35 is bigger than 20" will pick the wrong one. `min` does not get confused: it compares the real values.

**Example 4:** `-7 -7` → `0 -7`

Why this example? Both readings are equal. The change is 0, and `min` returns that same value. There is no special case to handle.

**Observations.**

- The order of subtraction does not matter after `abs`: `abs(e - m)` and `abs(m - e)` are equal.
- Taking `abs` of each reading first is a different thing. `abs(12) - abs(-3)` is 9, not 15. That would measure distance from zero, not distance between the readings.
- `min` and `max` work on negative numbers the same as on positive ones. Smaller means further left on the number line.
- The two answers do not depend on each other. You can compute them in any order.

### Brute force

Pretend we do not have `abs` or `min`, but we do have `max`. The bigger reading is `high = max(m, e)`. The smaller one is then `m + e - high`, because the sum of the two is "smaller plus bigger". So:

```text
high   ← max(m, e)
change ← high − (m + e − high)
low    ← (m + e − change) / 2
PRINT change, low
```

The last line works because `m + e` is `low + high`, and `change` is `high − low`. Subtract them and you get `2 × low`. The division is always exact. It is a good checker, built from a different idea, but it is longer and easier to get wrong.

### Optimal

```text
READ m, e
change ← abs(e − m)
low    ← min(m, e)
PRINT change, " ", low
```

In C++, `abs` and `min` come from `<cstdlib>` and `<algorithm>`. In Java they are `Math.abs` and `Math.min`. In Python they are built in. In C, `abs` is in `<stdlib.h>`, and there is no `min` for `int`, so the reference writes the short form `m < e ? m : e`. You will meet that form properly in the chapter on decisions.

**A wrong turn.** Forgetting `abs`: `cout << e - m`. On the first sample it gives 15, which is right, so it looks fine. On `8 2` it gives −6. The notebook has no negative changes. The tests include falling days for this reason.

**Another wrong turn.** Using `max` because the problem says "the 2 readings" and the hand goes to the bigger one. On `-3 12` it prints 12. Read the output rule again: the colder reading is the **smaller** number.

**A sneaky wrong turn.** `abs(e) - abs(m)`. It feels like "remove the signs, then subtract". For `8 2` it gives −6, and for `-3 12` it gives 9. The sign must go **after** the subtraction, not before.

> **Note:** On a number line, −35 is to the left of −20. So `min(-35, -20)` is −35. Below zero, the number that "looks bigger" is the smaller one.

## Writing The Solution

Check these before you submit:

- Do I subtract **first**, then take `abs`?
- Do I use `min`, not `max`, for the colder reading?
- In C++, did I include `<cstdlib>` and `<algorithm>`?
- Is there exactly one space between the 2 numbers, and no `°C`?
- Did I test a falling day like `8 2` and a day across zero like `-3 12`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the sample `-3 12`.

[[visual:dras-notebook-dry-run]]

| Step | m | e | change | low |
|---|---|---|---|---|
| read | -3 | 12 | – | – |
| change | -3 | 12 | 15 | – |
| low | -3 | 12 | 15 | -3 |

Then `15 -3` is printed. Now dry-run `8 2` the same way: `e - m` is −6, `abs` turns it into 6, and `min(8, 2)` is 2.

**What is the time complexity?** O(1). One subtraction, one `abs`, one `min`, one print, for any input. The brute force is also O(1), only with more steps.

**What is the space complexity?** O(1): 4 small `int` boxes.

**Interesting observations.**

- `abs(a - b)` is the most common use of `abs` in programs: the gap between 2 scores, 2 times, 2 positions.
- `min` and `max` together give the range of the day: `max(m, e) - min(m, e)` is the same as `abs(e - m)`. That is exactly the brute force.
- For 2 values, `min(a, b) + max(a, b)` is always `a + b`. That small fact gave the brute force its last line.

**Common mistakes.**

- `e - m` without `abs`, which prints a negative change on a falling day.
- `max` instead of `min`.
- `abs(e) - abs(m)`, which breaks when the readings are on different sides of zero.
- Printing `15°C` or a comma between the numbers.

> **Note:** When a problem says "size", "gap", "difference" or "how far", think `abs` of a subtraction. When it says "colder", "earlier", "cheaper" or "fewer", think `min`.

**Related problems.** `smaller-and-larger` practises `min` and `max` on 2 values. `minutes-rounded-hours` uses the other half of this chapter: integer rounding with `/`.

**Interview follow-up.** What if the readings could be as large as 2·10^9 and as small as −2·10^9? Then `e - m` itself can reach 4·10^9, which does not fit in `int`, even before `abs`. You would read both into `long long` / `long` first and only then subtract.

**Subtract first, then remove the sign with `abs`; for "colder" or "smaller", trust `min`, even below zero.**
