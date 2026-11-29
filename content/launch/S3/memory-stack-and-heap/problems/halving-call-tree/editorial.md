## Problem

**The function `f(n)` returns at once when n = 0, and otherwise calls f(n / 2) twice, with whole-number division. For each given `n`, print how many calls `f(n)` makes in total, counting `f(n)` itself and every `f(0)`, and how many frames are on the stack at the deepest moment.**

```
Input:
3
0
1
6

Output:
1 1
3 2
15 4
```

f(0) is 1 call and 1 frame. f(1) calls f(0) twice: 3 calls, and at most 2 frames, f(1) and one f(0). f(6) calls f(3) twice, each f(3) calls f(1) twice, and each f(1) calls f(0) twice: 1 + 2 + 4 + 8 = 15 calls, 4 levels deep.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** For any recursive function, ask two separate questions: "how many calls?" decides the time, and "how deep?" decides the stack. They are often very different numbers.

Break the statement into parts:

- **The calls.** f(n) with n > 0 makes 2 calls, each with n / 2. f(0) makes none.
- **Total calls.** Every call counts once, including the first one and all calls with n = 0.
- **Stack depth.** A call stays on the stack until it returns. The depth is the largest number of calls alive at the same time.

The shape of the solution, before we know it:

```
calls_and_depth(n) -> (total calls, deepest stack)
```

### Questions about the input

- How many questions? **From 1 to 10^4.**
- How large is `n`? **From 0 to 10^18.** That needs a 64-bit type.

### Questions about the output

- How many calls can there be? We will find it is about 2.3 · 10^18 for the largest `n`. It fits in a signed 64-bit type, but only just.
- How deep can the stack get? Only 61 frames. The depth is tiny while the call count is huge.

## Coming Up With The Solution

Let's try a few values of `n` by hand.

**Example 1:** `n = 0` → 1 call, depth 1.

**Why this example?** It is the base case. A program that does not count f(0) as a call prints 0 here.

**Example 2:** `n = 1` → f(1), f(0), f(0): 3 calls, depth 2.

**Why this example?** It is the smallest case with recursion. While the first f(0) runs, f(1) is still waiting, so 2 frames are alive.

**Example 3:** `n = 6` and `n = 7` → both 15 calls, depth 4.

**Why this example?** 6 / 2 = 3 and 7 / 2 = 3, so both start the same tree. The answer depends on less than the exact value of `n`.

What does it depend on? Let's look at the chain of halvings: 6 → 3 → 1 → 0, and 7 → 3 → 1 → 0. Both take 3 halvings to reach 0. That count is the number of **bits** of `n`. Call it b: 6 is 110 and 7 is 111 in binary, so b = 3. For n = 0 we set b = 0.

Observations:

- Halving removes the last bit. So n / 2 has exactly b − 1 bits when n has b bits.
- The tree of calls has a level for each value in the chain: n, n / 2, …, 0. That is b + 1 levels.
- Every level has twice as many calls as the level above it.

### Brute force

Just run the function with a counter:

```
f(n, depth):
    calls = calls + 1
    deepest = max(deepest, depth)
    if n == 0: return
    f(n / 2, depth + 1)
    f(n / 2, depth + 1)
```

This is clearly correct, and the recursion is only about 61 levels deep. But it makes one step per call. For n = 10^18 that is about 2.3 · 10^18 steps. At 10^9 steps per second it would take more than 70 years. It is fine only for small `n`, where we use it to check the formulas.

### Optimal

Let's prove the formulas. Let C(b) be the number of calls and D(b) the depth when `n` has b bits.

- b = 0: n = 0, so C(0) = 1 and D(0) = 1.
- b ≥ 1: f(n) is 1 call, plus 2 calls of f(n / 2), and n / 2 has b − 1 bits. So C(b) = 1 + 2 · C(b − 1). The deepest moment is f(n) plus the deepest moment of one child, so D(b) = 1 + D(b − 1).

The depth grows by 1 per bit: **D(b) = b + 1**. For the calls, let's look at the first few: C(0) = 1, C(1) = 3, C(2) = 7, C(3) = 15. Each is one less than a power of two: **C(b) = 2^(b + 1) − 1**. Check that it fits the rule: 1 + 2 · (2^b − 1) = 2^(b + 1) − 1. Correct. It is also the level sum 1 + 2 + 4 + … + 2^b.

So the only work is to count the bits of `n`, which takes at most 60 halvings. For n = 10^18, b = 60, so the answer is 2^61 − 1 = 2305843009213693951 calls and a depth of 61.

The tempting wrong turn is the shift. In Java you write `long calls = (1 << (b + 1)) - 1;`. It works on every sample. **But this gives the wrong answer!** The `1` is an `int`, so the shift is done in 32 bits. From b = 31, the shift no longer fits, and Java even takes the shift count modulo 32: `1 << 32` is 1, so the program prints 0 calls.

> **Note:** Write `1LL << (b + 1)` in C++ and `1L << (b + 1)` in Java. The type of a shift is the type of its left side.

The other easy mistake is to forget that f(0) is a call. Then you get 2^b − 1 calls and depth b, and every answer is too small. The statement counts every f(0), and the stack really holds one f(0) frame at the deepest point.

## Writing The Solution

Sanity checks first:

- Is `n` read as 64-bit (`long long`, `long`)?
- Does n = 0 give b = 0, so the answer is 1 1?
- Is the shift done in 64 bits?
- In JavaScript, are `n` and the call count `BigInt`? Both pass 2^53.

[[code-tabs]]

> **Note:** You can also get b with `64 - __builtin_clzll(n)` in C++ or `64 - Long.numberOfLeadingZeros(n)` in Java (in Java this gives 0 for n = 0; in C++ check n = 0 first, because `__builtin_clzll(0)` is undefined). The loop is clearer and fast enough.

## Testing / Reflection

Let's run the code on the first sample and watch the bit count.

[[visual:call-tree-dry-run]]

**Time complexity:** O(log n) per question, at most 60 halvings.

**Space complexity:** O(1). Our program has no recursion at all; it only describes the recursion of `f`.

Interesting observations:

- **Calls and depth are different measures.** f(10^18) makes about 2.3 · 10^18 calls but never has more than 61 frames. This recursion is slow, not deep.
- **Halving recursion is shallow.** Any recursion that halves its input is about log₂ n deep, so it never overflows the stack. The danger is recursion that subtracts 1.
- **Two calls per level doubles the work per level.** One call per level would be only b + 1 calls in all.

How we tested it:

- The brute force checked every small `n`, including 0 and 1.
- Powers of two and one less, where the bit count changes.
- Many `n` with 31 to 60 bits, to catch 32-bit shifts.

Common mistakes:

- Simulating the calls (far too slow).
- Not counting f(0).
- Using `1 << (b + 1)` instead of a 64-bit shift.

Related problems in this chapter: `iterative-total` (where the recursion is deep, not wide) and `deep-chain-walk` (depth in a tree).

Interview follow-ups:

- What if f called itself 3 times? Then C(b) = 1 + 3 · C(b − 1), so C(b) = (3^(b + 1) − 1) / 2, and the depth is still b + 1.
- What if f made just 1 call of f(n − 1)? Then there are n + 1 calls and the depth is n + 1. For n = 10^18 that recursion is both slow and impossibly deep.

**Revision card:** b = bits of n; depth = b + 1; calls = 2^(b + 1) − 1; use `1LL << (b + 1)`.

**Before you run a recursion, count two things: how many calls, and how deep. Both have their own limit.**
