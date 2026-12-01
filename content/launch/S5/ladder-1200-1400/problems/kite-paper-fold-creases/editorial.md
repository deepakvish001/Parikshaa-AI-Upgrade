## Problem

**The pattern of creases after `k` folds follows the rule `S(1) = V`, `S(k + 1) = S(k) + V + (S(k) backwards, with V and M swapped)`. For each question `(n, p)`, print the crease at position `p` of `S(n)` and the number of `V` creases among its first `p`. Write it as a recursive `crease(n, p)`.**

```text
Input      Output
4          M 4
3 6        M 2
3 3        V 2
2 2        V 1
1 1
```

`S(3) = VVMVVMM`. Position 6 is `M`; the prefix `VVMVVM` has 4 `V`. Position 3 is `M`; `VVM` has 2 `V`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the question that changes everything is "how big is `n`?". If `n` were at most 20, building the string would be fine. With `n = 60` the string has more than `10^18` characters, so the whole solution must work **without ever building it**.

Let's break the statement into its **key parts**:

- The pattern is defined by a **rule**: the pattern for `k + 1` folds is built from the pattern for `k` folds.
- `S(k)` has `2^k − 1` creases (check: `1, 3, 7, 15, ...`).
- For each question we need **two** things: one letter, and one **count over a prefix**.
- `n` goes up to **60**, `p` up to `2^60 − 1`.
- There are up to **20000** questions.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long crease(int n, long long p, char& letter) {
    // returns the number of V among the first p creases of S(n)
    // and writes the crease at position p into letter
}
```

We don't know the inside yet. But the statement already says the function is recursive, and the rule for `S(k + 1)` mentions only `S(k)`. So `crease(n, ...)` will call `crease(n − 1, ...)`.

### Questions about the input

- Can `n` be 1? **Yes.** `S(1)` is the single crease `V`, and `p` must be 1.
- Is `p` always a real crease? **Yes**, `1 ≤ p ≤ 2^n − 1`.
- How big is `p`? Up to `2^60 − 1 ≈ 1.15 · 10^18`. That fits in a signed 64-bit integer (`2^63 − 1 ≈ 9.2 · 10^18`), but **not** in 32 bits, and **not exactly** in a JavaScript `Number` (only `2^53` is safe).
- How many questions? Up to 20000, each independent.

### Questions about the pattern

- Is `S(n − 1)` the start of `S(n)`? **Yes**, by the rule. So the first `2^(n−1) − 1` creases never change when you fold once more. This is why a left-half question can simply forget the last fold.
- Is the middle crease always `V`? **Yes**, at every level.
- Are the two halves equal? **No.** The right half is the left half reversed and swapped, so it has more `M` than `V`.

### Questions about the output

- What is the smallest count? **1**: the first crease is always `V`.
- What is the largest count? The total number of `V` in `S(60)`, which is `2^59 ≈ 5.8 · 10^17`. Again 64 bits.
- The letter is printed as the character `V` or `M`, then a space, then the count.

> **Note:** The input `p` fits in 64 bits, and so does the count, but **intermediate values** matter too. We will compute `2^n` for `n = 60`. `1 << 60` with a 32-bit `1` is wrong in C++ (undefined), and in Java `1 << 60` silently means `1 << 28`. Always write `1LL << n` in C++ and `1L << n` in Java.

Now we understand the input and the output. Let's find the solution. One last check before we start: the answer must come from the rule alone, so every step of our solution should be justified by "the left half is `S(n − 1)`", "the middle is `V`", or "the right half is the swapped mirror". If a step cannot be traced to one of those three facts, it is a guess.

## Coming Up With The Solution

Let's look at a few examples first. Here are the first patterns, built by the rule:

```text
S(1) = V
S(2) = V V M
S(3) = VVM V VMM
S(4) = VVMVVMM V VVMMVMM
```

Check `S(3)`: `S(2) = VVM`, backwards `MVV`, swapped `VMM`. So `S(3) = VVM + V + VMM`.

```text
n = 2, p = 3   ->   S(2) = VVM, position 3 is M, prefix VVM has 2 V   ->   M 2
```

**Why this example?** It is the smallest case on the right side of the middle. Position 3 is the mirror of position 1 (a `V`), swapped into an `M`.

```text
n = 3, p = 4   ->   the middle of S(3), V, prefix VVMV has 3 V   ->   V 3
```

**Why this example?** It is the middle crease. The answer has a closed form: the whole left half plus the middle `V`.

```text
n = 60, p = 2^60 - 1   ->   the last crease, M; the whole pattern has 2^59 V
```

**Why this example?** It is the biggest input. Any method that walks along the creases dies here, and any 32-bit variable overflows.

We will use the first sample for the hand run: it has a right-side question, a left-side question, a middle and the base case.

Some observations:

- `S(n)` has three parts: the **left half** `S(n − 1)` at positions `1 .. 2^(n−1) − 1`, the **middle** at position `mid = 2^(n−1)`, and the **right half** at positions `mid + 1 .. 2^n − 1`.
- **Left half:** position `p < mid` of `S(n)` is position `p` of `S(n − 1)`. Same letter, same prefix count.
- **Middle:** always `V`.
- **Right half:** it is `S(n − 1)` backwards and swapped. Position `mid + 1` is the swapped **last** crease of `S(n − 1)`, position `mid + 2` the swapped second-to-last, and so on. In general, position `p` of `S(n)` corresponds to position `q = 2^n − p` of `S(n − 1)`, with the letter swapped.

Let's check the mirror formula on `S(3)`, where `2^n = 8`: position 5 ↔ `q = 3`, position 6 ↔ `q = 2`, position 7 ↔ `q = 1`. `S(2) = VVM`: position 3 is `M`, so position 5 of `S(3)` is `V`; position 2 is `V`, so position 6 is `M`; position 1 is `V`, so position 7 is `M`. That gives `VMM` on the right. Correct.

Why does real paper behave like this? Think about the very **first** fold of `k + 1` folds: it makes one crease in the exact middle of the long strip. After it, the two halves lie on top of each other, and the next `k` folds crease both halves together, like one thicker strip. The bottom half gets the pattern `S(k)` read left to right. The top half was flipped over by the first fold, so on it the same creases appear in the opposite order **and** turned upside down: a valley seen from the other side is a mountain. That is exactly "backwards and swapped". The statement gives us the rule directly, so we do not need the paper, but the picture explains why the rule has two changes and not one.

### Which tool and why

The statement defines the object by a rule that refers to a **smaller copy of itself**: that is the clue for **recursion**, and more precisely for a "divide by position" recursion, the same family as finding the `k`-th character of a recursively built string. The size clue, `n ≤ 60`, says the answer must take about `n` steps per question, not `2^n`. The trick that keeps it to one call per level is to return **two values at once** (the letter and the prefix count), so that the right-half case does not need a second recursive call.

### Brute force

The most direct idea: build `S(n)` as a string with the rule, then count.

```python
s = "V"
for k in range(2, n + 1):
    s = s + "V" + s[::-1].translate(swap_V_and_M)
letter = s[p - 1]
count = s[:p].count("V")
```

It is correct, and for `n ≤ 20` (about a million creases) it is even fast if we build each pattern once and keep prefix counts. That is our `brute.py`. But `S(30)` already has a billion creases, and `S(60)` has `10^18`: no computer can build it. The brute force teaches the rule; it cannot answer the real questions.

A second slow idea is smarter: find the **letter** of one position with recursion (that is cheap), and then count `V` by asking for every position `1, 2, ..., p`. It never builds the string, so memory is fine, but it makes `p` calls, and `p` can be `10^18`. Even `p = 10^7` would take seconds. This is the trap of "I solved half the problem fast, the other half by a loop".

How slow is it, really? With `p` around `10^18` and about 60 steps per position, the loop would need around `6 · 10^19` steps. At a billion steps per second that is about two thousand years. Even a question with `p = 10^7` costs around `6 · 10^8` Python steps, many seconds. The limit is about 3 seconds for **all** 20000 questions together.

### Optimal

We write `crease(n, p)` returning the pair `(letter, cnt)`, where `cnt` is the number of `V` among the first `p` creases of `S(n)`.

We need one fact first: **how many `V` does the whole `S(k)` have?** Call it `T(k)`. `S(1)` has 1. `S(k + 1)` has `T(k)` on the left, 1 in the middle, and on the right the swapped copy, whose `V` are the `M` of `S(k)`: `(2^k − 1) − T(k)` of them. So `T(k + 1) = T(k) + 1 + 2^k − 1 − T(k) = 2^k`. So `T(k) = 2^(k−1)`: the whole pattern always has exactly one more `V` than `M`.

Now the three cases, with `mid = 2^(n−1)`:

1. **Base case**, `n = 1`: return `(V, 1)`.
2. **Left**, `p < mid`: return `crease(n − 1, p)` unchanged.
3. **Middle**, `p = mid`: the prefix is the whole left half plus the middle, so return `(V, T(n − 1) + 1) = (V, 2^(n−2) + 1)`.
4. **Right**, `p > mid`: let `q = 2^n − p` and `(c, sub) = crease(n − 1, q)`.
   - The letter is `c` swapped.
   - The prefix of length `p` is: the whole left half (`2^(n−2)` `V`), the middle `V`, and the first `r = p − mid` creases of the right half.
   - Those `r` creases are the swapped versions of positions `q, q + 1, ..., 2^(n−1) − 1` of `S(n − 1)` (the last `r` creases of the left half). Their `V` count is the `M` count of that suffix.
   - Let `pre = sub − [c is V]`: the `V` count of `S(n − 1)` **before** position `q`. Then the suffix from `q` has `2^(n−2) − pre` `V`, and `r − (2^(n−2) − pre)` `M`.
   - Total: `2^(n−2) + 1 + r − 2^(n−2) + pre = 1 + r + pre`.

The nice surprise is how short the right-case answer is: `1 + r + pre`.

```python
def crease(n, p):
    if n == 1:
        return "V", 1
    mid = 1 << (n - 1)
    if p < mid:
        return crease(n - 1, p)
    if p == mid:
        return "V", (1 << (n - 2)) + 1
    q = (1 << n) - p
    c, sub = crease(n - 1, q)
    pre = sub - (1 if c == "V" else 0)
    r = p - mid
    return ("M" if c == "V" else "V"), 1 + r + pre
```

Each call makes **at most one** recursive call, on `n − 1`. So there are at most `n` calls per question, and the stack is at most 60 frames deep.

Let's run it by hand on the first question of sample 1, `(3, 6)`, and draw the frames:

```text
crease(3, 6): mid = 4, p > mid, q = 8 - 6 = 2, r = 2
  crease(2, 2): mid = 2, p == mid
                returns (V, 2^0 + 1) = (V, 2)
crease(3, 6): c = V, sub = 2, pre = 2 - 1 = 1
              letter = M, cnt = 1 + 2 + 1 = 4
              returns (M, 4)
```

Check against `S(3) = VVMVVMM`: position 6 is `M`, and `VVMVVM` has `V` at 1, 2, 4, 5: four. Correct.

The second question, `(3, 3)`:

```text
crease(3, 3): mid = 4, p < mid
  crease(2, 3): mid = 2, p > mid, q = 4 - 3 = 1, r = 1
    crease(1, 1): base, returns (V, 1)
  crease(2, 3): c = V, sub = 1, pre = 0
                letter = M, cnt = 1 + 1 + 0 = 2, returns (M, 2)
crease(3, 3): returns (M, 2) unchanged
```

`VVM` has 2 `V`, and position 3 is `M`. Correct. The third and fourth questions are a middle (`crease(2, 2) = (V, 2)`) and the base case (`(V, 1)`).

Now a big one, to see that the depth stays small: `(60, 2^60 − 1)`, the last crease.

```text
crease(60, 2^60 - 1): right, q = 2^60 - (2^60 - 1) = 1, r = 2^59 - 1
  crease(59, 1): left
    crease(58, 1): left
      ...
        crease(1, 1): base (V, 1)
  ... every left frame returns (V, 1)
crease(60, ...): c = V, pre = 0, letter = M, cnt = 1 + (2^59 - 1) + 0 = 2^59
```

60 frames, and the count is `2^59 = 576460752303423488`, which is `T(60)`, the whole pattern's `V`. That matches the formula `T(k) = 2^(k−1)`.

Here is how every position of `S(3)` is answered, as a table of the calls. It shows all three cases and how often each one happens:

```text
p   path of calls                      letter  count
1   (3,1) left  -> (2,1) left -> (1,1)    V      1
2   (3,2) left  -> (2,2) middle           V      2
3   (3,3) left  -> (2,3) right -> (1,1)   M      2
4   (3,4) middle                          V      3
5   (3,5) right -> (2,3) right -> (1,1)   V      4
6   (3,6) right -> (2,2) middle           M      4
7   (3,7) right -> (2,1) left -> (1,1)    M      4
```

Read the last column: `1 2 2 3 4 4 4`. It goes up by 1 exactly where the letter is `V`, as a prefix count must. The paths are never longer than 3 calls, which is `n`.

### Why the recursion is correct

We can prove it by induction on `n`. For `n = 1` the only position is 1, the pattern is `V`, and we return `(V, 1)`. Now assume `crease(n − 1, x)` is right for every valid `x`, and look at `crease(n, p)`:

- If `p < mid`, the first `p` creases of `S(n)` **are** the first `p` creases of `S(n − 1)`, by the rule. So the letter and the count are the same, and the assumption gives them.
- If `p = mid`, the prefix is all of `S(n − 1)` (with `T(n − 1) = 2^(n−2)` `V`) plus the middle `V`. The letter is `V`, the count `2^(n−2) + 1`.
- If `p > mid`, we showed above that position `p` is the swapped crease at `q = 2^n − p` of `S(n − 1)`, and that the count is `1 + r + pre`. Both use only `crease(n − 1, q)`, which is right by the assumption, and `1 ≤ q ≤ 2^(n−1) − 1` because `mid < p ≤ 2^n − 1`.

So every case is right, and the recursion always ends, because `n` drops by 1 per call and stops at 1.

> **Note:** A recursion is fast when each call makes **one** smaller call. If the right case had called `crease(n − 1, ...)` twice (once for the letter at `q`, once for the prefix count up to `q − 1`), each level could double the calls, and `2^60` calls is the same disaster as building the string. Returning the letter and the count together is what keeps it to one call.

A wrong turn worth seeing: "the right half is the left half backwards", and forgetting the swap. Then position 6 of `S(3)` would be the letter at position 2 of `S(2)`, a `V`, and the count would be computed for the wrong letters. **Lesson: when a rule has two changes (reverse **and** swap), check both on the smallest example, `S(2) = VVM`, where the swap is visible.**

A second wrong turn: at `p = mid`, return `2^(n−2)` because "the left half has `2^(n−2)` `V`". The middle crease itself is a `V` and is part of the prefix. **Lesson: a prefix of length `p` includes position `p`. Check the boundary case with `n = 2, p = 2`: the answer is `V 2`, not `V 1`.**

A third wrong turn is the type of `mid`. In Java, `1 << (n - 1)` with an `int` `1` is fine up to `n = 31`, but Java uses only the low 5 bits of the shift distance, so `1 << 32` is `1` and `1 << 59` is `1 << 27`. Nothing crashes; the answers are just wrong for big `n`. In C++ the same line is undefined behaviour. **Lesson: when the result of a shift can pass `2^31`, the `1` must already be 64-bit: `1L`, `1LL`, or `1n` in JavaScript.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is every power of two built from a **64-bit** one (`1LL`, `1L`, `1n`)? Yes.
- Does each call make **at most one** recursive call? Yes.
- Is the middle count `2^(n−2) + 1` (with the `+ 1`)? Yes. For `n = 2` that is `1 + 1 = 2`.
- Is `q = 2^n − p` and not `2^n − p + 1`? Check: `n = 2, p = 3` must mirror position 1: `4 − 3 = 1`. Yes.
- Is `pre = sub − [c is V]`, the count **before** `q`? Yes.
- Is the depth at most 60? Yes, so no stack worries in any language.

[[code-tabs]]

Language notes:

- **C++ and C** return the count and pass the letter back through a reference or a pointer. That is the simplest way to return two values without building a struct.
- **Java** keeps the letter in a static field `letter`. The right case must read `letter` into a local `c` **right after** the recursive call, before it overwrites `letter` with the swapped value.
- **JavaScript** uses `BigInt` for `p`, `mid`, `q` and the count (`1n << BigInt(n - 1)`), because `Number` loses exactness above `2^53`. A `Number` version passes small tests and fails only on big `p`: a hard bug to find.
- **Python** integers have no size limit, so the code is the plan as written. `sys.setrecursionlimit` is not even needed for depth 60, but it does no harm.

The same steps also work as a loop, if an interviewer asks for it. Walk `n` down; keep a flag `swapped` (has the position been mirrored an odd number of times?) and remember, for each level, how the count is assembled. The count is the tricky part, because the right case needs `pre` from the level below before it can finish. That is exactly why the recursive version is easier to get right: the stack remembers the unfinished levels for us, and each level finishes its own sum when the call below returns.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame either is the base case, passes a left-half answer through unchanged, answers a middle directly, or turns the mirror crease's answer into the right-half answer.

[[visual:kite-folds-dry-run]]

### What is the time complexity?

Each question makes at most `n` calls, each doing `O(1)` work with 64-bit numbers. So the time complexity is `O(n)` per question and `O(q · n)` in total: at most `20000 · 60 = 1.2` million calls. That is fast even in Python. (In JavaScript, `BigInt` arithmetic is slower than `Number`, but 1.2 million operations are still well inside the limit.)

### What is the space complexity?

The stack holds at most `n ≤ 60` frames: `O(n)`. Nothing else is stored.

### Interesting observations

- The whole pattern has exactly one more `V` than `M`: `T(k) = 2^(k−1)`, while the number of `M` is `2^(k−1) − 1`.
- Every odd position has a simple rule. Positions `1, 3, 5, 7, ...` alternate `V, M, V, M, ...` (look at `S(4) = VVMVVMMVVVMMVMM`: positions 1, 3, 5, 7, ... read `V M V M V M V M`). That is another way to see the pattern, and a nice check for your code.
- The recursion on `p` looks like reading the binary digits of `p` from the top: going left keeps a bit 0, going right flips the position around the middle. Many "position in a self-similar sequence" problems have this shape, like the ruler sequence or the `k`-th symbol of a doubling grammar.
- The last crease is always `M` for `n ≥ 2`, and the first is always `V`.
- There is a famous closed form for the letter: write `p = 2^t · m` with `m` odd; the crease is `V` when `m mod 4 = 1` and `M` when `m mod 4 = 3`. Check it on `S(3)`: `p = 6 = 2 · 3`, `3 mod 4 = 3`, so `M`; `p = 5`, `5 mod 4 = 1`, so `V`. The recursion finds the same letters without knowing this formula, and it also gives the count, which the formula alone does not.

### Common mistakes

- Building the string: memory and time blow up after about `n = 25`.
- Counting `V` by a loop over positions: the letter is fast, the count is not.
- Forgetting the swap in the right half.
- Forgetting the middle `V` in the middle count.
- `1 << n` in 32 bits (C++ undefined, Java wrong silently), or `Number` in JavaScript.
- Two recursive calls in the right case: exponential again.
- An off-by-one mirror, `q = 2^n − p + 1`: the right half is read one crease out of place, and `q` can even become `2^(n−1)`, which is not a position of `S(n − 1)`.

### A quick stress test

Build `S(1)` to `S(12)` with the brute force once, and ask your function every position of every pattern: that is 8178 questions, and the outputs must match exactly. Then compare a few identities for big `n`: `crease(n, 2^n − 1)` must be `(M, 2^(n−1))`, `crease(n, 2^(n−1))` must be `(V, 2^(n−2) + 1)`, and `crease(n, 1)` must be `(V, 1)`. Our edge tests include every position of `S(4)` and `S(5)`.

### How the tests catch each wrong solution

- **No swap:** any question right of the middle gets the wrong letter. The first sample already has two such questions (`(3, 6)` and, one level down, `(2, 3)`).
- **Middle not counted:** every question whose path ends in a middle case is off by 1. Questions at quarter marks and at the exact middle hit this at once, and so does `(2, 2)` in the first sample.
- **32-bit shift:** answers are right for `n ≤ 31` and wrong above. The boundary tests and the second anti test use `n` from 33 to 60.
- **Counting by walking:** correct but slow. The second sample already asks for `p = 1048575`, and the anti tests put 20000 questions in the far right of patterns with `n ≥ 50`.

### Edge cases our tests check

The single crease of `S(1)`; the first and last creases of `S(2)`; every position of `S(4)` and `S(5)`; positions next to the ends and the middle of `S(20)` and `S(10)`; quarter marks (where the recursion changes direction twice in a row); `n = 60` with the first, last and middle creases; 20000 random questions with `n` up to 60; questions crowded in the far right of big patterns (the slow counting loop has the most to walk there); and big `n` between 33 and 60, where a 32-bit shift goes wrong.

### Interview follow-ups

- "Count `V` between positions `l` and `r`." Use `cnt(r) − cnt(l − 1)`; two calls per question.
- "The middle crease alternates: `V` on odd steps of the rule, `M` on even steps." The recursion is the same; only the middle letter depends on `n`.
- "Do it without recursion." The same three cases in a loop that walks `n` down and keeps a "swapped" flag and an offset for the count. Recursion makes the proof easy; the loop is the same steps unrolled.
- "Find the first position where the prefix has exactly `k` more `V` than `M`." Now a single query needs a search over `p`, and the prefix count function becomes the building block of a binary search or a recursive descent.
- "Answer the same question for a rule with three parts, `S(k + 1) = S(k) + X + S(k) + Y + swap(S(k))`." The same method works: find which of the parts holds `p`, map `p` into `S(k)`, and add the counts of the full parts before it. The number of parts changes, not the idea.

**Reflection: when an object is built from smaller copies of itself, answer questions about it by walking down the copies, one level per call, and never build the object. Return everything the parent needs from one call, so that each level makes only one call.**
