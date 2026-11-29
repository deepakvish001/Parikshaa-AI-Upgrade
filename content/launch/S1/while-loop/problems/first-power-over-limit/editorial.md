## Problem

**2 whole numbers `a` (2 to 10^9) and `L` (1 to 10^18). Print the smallest `k ≥ 1` with `a^k > L`, without ever computing a value that overflows 64 bits.**

```text
Input:  3 100
Output: 5
```

The loop itself is easy: multiply until you pass `L`. The hard part is the last multiply. The first power above `L` can be as big as 10^27, and a 64-bit number stops at about 9.2 × 10^18. When it passes that, it does not stop or warn you. It wraps around to a wrong value, often a negative one, and the loop goes on with nonsense. This problem teaches the standard fix: ask "will the next step be too big?" **before** you take it, with a division instead of a multiplication.

## Understand The Problem

**Input.** `a` and `L` on one line. The starter has already read both into 64-bit variables.

- Can `a` already be above `L`? **Yes**, for example `7 6`. Then the answer is 1.
- Can a power be exactly `L`? **Yes**, for example `10 1000`. Equal is not above, so we need 1 more round: the answer is 4.
- Will the loop always end? **Yes.** `a` is at least 2, so the power at least doubles each round. Even for `a = 2` and `L = 10^18`, the answer is 60.

**Output.** One number, the round `k`.

**Process.** Keep `p = a^k`, starting at `k = 1`. While the next power `p * a` is still not above `L`, move to it. Then one more round passes `L`, unless `p` itself was already above `L`.

> **Note:** For whole numbers `p`, `a` and `L` with `a > 0`, the test `p * a <= L` gives the same answer as `p <= L / a`, where `/` drops the fraction. The second form only divides, so it can never overflow.

## Coming Up With The Solution

Let us follow Trupti's message, round by round.

**Example 1:** `3 100` → `5`

3, 9, 27, 81 are all at most 100. 243 is the first above it, and 243 = 3^5.

Why this example? It is the first sample. The numbers are small, so you can check every round by hand and see the loop condition at work.

**Example 2:** `1000000000 1000000000000000000` → `3`

10^9, then 10^18. The next power would be 10^27.

Why this example? It is the second sample. 10^18 equals `L`, so it is not above it, and we need round 3. But 10^27 cannot be stored. The check `p <= L / a` is `10^18 <= 10^9`, which is false, so we know round 3 is above `L` without computing it.

**Example 3:** `10 1000` → `4`

10, 100, 1000, then 10000.

Why this example? `L` is exactly a power of `a`. Code that stops at `p >= L` prints 3, but 1000 is not **above** 1000.

**Example 4:** `999999995 1000000000000000000` → `3`

Why this example? Here the plain multiply really breaks. The third power is about 10^27. In Java it wraps to a number that happens to be below `L`, so the plain loop thinks round 3 is still fine and prints 4.

**Observations.**

- `p` is always `a^k`. Every line of the loop keeps that true.
- The loop condition looks one step ahead: "is the **next** power still not above `L`?".
- After the loop the next power is above `L`. Only 2 cases remain: `p` is not above `L` (answer `k + 1`), or `p` is already above it (answer `k`, which only happens when `a > L` and `k = 1`).

### Brute force

In Python, integers grow as big as needed, so the plain loop is right:

```text
READ a, L
k ← 1, p ← a
WHILE p ≤ L:
    p ← p * a
    k ← k + 1
PRINT k
```

This is our checker. It is short and clear, and in Python it never overflows. The same code in C++ or Java breaks on the last multiply, as Example 4 shows.

### Optimal

```text
READ a, L
k ← 1
p ← a                      (p is a^k)
WHILE p ≤ L / a:           (same as p * a ≤ L, but safe)
    p ← p * a
    k ← k + 1
IF p ≤ L:
    k ← k + 1              (the next power is the first above L)
PRINT k
```

Inside the loop `p * a` is at most `L`, so it is at most 10^18 and always fits. The 3 parts of the loop: the start is `k ← 1, p ← a`, the condition is `p ≤ L / a`, and the change is `p ← p * a` with `k ← k + 1`.

**A wrong turn: just multiply.** `while (p <= L) { p = p * a; k++; }` works for small numbers. But on `10 1000000000000000000`, the power 10^19 passes 2^63 - 1 and wraps to a negative number. A negative number is `<= L`, so the loop keeps going and prints 20 instead of 19. On `1000000000 1000000000000000000` the wrapped value even becomes 0, and 0 times anything is 0, so the loop never ends.

**Another wrong turn: `>=`.** `while (p < L)` stops at the first power that is **at least** `L`. That is 1 round too early whenever `L` is exactly a power, like `2 8`.

**A third wrong turn: `k` from 0.** If `k` counts multiplications, it is 1 less than the power, because `p` starts as `a^1`, not `a^0`.

> **Note:** Overflow in C, C++ and Java is silent. No error appears. So when a value can grow past the limit, test the step **before** you take it: `p <= L / a` before `p * a`, `x <= LIMIT - y` before `x + y`.

## Writing The Solution

Check these before you submit:

- Are `a`, `L` and `p` all `long long` / `long` (or `BigInt` in JavaScript)?
- Do you start with `k = 1` and `p = a`?
- Is the loop condition `p <= L / a`, with no multiplication in it?
- Inside the loop, do you do `p = p * a` and `k++` together?
- After the loop, do you add 1 to `k` only if `p <= L`?
- Do you print just `k`?

[[code-tabs]]

In JavaScript, `L / a` on `BigInt` values also drops the fraction, so the same check works.

## Testing / Reflection

Let us dry-run the code on the first sample, `3 100`. Here `L / a` is `100 / 3 = 33`.

[[visual:first-power-over-limit-dry-run]]

| Round | p before | p ≤ 33? | p after | k |
|---|---|---|---|---|
| start | – | – | 3 | 1 |
| 1 | 3 | yes | 9 | 2 |
| 2 | 9 | yes | 27 | 3 |
| 3 | 27 | yes | 81 | 4 |
| check | 81 | no | 81 | 4 |
| after | 81 ≤ 100 | – | – | 5 |

The loop stops at `p = 81`. 81 is not above 100, so `k` becomes 5, and `5` is printed.

**What is the time complexity?** O(answer), which is at most 60 rounds, because the power at least doubles each round. That is O(log L).

**What is the space complexity?** O(1): `a`, `L`, `p` and `k`.

**Interesting observations.**

- 2^63 - 1 is 9223372036854775807. Any product of 2 numbers up to 10^9 and 10^18 can pass it, so the check is needed for most inputs with a big `a`.
- The same "divide to check, then multiply" idea guards factorials, compound interest and any loop that grows by multiplying.

**Common mistakes.**

- A plain multiply, which overflows near the end and gives a wrong `k` or an endless loop.
- `p >= L` in place of `p > L`, which is wrong when `L` is a power of `a`.
- `k` starting at 0.
- Forgetting the last `if`, which prints 1 round too few in most cases.
- `int` for `L`, which cannot even hold 10^18.

> **Note:** Test overflow code with the largest values on purpose: here `10 1000000000000000000` and `999999995 1000000000000000000`. Small tests will never show an overflow.

**Related problems.** `fibonacci-mod` keeps its values small with a remainder; here we keep them small by stopping early. `digital-root-rounds` is another loop that runs until a value crosses a line, there from above.

**Interview follow-up.** Find the largest `k` with `a^k <= L`, that is the whole-number logarithm of `L` in base `a`. It is the answer of this problem minus 1. Be careful with `L < a`: then no power fits, and the answer is 0.

**Keep `p = a^k`, climb only while `p <= L / a`, add 1 more round if `p <= L`, and never let a multiplication pass the 64-bit limit.**
