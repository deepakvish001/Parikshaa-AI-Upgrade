## Problem

**Start with a whole number `n`. Replace it by `n / 2` (integer division) again and again until it becomes 1. Print how many replacements that took.**

```text
Input:  10
Output: 3
```

Here the loop does not walk a counter from 1 to `n`. It keeps changing one number, and it stops when that number reaches a goal. You cannot tell the number of rounds by looking at the code; the data decides it. Two things need care: the exact stop condition (`n > 1`, not `n > 0`), and the size of `n`, which can be as big as 10^18.

## Understand The Problem

**Input.** One whole number `n`, with 1 ≤ n ≤ 10^18. The starter has already read it into a `long long` (C, C++), a `long` (Java) or a `BigInt` (JavaScript).

- Can `n` be 1? **Yes.** It is already 1, so no step is needed. Print `0`.
- What is `n / 2` for an odd number? Integer division drops the half: 37 / 2 is 18, and 5 / 2 is 2.
- Why so big? Mohini's grandfather likes to test her app with huge numbers. 10^18 does not fit in an `int`, whose largest value is 2147483647.
- Will the loop run long? **No.** Each round at least halves `n`, so even 10^18 needs only 59 rounds.

**Output.** One whole number: the number of halvings.

**Process.** Count the rounds of "halve `n`" while `n` is still bigger than 1.

> **Note:** In Python, `/` gives a decimal number: `5 / 2` is `2.5`. Integer division in Python is `//`. In C, C++ and Java, `/` on whole numbers already drops the half.

## Coming Up With The Solution

Let us play the game by hand. Write the number, halve it, write the new number, and count the arrows.

**Example 1:** `10` → `3`

Why this example? It is the first sample. 10 → 5 → 2 → 1. That is 3 arrows, so 3 steps. Note that the halving of 5 gives 2, not 2.5.

**Example 2:** `37` → `5`

Why this example? It is the second sample, and it is odd at almost every step. 37 → 18 → 9 → 4 → 2 → 1. The dropped halves never come back, so the count is 5.

**Example 3:** `1` → `0`

Why this example? The goal is reached before the game starts. The condition `n > 1` is false at once, so the loop body runs zero times. A loop with `n > 0` would still halve 1 into 0 and print 1.

**Example 4:** `1000000000000000000` → `59`

Why this example? It is the largest input. It needs a 64-bit variable. An `int` cannot hold it, and the program would count the steps of some other number.

**Observations.**

- Powers of 2 are easy to check: 1024 → 512 → … → 1 is exactly 10 steps, because 1024 = 2^10.
- One less, 1023, needs only 9 steps: 1023 → 511 → 255 → … → 1. The dropped halves make it fall faster.
- So the answer is the largest `k` with 2^k ≤ n. You do not need this fact to solve the problem, but it makes a great test.
- The answer is at most 59, so `steps` itself is small and fits in an `int`.

### Brute force

Go up instead of down. Start with `power = 1` and keep doubling it while the next double is still at most `n`. Count the doublings:

```text
power ← 1
k ← 0
WHILE power × 2 ≤ n:
    power ← power × 2
    k ← k + 1
PRINT k
```

For 10, power goes 1, 2, 4, 8, and stops before 16, so k = 3. This is correct, and it is a good checker, because it gets the same answer from the other side. But it is less direct, and `power × 2` can pass 10^18 near the top, so in C or Java you would have to think about overflow there too.

### Optimal

```text
READ n
steps ← 0
WHILE n > 1:
    n ← n / 2        (integer division)
    steps ← steps + 1
PRINT steps
```

This copies the game exactly. The 3 parts of the loop are all here: the start (`steps ← 0`, and `n` as given), the condition (`n > 1`) and the change (`n ← n / 2`), which moves `n` towards the stop.

**A wrong turn: `while (n > 0)`.** It feels natural to loop "while there is something left". But the goal is 1, not 0. With `n > 0`, the loop runs one more round: it halves 1 into 0 and counts it. For the sample 10 it prints `4`, and for 1 it prints `1`.

**Another wrong turn: reading into `int`.** If `n` is an `int`, the input 1000000000000000000 does not fit. In C++, `cin` gives up and puts 2147483647 into `n`, and the program prints `30` instead of `59`.

> **Note:** Before writing the condition, say the goal out loud: "stop when `n` is 1". Then the loop condition is the opposite of the goal: "keep going while `n > 1`".

## Writing The Solution

Check these before you submit:

- Is `n` a `long long` (C, C++), a `long` (Java) or a `BigInt` (JavaScript)?
- Is the condition `n > 1`, not `n > 0` or `n >= 1`?
- Does the body both halve `n` and count the step?
- In Python, do you use `//`, not `/`?
- For `n = 1`, do you print `0`?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `10`.

[[visual:halve-dry-run]]

| Round | n before | n after | steps | what happens |
|---|---|---|---|---|
| 1 | 10 | 5 | 1 | 10 > 1, so halve |
| 2 | 5 | 2 | 2 | 5 > 1, so halve; the half is dropped |
| 3 | 2 | 1 | 3 | 2 > 1, so halve |
| stop | 1 | 1 | 3 | 1 > 1 is false; print `3` |

The condition was checked 4 times, but the body ran only 3 times. The last check is the one that says "stop".

**What is the time complexity?** O(log n): every round at least halves `n`, so for 10^18 the loop runs only 59 times. The space is O(1). The brute force is O(log n) too.

**Interesting observations.**

- Counting rounds of halving is how computers measure "how many bits" a number needs. The answer plus 1 is the number of binary digits of `n`.
- The same "halve until done" shape appears later in binary search, which is why it is so fast.
- A loop that divides by 2 can never be infinite for a positive `n`, because a positive number cannot stay above 1 when halved forever.

**Common mistakes.**

- Using `n > 0`, which counts the extra step from 1 to 0.
- Reading `n` into an `int`, so big inputs give wrong answers.
- Using `/` in Python, which makes decimals, so the count is too high.
- Forgetting `steps++`, so the program prints 0 for every input.
- Forgetting `n = n / 2`, so `n` never changes and the loop never ends.

> **Note:** When a program hangs, look at the change line first. Here, without `n = n / 2`, the condition `n > 1` stays true forever.

**Related problems.** `sum-until-zero` also runs until a stopping value, but the value comes from the input. `savings-target-days` counts days until a total reaches a goal, the same "count the rounds" idea with a sum instead of a halving.

**Interview follow-up.** Can you get the answer without a loop? Yes: it is the position of the highest 1 bit of `n`. C++ has a built-in for it, but the loop is clear and needs only 59 rounds, so in a real program it is a fine choice.

**Write the loop condition as the opposite of the goal, `n > 1`, use integer division, and keep `n` in 64 bits.**
