## Problem

**Yangchen has `n` days of results from her momo stall (1 ≤ n ≤ 10^5). A loss is a negative number. Print the day number of the first loss, counting days from 1, or `-1` if there is no loss.**

```text
Input:  6
        120 85 0 -40 75 -10
Output: 4
```

This is a search: walk along the days and stop at the first one that matches. It is the simplest job for `break`, and it shows clearly what `break` saves and what it changes.

## Understand The Problem

**Input.** Line 1 has `n`. Line 2 has `n` whole numbers: the results of day 1 to day `n`. The starter has read `n`. You read the values one by one inside your loop.

- Can a value be 0? **Yes.** 0 means no profit and no loss. It is **not** negative, so it is not a loss.
- Can every value be negative? **Yes.** Then day 1 is the answer.
- Can it be that no value is negative? **Yes.** Then print `-1`.
- Can there be many losses? **Yes.** Only the first one counts.

**Output.** One number. Days are counted from 1, so the answer is between 1 and `n`, or it is `-1`.

> **Note:** "Position" here means a day number that starts at 1. If your loop counter starts at 0, you must add 1 before you print it. Mixing up the two is the most common bug in this problem.

## Coming Up With The Solution

Keep an answer box `pos` and set it to `-1` before the loop. That is the answer we give if we never find a loss. Then go through the days. At the first negative value, put the day number in `pos` and leave the loop with `break`. After the loop, print `pos`. This is the flag pattern from the lesson: `pos` works as a flag that also remembers *where* we found the loss.

**Example 1:** `120 85 0 -40 75 -10` → `4`

Why this example? It is the first sample. Day 3 has 0, which is not a loss, so the loop goes on. Day 4 has −40, the first loss: `pos = 4` and `break`. Day 6 is also a loss, but the loop never reaches it. Without `break` the code would print 6.

**Example 2:** `30 0 15 60` → `-1`

Why this example? It is the second sample. No value is below 0, so `break` never runs. The loop ends in the normal way after day 4, and `pos` still holds its starting value `-1`. The "not found" answer comes for free from the value we set before the loop.

**Example 3:** `-5` with `n = 1` → `1`

Why this example? It is the smallest input. The very first value is a loss. The answer is 1, not 0, because days start at 1. The loop runs 1 round and stops.

**Example 4:** `0 -1 0 -1` → `2`

Why this example? Zeros and losses are mixed. A test like `x <= 0` would wrongly stop at day 1. The right test is `x < 0`.

| Values | First loss | `break` runs? | Rounds | Output |
|---|---|---|---|---|
| 120 85 0 -40 75 -10 | day 4 | yes | 4 | 4 |
| 30 0 15 60 | none | no | 4 | -1 |
| -5 | day 1 | yes | 1 | 1 |
| 0 -1 0 -1 | day 2 | yes | 2 | 2 |

**Observations.**

- Once we know the first loss, no later day can change the answer. That is exactly when `break` is safe.
- If the loop ends without `break`, nothing was found. The starting value `-1` covers that case.
- When there is a loss, the number of rounds is the answer itself. When there is none, it is `n`.

### Brute force

Read every day, with no `break`. Keep a flag `found`. At a negative value, save the day only if `found` is still false, and then set `found` to true.

```text
READ n
pos ← -1
found ← false
FOR day FROM 1 TO n:
    READ x
    IF x < 0 AND NOT found THEN
        pos ← day
        found ← true
PRINT pos
```

It is correct: only the first loss can pass the test, because after it `found` is true. But it always reads all `n` days, even when the answer is day 1.

### Optimal

```text
READ n
pos ← -1
FOR day FROM 1 TO n:
    READ x
    IF x < 0 THEN
        pos ← day
        BREAK
PRINT pos
```

Here `break` takes the place of the flag `found`. After the first loss we are out of the loop, so a later loss has no chance to change `pos`.

**A wrong turn: no `break`.** If you write `pos = day` and forget `break`, every loss overwrites `pos`. The code then prints the **last** loss. For the first sample it prints 6 instead of 4.

**Another wrong turn: printing inside the loop.** Some people print `day` when they find the loss, and then print `-1` after the loop "for the not-found case". But the line after the loop always runs. When there is a loss, the output has 2 lines: `4` and `-1`. Decide after the loop, using `pos`.

> **Note:** Because of `break`, the rest of line 2 is never read. Here that is fine: the program prints `pos` and ends right after the loop. In a contest input with many test cases, the unread numbers would still be waiting, and the next test case would read them by mistake. So stop reading early only when the program ends right after.

## Writing The Solution

Check these before you submit:

- Does `pos` start at `-1`, before the loop?
- Is the test `x < 0`, not `x <= 0`?
- Does the day number start at 1? If your counter starts at 0, do you print the counter plus 1?
- Is there a `break` right after `pos = day`?
- Do you print `pos` once, after the loop, and nothing inside it?
- Does the first sample print 4, and the second print -1?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample.

[[visual:first-loss-dry-run]]

| day | x | x < 0? | pos |
|---|---|---|---|
| 1 | 120 | no | -1 |
| 2 | 85 | no | -1 |
| 3 | 0 | no | -1 |
| 4 | -40 | yes, `break` | 4 |

Days 5 and 6 are never read. We print 4.

**What is the time complexity?** O(n) in the worst case, when there is no loss or the only loss is on the last day. When the first loss comes early, the loop stops early: a loss on day 1 costs 1 round. The brute force always does `n` rounds.

**What is the space complexity?** O(1): just `n`, `day`, `x` and `pos`. We never store the list.

**Interesting observations.**

- `-1` works as "not found" because a real day number is never negative. Pick a "not found" value that can never be a real answer.
- The same loop finds the first value of any kind: the first even value, the first one above 100, the first one equal to a target. Only the test changes.

**Common mistakes.**

- Forgetting `break`, so the last loss is printed.
- Printing a 0-based position, so day 4 comes out as 3.
- Testing `x <= 0`, so a day with 0 counts as a loss.
- Printing `-1` after the loop every time.
- Setting `pos = -1` inside the loop, so it is reset in each round.

> **Note:** Test an input with 2 losses every time you write a "first" search. If your code prints the second one, `break` is missing or in the wrong place.

**Related problems.** `prime-check-flag` uses the same idea: a value set before the loop, a change and `break` at the first divisor, and a decision after the loop. `skip-multiples-of-three` is the other half of this chapter: there `continue` skips one round instead of ending the loop.

**Interview follow-up.** How would you find the **last** loss? Remove the `break` and let every loss overwrite `pos`: the bug of this problem is the answer there. If you need both the first and the last loss, keep a second variable that you set only once.

**Set `pos = -1` before the loop; at the first negative value, save the 1-based day and `break`; print `pos` after the loop.**
