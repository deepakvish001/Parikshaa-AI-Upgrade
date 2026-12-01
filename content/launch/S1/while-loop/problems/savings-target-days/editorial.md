## Problem

**You have `s` rupees now and save `d` rupees at the end of every day. Print the number of days until your money is at least `t`. If `s` is already at least `t`, print 0.**

```text
Input:  500 200 1500
Output: 5
```

This is a loop that stops on a goal, like a race to a finish line. Each round adds the daily saving and counts one day. The two traps are small but real: the meaning of "at least" (is reaching `t` exactly enough?), and the starting value of the day count.

## Understand The Problem

**Input.** One line with 3 whole numbers `s d t`: the money now, the saving per day, and the target.

- Can `s` already be enough? **Yes.** If `s >= t`, no day is needed. Print `0`.
- Is reaching `t` exactly enough? **Yes.** The goal is "at least `t`", so `money == t` is a success.
- Can `d` be 0? **No.** `d` is at least 1, so the money grows every day and the loop always ends.
- How big can the numbers get? `t` can be 10^15, so `money` can pass 2^31 − 1. Use `long long` in C and C++ and `long` in Java.
- How many days at most? The statement promises `t − s ≤ 10^6 × d`, so the answer is at most 1000000. A loop of 1000000 rounds is fast.

**Output.** One whole number: the number of days.

**Process.** Start with `money = s` and `days = 0`. While the money is below `t`, add `d` and count a day.

> **Note:** The loop condition is the opposite of the goal. The goal is `money >= t`. So the loop runs while `money < t`.

## Coming Up With The Solution

Let us follow Rupali's savings app day by day. Write the balance at the end of each day and stop at the first balance that reaches the target.

**Example 1:** `500 200 1500` → `5`

Why this example? It is the first sample. The balance goes 700, 900, 1100, 1300, 1500. On day 5 it is exactly 1500. That is "at least 1500", so we stop at 5, not 6.

**Example 2:** `2000 300 1800` → `0`

Why this example? It is the second sample. 2000 is already at least 1800, so the goal is met before any day passes. The loop body must run zero times.

**Example 3:** `0 7 22` → `4`

Why this example? The balance goes 7, 14, 21, 28. After 3 days, 21 is still 1 short, so a 4th day is needed. The target falls inside a day, not on it.

**Example 4:** `300 300 300` → `0`

Why this example? `s` equals `t` exactly. With the right condition, `money < t` is false at once, so the answer is 0. With `money <= t`, the program saves 1 more day and prints `1`.

**Observations.**

- The answer is the number of times the loop body runs. So `days` starts at 0, the number of rounds done before the loop.
- `money` changes inside the loop and moves towards the goal, because `d ≥ 1`. That is why the loop cannot run forever.
- The balance on day `k` is `s + k × d`. The loop just builds this one addition at a time.

### Brute force

Try each day number `k` = 0, 1, 2, … and work out the money on that day from scratch, with a multiplication. The first `k` that reaches the target is the answer:

```text
k ← 0
WHILE NOT (s + k × d ≥ t):
    k ← k + 1
PRINT k
```

This is correct, and it is a good checker, because it does not keep a running total that could be started wrongly. But it multiplies again every round, and the "NOT" in the condition is easy to get wrong.

### Optimal

```text
READ s, d, t
money ← s
days ← 0
WHILE money < t:
    money ← money + d
    days ← days + 1
PRINT days
```

This is the counter and accumulator together. `money` is the accumulator, it starts at `s` and adds `d`. `days` is the counter, it starts at 0 and adds 1. Both change in the same round.

**A wrong turn: `money <= t`.** It is easy to read the goal as "go past the target". With `<=`, the loop keeps going when `money == t`. For the first sample the balance reaches 1500, the loop runs once more to 1700, and the program prints `6`. For `300 300 300` it prints `1`, although no saving is needed.

**Another wrong turn: starting at day 1.** If you think "the first day is day 1" and write `days = 1`, every answer is 1 too high. The sample prints `6`, and `2000 300 1800` prints `1`. The counter must start at the number of rounds done so far, which is 0.

> **Note:** A quick test for any counting loop: give it an input where the goal is already met. The answer must be 0. Both wrong turns fail this test.

## Writing The Solution

Check these before you submit:

- Does `money` start at `s`, and `days` at 0?
- Is the condition `money < t`, not `money <= t`?
- Does the body add `d` to `money` and 1 to `days`?
- Are `money` and `t` `long long` (C, C++) or `long` (Java)?
- For `s >= t`, do you print `0`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `500 200 1500`.

[[visual:savings-dry-run]]

| Round | money before | money after | days | what happens |
|---|---|---|---|---|
| 1 | 500 | 700 | 1 | 500 < 1500, save |
| 2 | 700 | 900 | 2 | 700 < 1500, save |
| 3 | 900 | 1100 | 3 | 900 < 1500, save |
| 4 | 1100 | 1300 | 4 | 1100 < 1500, save |
| 5 | 1300 | 1500 | 5 | 1300 < 1500, save |
| stop | 1500 | 1500 | 5 | 1500 < 1500 is false; print `5` |

The last check compares 1500 with 1500. With `<` it says "stop", which is right.

**What is the time complexity?** O(answer): one round per day, at most 1000000 rounds here. The space is O(1). The brute force is also O(answer), with one extra multiplication per round.

**Interesting observations.**

- You already know a faster way from the casting chapter: the answer is the ceiling of `(t − s) / d` when `t > s`. The loop and the formula must agree on every test, which makes a great self-check.
- The promise `t − s ≤ 10^6 × d` exists only to keep the loop short. Without it, `t` = 10^15 and `d` = 1 would need 10^15 rounds, far too slow.
- If `money` were an `int`, it could never pass 2147483647. For a target above that, `money < t` would stay true forever, and the program would never stop.

**Common mistakes.**

- Writing `<=`, so an exact hit is not counted as reaching the goal.
- Starting `days` at 1, so every answer is 1 too high.
- Keeping `money` in `int`, so big targets make the loop run forever.
- Adding `d` before the loop "for day 1", which skips the check for `s >= t`.

> **Note:** If a test with a big target seems to hang, suspect an overflow first. A wrapped `int` can turn a short loop into an endless one.

**Related problems.** `halve-to-one` also counts rounds until a goal, but it shrinks a number instead of growing a sum. `digits-last-to-first` uses a loop whose rounds are set by the number of digits.

**Interview follow-up.** What if Rupali also spends `c` rupees every 7th day? Then a formula gets messy, but the loop only needs one more line inside: on days that are multiples of 7, subtract `c`. This is where a simulation loop is easier than maths. Be careful: if `c ≥ 7 × d`, the money may never grow, and the loop would never end.

**Loop while the goal is not met (`money < t`), start the day counter at 0, and keep the money in 64 bits.**
