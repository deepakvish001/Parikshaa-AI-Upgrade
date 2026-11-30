## Problem

**You get one whole number `n` (1 ≤ n ≤ 1000000). Print 1 − 2 + 3 − 4 + … ± n: the odd numbers are added and the even numbers are taken away. Use a `for` loop and a sign that flips every round.**

```text
Input:  5
Output: 3
```

This is a running total with a twist. In a normal sum every number is added. Here the numbers take turns: plus, minus, plus, minus. A small variable `sign` remembers whose turn it is. It is 1 or −1, and it flips after every round.

## Understand The Problem

**Input.** One whole number `n`, the number of moves. The starter has already read it.

- Can `n` be 1? **Yes.** Then Anbu makes only the first move, 1 step forward, and the answer is 1.
- Can the answer be negative? **Yes.** For `n = 2` it is 1 − 2 = −1, so Anbu ends 1 step behind the start.
- How big can the answer get? For `n = 1000000` it is −500000. The answer always stays between −500000 and 500000.

**Output.** One whole number: Anbu's place after `n` moves. Positive means ahead of the start, negative means behind it. Print the minus sign when the answer is negative.

**Process.** Start `total` at 0 and `sign` at 1. For `i` from 1 to `n`: add `sign × i` to `total`, then flip `sign`.

> **Note:** The answer fits in an `int` here, but `total` is a sum of up to 1000000 numbers. We keep it in a 64-bit `long long` (`long` in Java). It costs nothing, and the same habit saves you when a sum really is large.

## Coming Up With The Solution

Let us walk a few lines of moves by hand.

**Example 1:** `5` → `3`

Why this example? It is the first sample. The moves are 1 − 2 + 3 − 4 + 5. Step by step the total is 1, −1, 2, −2, 3. The last move is odd, so it is a plus, and the answer is 3.

**Example 2:** `6` → `-3`

Why this example? It is the second sample. One more move, 6 steps back, takes 3 down to −3. The answer is negative, so the program must print the minus sign. It also shows that the last sign depends on whether `n` is odd or even.

**Example 3:** `4` → `-2`

Why this example? It catches the "flip every 2 moves" mistake. If the sign flips only after every 2nd move, the sum becomes 1 + 2 − 3 − 4 = −4. The right sum is 1 − 2 + 3 − 4 = −2.

**Example 4:** `1` → `1`

Why this example? It is the smallest input. The loop runs once. If `sign` starts at −1 by mistake, the program prints −1. In fact a wrong start flips every answer: for `5` it would print −3.

Here is the trace of Example 1.

| i | sign used | total after | sign next |
|---|---|---|---|
| 1 | 1 | 1 | -1 |
| 2 | -1 | -1 | 1 |
| 3 | 1 | 2 | -1 |
| 4 | -1 | -2 | 1 |
| 5 | 1 | 3 | -1 |

**Observations.**

- Look at the moves in pairs: (1 − 2), (3 − 4), (5 − 6). Each pair is −1. So for an even `n` the answer is −`n` / 2. For `n = 6` that is −3.
- For an odd `n`, take the even answer for `n − 1` and add `n`. For `n = 5`: −2 + 5 = 3. This gives (`n` + 1) / 2.
- These formulas are a great check for your loop. They are not the loop itself, and this problem asks for the loop.

### Brute force

The most literal way does not use a `sign` variable at all. In every round it asks: is this move odd or even? An odd move is added, an even move is taken away.

```text
READ n
position ← 0
FOR move FROM 1 TO n:
    IF move mod 2 = 1 THEN position ← position + move
    ELSE position ← position − move
PRINT position
```

It is just as fast, but it does a remainder and a decision in every round. It is a good, separate check of the sign idea.

### Optimal

```text
READ n
total ← 0
sign ← 1
FOR i FROM 1 TO n:
    total ← total + sign × i
    sign ← −sign
PRINT total
```

The flip `sign ← −sign` turns 1 into −1 and −1 back into 1. It runs once in every round, after the add. So round 1 uses +1, round 2 uses −1, round 3 uses +1, and so on.

**A wrong turn: `sign` starts at −1.** Then move 1 is a minus, and every term has the wrong sign. The program prints the exact opposite of the answer: −3 for `5`, 3 for `6`. The first move is forward, so `sign` must start at 1.

**Another wrong turn: flipping every 2 moves.** Some people write the flip inside `if (i % 2 == 0)`. Then the sign is the same for 2 moves in a row: 1 + 2 − 3 − 4 + 5 + 6. For `4` that prints −4 instead of −2. The flip must happen in every round, with no condition.

**A third wrong turn: flipping before adding.** If you write `sign = -sign` as the first line of the loop body, round 1 already uses −1. It is the same mistake as starting at −1, just hidden. Add first, then flip.

> **Note:** The order of the 2 lines inside the loop matters. "Use the sign, then flip it" gives +1, −1, +1. "Flip it, then use it" gives −1, +1, −1.

## Writing The Solution

Check these before you submit:

- Does `total` start at 0, and `sign` at 1?
- Does the loop run for `i` = 1, 2, …, `n`, exactly `n` rounds?
- Is `sign × i` added before the flip?
- Is the flip done in every round, with no `if`?
- Is `total` a `long long` (Java `long`), printed with `%lld` in C?
- Does `5` print 3, and `6` print −3?

[[code-tabs]]

## Testing / Reflection

Let us dry-run the code on the first sample, `5`.

[[visual:alternating-sum-dry-run]]

| Step | i | sign | total |
|---|---|---|---|
| start | – | 1 | 0 |
| round 1 | 1 | 1 | 1 |
| round 2 | 2 | -1 | -1 |
| round 5 | 5 | 1 | 3 |

After 5 rounds `total` is 3, and 3 is printed.

**What is the time complexity?** O(n): one add and one flip per round. For `n = 1000000` that is a million tiny steps, well under a second even in Python.

**What is the space complexity?** O(1): `total`, `sign` and `i`.

**Interesting observations.**

- A flipping sign is a tiny memory of the past. It knows whether the last round was a plus or a minus, without any `if`.
- You can check any answer with the pair rule: even `n` gives −`n` / 2, odd `n` gives (`n` + 1) / 2. For `n = 1000000` the answer is −500000.

**Common mistakes.**

- Starting `sign` at −1.
- Flipping inside an `if`, so the sign changes only every 2 rounds.
- Flipping before adding.
- Starting the loop at `i = 0`. It adds 0 first, which looks harmless, but then every later sign is wrong, because the flip has already run once.
- Forgetting the minus sign in the output for an even `n`.

> **Note:** Test both an odd and an even `n`, like `5` and `6`. Their answers have different signs, so together they catch most mistakes with the sign.

**Related problems.** `power-mod-loop` also builds an answer round by round, there with a product, here with a sum. `running-total-print` keeps a total too, but prints it after every round instead of only at the end.

**Interview follow-up.** Can you answer for `n` up to 10^18 without a loop? Yes, with the pair rule: if `n` is even, print −`n` / 2, else print (`n` + 1) / 2. One `if` replaces a billion billion rounds. The answer then needs a `long long`, since it can reach 5 × 10^17.

**Keep a total and a sign, add `sign × i` first and then flip the sign in every round, so the moves go plus, minus, plus, minus.**
