## Problem

**A whole number `n` from 1 to 1000000. While `n` is not 1, halve it if it is even, or make it `3 * n + 1` if it is odd. Print how many moves it takes to reach 1.**

```text
Input:  6
Output: 8
```

This is the first problem of the chapter where you cannot know the number of rounds before you start. Nobody can tell you in advance how long the train for 27 will be (it is 111 moves). That is exactly the job of a `while` loop: keep going until a condition says stop. The second lesson here is size. The numbers on the way grow far above `n`, so the type of `n` decides if the program is right.

## Understand The Problem

**Input.** One whole number `n`. The starter has already read it into a 64-bit variable.

- Can `n` be 1? **Yes.** Then there is nothing to do, and the answer is 0.
- Does the train always reach 1? For every `n` up to 1000000, **yes**. This was checked by computer, so the loop always ends for our inputs.
- How big can the numbers get? Up to 56991483520, for `n = 704511`. That is about 26 times the largest `int`.

**Output.** One number: the count of moves. A move is one change of `n`, so we count arrows, not numbers.

**Process.** Start a counter at 0. While `n` is not 1, apply the rule once and add 1 to the counter. When the loop stops, print the counter.

> **Note:** "How many moves" and "how many numbers" differ by exactly 1. The chain for 6 has 9 numbers but only 8 moves. Decide which one you count before you write the start value of the counter.

## Coming Up With The Solution

Let us play the game on paper, the way Rohini Ma'am's class does on the blackboard.

**Example 1:** `6` → `8`

6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1.

Why this example? It is the first sample. It mixes both rules, and it shows that the count is the number of arrows. Code that counts the numbers prints 9.

**Example 2:** `1` → `0`

Why this example? The condition `n != 1` is false at the very start, so the loop body runs zero times. A counter that starts at 0 gives the right answer with no special case.

**Example 3:** `16` → `4`

16 → 8 → 4 → 2 → 1.

Why this example? A power of 2 only ever halves. It is an easy case to check by hand, and it catches code that forgets to count the halving moves.

**Example 4:** `113383` → `247`

Why this example? It is the smallest start whose chain passes 2147483647: it climbs to 2482111348. With an `int`, `3 * n + 1` wraps around to a negative number there. The chain then follows numbers that are not in the real chain at all.

**Observations.**

- The loop does not count up to a known end. It stops on a condition. Such a loop needs a counter of its own.
- Each round does exactly 1 move, so `steps` goes up by exactly 1 per round, whatever branch ran.
- An odd number always becomes even after `3 * n + 1`, because 3 times odd is odd, and odd plus 1 is even. So the chain never has 2 odd moves in a row.

### Brute force

Write the whole chain down, like on the blackboard. Keep a list of numbers. While the last number is not 1, add the next number to the list. At the end, a chain of k numbers has k - 1 moves:

```text
READ n
chain ← [n]
WHILE last of chain ≠ 1:
    x ← last of chain
    IF x is even: add x / 2 to chain
    ELSE:         add 3 * x + 1 to chain
PRINT length of chain − 1
```

This is easy to trust and to print for checking. But it keeps every number in memory, up to 525 of them, and it uses a list, which we have not learned yet. We use it only as a checker.

### Optimal

We do not need the old numbers. We only need the current `n` and a counter:

```text
READ n
steps ← 0
WHILE n ≠ 1:
    IF n % 2 == 0: n ← n / 2
    ELSE:          n ← 3 * n + 1
    steps ← steps + 1
PRINT steps
```

The 3 parts of the loop are all here. The start is `steps ← 0` (and the given `n`). The condition is `n ≠ 1`. The change is the rule itself, which moves `n` along the chain.

**A wrong turn: `int` for `n`.** The problem says `n` is at most 1000000, which fits easily in an `int`. So it feels safe. But the bound on the input is not a bound on the values inside the loop. On `270271` the chain reaches 24648077896. In Java an `int` silently wraps to a negative number. From there the program follows a different chain. It prints 347 instead of 406. On `113383` the wrapped chain falls into a loop of negative numbers and never reaches 1, so the program runs until the time limit.

**Another wrong turn: counting the start.** Starting `steps` at 1 "because the first number counts" gives 9 for the sample `6`.

> **Note:** Check the size of every value **inside** the loop, not only the input. A loop that multiplies can grow a small input into a huge number.

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++) or a `long` (Java)?
- Does `steps` start at 0, **before** the loop?
- Is the condition `n != 1`, so that `n = 1` gives 0 rounds?
- Does every round add exactly 1 to `steps`, after the `if-else`, for both branches?
- Is the even test `n % 2 == 0`?
- Do you print only the number, once, after the loop?

[[code-tabs]]

In Python, use `n // 2` so that `n` stays a whole number. `n / 2` would give a float like `3.0`.

## Testing / Reflection

Let us dry-run the code on the first sample, `6`.

[[visual:collatz-steps-dry-run]]

| Round | n before | rule | n after | steps |
|---|---|---|---|---|
| 1 | 6 | even | 3 | 1 |
| 2 | 3 | odd | 10 | 2 |
| 3 | 10 | even | 5 | 3 |
| 4 | 5 | odd | 16 | 4 |
| 5–8 | 16 | even | 1 | 8 |

After round 8, `n` is 1, the condition is false, and `8` is printed.

**What is the time complexity?** O(moves): one round per move. For our inputs that is at most 524 rounds, which is instant. No formula gives the number of moves; nobody knows a shortcut.

**What is the space complexity?** O(1): just `n` and `steps`. The brute force needs O(moves) for its list.

**Interesting observations.**

- Nobody has proved that every start reaches 1. It is a famous open question in mathematics. For our bounds it was checked by computer, which is why the statement can promise an answer.
- Close starts can have very different rides: 27 takes 111 moves, but 28 takes only 18.

**Common mistakes.**

- `int` for `n`: wrong counts or an endless loop on big chains.
- `steps` starting at 1, so the start is counted as a move.
- `steps++` inside only one branch, so half of the moves are lost.
- `n / 2` in Python, which makes `n` a float.

> **Note:** When a `while` loop seems to hang, print `n` in each round for a small input. A negative `n` here is a sure sign of overflow.

**Related problems.** `factorial-mod-prime` is another loop whose value grows fast and needs care with its type. `gcd-by-remainder` is a loop that also stops on a condition, but it shrinks its numbers instead of growing them.

**Interview follow-up.** Print the largest number on the way too. Keep a second variable `peak`, start it at `n`, and after each move do `if (n > peak) peak = n;`. For `704511` it prints 56991483520, which again needs 64 bits.

**Count moves with a counter that starts at 0, stop on `n != 1`, and give `n` 64 bits because the chain climbs far above the input.**
