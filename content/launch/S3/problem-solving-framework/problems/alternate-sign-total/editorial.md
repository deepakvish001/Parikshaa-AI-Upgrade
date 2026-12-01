## Problem

**Bablu starts at the village well, at position 0. On move `i` he walks `i` metres: odd moves go east (+), even moves go west (−). For each given `n`, print his position after `n` moves, that is 1 − 2 + 3 − 4 + … ± n. Here `n` can be as large as 10^18.**

```
Input:
4
1
2
5
6

Output:
1
-1
3
-3
```

After 1 move he is 1 metre east. After 2 moves he is at 1 − 2 = −1, so 1 metre west. After 5 moves he is at 1 − 2 + 3 − 4 + 5 = 3. After 6 moves he is at 3 − 6 = −3.

We solve it with the 4 steps of this chapter: understand, plan, code, check. The heart of this problem is one observation in step 2.

## Understand The Problem

**Step 1: understand.** Restate it without the story.

> **Note:** Restated: "compute 1 − 2 + 3 − 4 + … up to `n`, where odd numbers are added and even numbers are subtracted". The well, the temple and Bablu are only there to make the signs easy to picture.

Break the statement into parts:

- **Move 1 goes east.** So the first term is +1, not −1. The sign of the first term decides the sign of every answer.
- **Position, not distance.** The answer can be negative.
- **Many questions.** Up to 10^4 values of `n`, one answer per line.

### Questions about the input

- How small can `n` be? **1.** The answer is 1.
- How large can `n` be? **10^18.** Even reading it needs a 64-bit type: `long long` in C++, `long` in Java.

### Questions about the output

- How far can Bablu get from the well? About n/2, so up to 5 · 10^17 metres either way. That needs 64 bits too.
- Can the answer be 0? We will see in step 2 that it never is.

The limit 10^18 already says a lot. A loop that makes one step per move would need 10^18 steps for one question. That is far too slow, so we need a formula.

## Coming Up With The Solution

**Step 2: plan.** Small examples, edge cases, brute force, observation.

Let's write the position after each of the first 8 moves:

| n | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| position | 1 | −1 | 2 | −2 | 3 | −3 | 4 | −4 |

**Example 1:** `n = 1` → 1.

**Why this example?** It is the smallest input, and it checks the first sign. A program that starts with −1 fails right here.

**Example 2:** `n = 6` → −3.

**Why this example?** An even `n` ends on a westward move, so the answer is negative.

**Example 3:** `n = 4294967295` → 2147483648.

**Why this example?** The answer is 2^31, just past the largest `int`. A program that keeps the answer in an `int` breaks here.

Edge cases found in this step:

- `n = 1`: the smallest input, answer 1.
- Odd and even `n`: the answers have different signs.
- `n` near 2^32: the answer leaves the `int` range.
- `n = 10^18`: the largest input, answer −5 · 10^17.

### Brute force

Walk every move:

```
pos = 0
for i in 1 .. n:
    if i is odd: pos = pos + i
    else:        pos = pos - i
```

It is correct, and it is the best tool for checking the formula later. But it takes `n` steps. For `n = 10^18`, at about 10^8 steps per second, that is more than 300 years.

### Optimal

**Observation:** group the moves in pairs: (1 − 2), (3 − 4), (5 − 6), … Every pair is −1. So every 2 moves take Bablu exactly 1 metre west.

- If `n` is even, there are n/2 full pairs. The position is −n/2.
- If `n` is odd, there are (n − 1)/2 full pairs, and then the last move `n` goes east. The position is −(n − 1)/2 + n = (n + 1)/2.

Check with the table: `n = 6` gives −6/2 = −3. `n = 5` gives (5 + 1)/2 = 3. `n = 1` gives (1 + 1)/2 = 1. All correct. This also shows that the answer is never 0.

A tempting wrong turn is to write one formula, `(n + 1) / 2`, for every `n`, because it worked on the first example. **But this gives the wrong answer!** For `n = 2` it gives 1, but Bablu is at −1. One example is never enough; test both an odd and an even `n`.

> **Note:** The brute force is not wasted work. It is how we found the pattern in the table, and in step 4 it is how we test the formula.

## Writing The Solution

**Step 3: code.** Pseudocode with a helper:

```
position(n):
    pairs = n / 2
    if n is even: return -pairs
    else:         return -pairs + n

read t
repeat t times: read n, print position(n)
```

Sanity checks:

- Is `n` **64-bit** everywhere? In C++, `long long n` and a `long long` return type. A function declared `int position(long long n)` still cuts the answer to 32 bits. In Java, `long`, and `Long.parseLong`, not `Integer.parseInt`.
- In JavaScript, 10^18 is above 2^53, so read `n` with `BigInt` and use `2n` in the arithmetic.
- Is the odd case `-pairs + n`, with `pairs = n / 2` using integer division? For `n = 5`, `pairs` is 2, and −2 + 5 = 3.
- Is the output built in one string and printed once?

[[code-tabs]]

> **Note:** Here `n + 1` cannot overflow: 10^18 + 1 is far below 9.2 · 10^18. Always check the biggest value an expression reaches, not only the input.

## Testing / Reflection

**Step 4: check.** Run the samples. Run the edge cases from step 2. Then stress test: for every `n` from 1 to 1000, compare `position(n)` with the brute force walk. 1000 small cases run in a moment and cover both parities many times.

If the stress test finds a difference, print the first `n` where the 2 programs disagree. Then work that `n` by hand. A small failing input is the fastest way to find a bug, much faster than staring at the code.

Let's watch the code on 3 questions: `n` = 5, 6 and 1.

[[visual:sign-walk-dry-run]]

**Time complexity:** O(1) per question, O(t) in all. The brute force was O(n) per question.

**Space complexity:** O(1) besides the output.

What each step gave us:

- **Understand** fixed the first sign and showed that 10^18 rules out a loop.
- **Plan** turned a table of 8 values into the pairing observation.
- **Code** kept the formula in a small helper with 64-bit types.
- **Check** compared the formula with the brute force for 1000 values of `n`.

Common mistakes:

- Starting with −1 instead of +1: every answer gets the wrong sign.
- Using the odd formula for even `n` too.
- Keeping `n` or the answer in a 32-bit `int`.

Related problems in this chapter: `handshake-count` (a sum with a closed form) and `equalise-by-increments` (another count found by one observation).

Interview follow-ups:

- What is 1² − 2² + 3² − … ± n²? Pair the terms again: (2k − 1)² − (2k)² = −(4k − 1). Summing gives ± n(n + 1)/2, with a plus sign for odd `n`.
- What if Bablu walks only from move `a` to move `b`? Use position(b) − position(a − 1).

**When the input is too large to walk through, group the terms until a pattern appears.**
