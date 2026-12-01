## Problem

**Given a pattern of `n` values `v[1..n]` that is printed `k` times in a row on a roll, print the largest sum of a piece: strips that stand next to each other on the roll, at least 1 strip.**

```
Input:
3 4
2 -5 4

Output:
8
```

The roll is `2 -5 4 2 -5 4 2 -5 4 2 -5 4`. The best piece starts at the first `4` and ends at the last `2`: `4 + 2 - 5 + 4 + 2 - 5 + 4 + 2 = 8`. No other piece does better.

## Understand The Problem

Let's not jump to code. The roll can hold `10^9 · 10^5 = 10^14` strips, far too many to even look at. So before anything else, we must understand **what a piece of a repeated pattern can look like**, because that is where the whole solution comes from.

Let's break the statement into its key parts.

- **The pattern** is 1 array `v[1..n]`. Values can be positive, negative or 0.
- **The roll** is the pattern written `k` times, copy after copy, with no gap. Strip `n` of one copy stands right next to strip 1 of the next copy.
- **A piece** is a stretch of neighbouring strips on the roll. It can start in one copy and end in a later copy. It has **at least 1 strip**.
- **The value of a piece** is the sum of its strips.
- **We print 1 number**, the largest value of any piece.

> **Note:** In an interview, ask "can a piece cross from one copy into the next?" and "can a piece be empty?" before anything else. If pieces had to stay inside 1 copy, `k` would not matter at all. If an empty piece were allowed, the answer would never go below 0. Here the answer to the first is yes and to the second is no.

The shape of the solution, before we know it:

```
read n, k and v -> study 1 or 2 copies of v -> use k with a formula -> print 1 number
```

### Questions about the input

- How long is the pattern? **From 1 to 10^5 strips.**
- How many copies? **From 1 to 10^9.** So we can never build the roll.
- How big is a value? **From -10^4 to 10^4.** It can be 0 and it can be negative.
- Can `k` be 1? **Yes.** Then the roll is just the pattern, and nothing wraps around.
- Can every value be negative? **Yes.** Then the best piece is the largest single strip.

### Questions about the output

- How many numbers? **1.**
- Can it be negative? **Yes,** when every strip loses money.
- Can it be 0? **Yes,** for example when every value is 0.
- How big can it get? The whole roll can be the best piece. That is `k · n` strips of up to `10^4`, so up to `10^9 · 10^5 · 10^4 = 10^18`. A signed 64-bit number holds up to about `9.2 · 10^18`, so `long long` in C++ and `long` in Java are enough, and an `int` (about `2.1 · 10^9`) is far too small. Even the value of 1 copy, up to `10^9`, is close to the `int` edge, and `(k - 2) · total` passes it at once.

Now we know what to look for. Let's find how a piece of a repeated pattern behaves.

## Coming Up With The Solution

Let's look at a few rolls by hand.

**Example 1:** Sample 1, `v = 2 -5 4`, `k = 4` → `8`.

**Why this example?** 1 copy is worth `2 - 5 + 4 = 1`, a little more than 0. The best piece runs over several copies: it starts near the end of copy 1 and ends near the start of copy 4. It shows that full copies in the middle can help.

**Example 2:** Sample 2, `v = 3 -7 -2 4`, `k = 3` → `7`.

**Why this example?** 1 copy is worth `-2`. The best piece is `4 3`: the last strip of one copy and the first strip of the next. It crosses a border between copies but takes no full copy, because a full copy would cost 2.

**Example 3:** Sample 3, `v = 4 -6 1 -2 5`, `k = 1` → `5`.

**Why this example?** With only 1 copy, nothing wraps. The ends `5` and `4` are both good, and joining them would give 9, but strip 5 is the last strip of the roll. It checks that `k = 1` is handled on its own.

**Example 4:** `v = -1 -2 -3`, `k = 2` → `-1`.

**Why this example?** Every strip loses money. The best piece is the single strip `-1`. A solution that starts its best at 0 prints 0, which is not the value of any piece.

Let's work Example 1 slowly, from the first strip of the roll. We write the roll and, for each strip, the best piece that ends exactly there (Kadane's running value): extend the piece before it if that piece has a positive value, else start fresh.

| strip of the roll | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 2 | -5 | 4 | 2 | -5 | 4 | 2 | -5 | 4 | 2 | -5 | 4 |
| best ending here | 2 | -3 | 4 | 6 | 1 | 5 | 7 | 2 | 6 | 8 | 3 | 7 |

- Strip 1: start with `2`.
- Strip 2: `2 > 0`, extend: `2 - 5 = -3`.
- Strip 3: `-3` is not positive, start fresh: `4`.
- Strip 4: extend: `4 + 2 = 6`.
- Strip 5: extend: `6 - 5 = 1`.
- Strip 6: extend: `1 + 4 = 5`.
- Strip 7: `5 + 2 = 7`. Strip 8: `2`. Strip 9: `6`. Strip 10: `8`. Strip 11: `3`. Strip 12: `7`.

The largest value in the last row is **8**, at strip 10. Look at the pattern in that row: from strip 4 on, every copy adds exactly 1 to the values 3 strips earlier (`6 → 7 → 8`, `1 → 2 → 3`, `5 → 6 → 7`). That 1 is the value of 1 copy.

Now Example 2, `3 -7 -2 4` with `k = 3`:

| strip | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| value | 3 | -7 | -2 | 4 | 3 | -7 | -2 | 4 | 3 | -7 | -2 | 4 |
| best ending here | 3 | -4 | -2 | 4 | 7 | 0 | -2 | 4 | 7 | 0 | -2 | 4 |

Here the values repeat exactly from strip 5 on: `7, 0, -2, 4` again and again. The extra copies add nothing, because a copy is worth less than 0. The best, **7**, is already reached within the first 2 copies.

Observations:

- **A piece has 1 of 2 shapes.** Either it lies inside 1 copy, or it is a **tail** of one copy (strips `i..n`), then some **full copies**, then a **head** of a later copy (strips `1..j`).
- **Every piece that touches at most 2 neighbouring copies is a stretch of `v` written twice.** So Kadane on `v + v`, 2 copies in a row, sees all of them, the wrapping ones included.
- **A full copy in the middle changes a piece by `total`**, the value of 1 copy. If `total > 0` it helps, and we want as many as fit. If `total ≤ 0` it does not help, and we want none.
- **So `k` only matters through how many full copies fit**: at most `k - 2` between a tail and a head.
- **`k = 1` is special.** There is no second copy, so no tail can join a head.

**A wrong turn first.** "The roll is long, so the best piece is the best of 2 copies plus all the other copies": print `best2 + (k - 2) · total` always. On Example 2, `best2 = 7`, `total = -2`, `k = 3`, so it prints `7 + 1 · (-2) = 5`. **But this gives the wrong answer!** The answer is 7. Adding a copy that is worth `-2` makes the piece worse, and nobody forces the buyer to take it. **Lesson: add the middle copies only when 1 copy is worth more than 0. A formula that "uses all of `k`" is not automatically right.**

**A second wrong turn.** "A piece of the roll is the best piece of 1 copy, plus extra full copies": Kadane on `v` alone, then add `(k - 1) · total` when `total > 0`. On Example 1, Kadane on `2 -5 4` gives `4`, and `4 + 3 · 1 = 7`. **But this gives the wrong answer!** The answer is 8. The best piece starts at the `4` at the end of a copy and ends at the `2` at the start of a later copy; a single copy never sees the end and the start side by side. **Lesson: a repeated pattern has borders between copies, and a best piece loves to sit across them. Look at 2 copies, not 1.**

**A third wrong turn.** "Always run Kadane on 2 copies, it is safer." On Example 3, with `k = 1`, Kadane on `4 -6 1 -2 5 4 -6 1 -2 5` finds `5 + 4 = 9`. **But this gives the wrong answer!** The answer is 5: with `k = 1` there is no second copy to wrap into. **Lesson: the 2-copy trick needs at least 2 copies. Check `k = 1` first.**

### Brute force

The plainest correct idea follows the story: walk the whole roll, strip by strip, and run Kadane on it. We do not even need to store the roll: strip `i` of the roll is `v[i mod n]` (0-based).

```
cur = 0, best = smallest value
repeat k times:
    for i = 0 .. n - 1:
        cur = (cur > 0) ? cur + v[i] : v[i]
        best = max(best, cur)
print best
```

It is clearly correct: it is Kadane on the real roll. It is a fine checker for small `n · k`.

How slow is it? It does `k · n` steps. With `k = 10^9` and `n = 10^5` that is `10^14` steps. At about `10^9` simple steps per second, that is `10^5` seconds, more than a full day, against a 1 second limit. Building the roll as an array would be worse still: `10^14` numbers do not fit in any memory.

Where is the waste? The tables above show it. After the first 2 copies, each new copy either adds exactly `total` to everything (when `total > 0`) or changes nothing (when `total ≤ 0`). The brute force spends `10^14` steps to learn 1 number we can compute in O(n).

### Optimal

Look at only 1 or 2 copies, and use `k` through a formula.

**Step 1: the value of 1 copy.** `total = v[1] + ... + v[n]`.

**Step 2: `k = 1`.** The roll is `v`. Run plain Kadane on `v` and print it.

**Step 3: `k ≥ 2`.** Run Kadane on 2 copies in a row, `v` followed by `v`. Call the result `best2`. It covers every piece that touches at most 2 neighbouring copies.

**Step 4: the middle copies.** If `total > 0`, print `best2 + (k - 2) · total`. Otherwise print `best2`.

Let's check the 3 samples.

- Example 1: `total = 1`, Kadane on `2 -5 4 2 -5 4` gives `best2 = 6` (the piece `4 2`). `total > 0`, so the answer is `6 + (4 - 2) · 1 = 8`. It matches the 12-strip table.
- Example 2: `total = -2`, Kadane on 2 copies gives `best2 = 7` (`4 3`). `total ≤ 0`, so the answer is `7`.
- Example 3: `k = 1`, Kadane on `4 -6 1 -2 5` gives `5`.

And Example 4, `-1 -2 -3` with `k = 2`: `total = -6`, Kadane on 2 copies starts fresh at every strip and the best is `-1`. Kadane's best starts at the smallest value, so a negative answer comes out with no special case.

**Why is it correct when `total ≤ 0`?** Take any piece. If it touches at most 2 neighbouring copies, Kadane on `v + v` saw it. If it touches more, it is a tail, then `t ≥ 1` full copies, then a head. Remove the full copies: what is left is a tail followed by a head, which fits in 2 copies, and its value is the old value minus `t · total`. Since `total ≤ 0`, removing the copies did not lower the value. So no piece beats `best2`.

**Why is it correct when `total > 0`?** First, the best piece of 2 copies crosses the border between them. Take any piece inside copy 1, from strip `i` to strip `j`. Stretch its end to strip `j` of copy 2. That adds strips `j + 1..n` of copy 1 and strips `1..j` of copy 2, which together are exactly 1 full copy: `+ total > 0`. So a piece inside 1 copy is never the best of 2 copies; the same holds for a piece inside copy 2 by stretching its start back. So `best2` is a tail plus a head: `best2 = bestTail + bestHead`. On the full roll, any piece is at most "the best tail, then `t` full copies, then the best head", with `t ≤ k - 2`, worth at most `bestTail + (k - 2) · total + bestHead = best2 + (k - 2) · total`. And that value is reached: put the best tail at the end of copy 1, all `k - 2` middle copies, and the best head at the start of copy `k`.

**Another way to see it, with 4 numbers.** You can also compute `best1` (Kadane on `v`), `bestHead` (the largest prefix sum of `v`), `bestTail` (the largest suffix sum of `v`) and `total`. Then for `k ≥ 2` the answer is `max(best1, bestTail + bestHead + (k - 2) · max(total, 0))`. On Example 1 that is `max(4, 4 + 2 + 2 · 1) = 8`. It is the same answer, built from the 2 shapes of a piece. We use the 2-copy Kadane because it is 1 loop with no case analysis, but this form is good to know: it is what you reach for when the copies are not identical, or when `k` changes from query to query.

> **Note:** Kadane on 2 copies does not need a new array. Walk the index `i` from `0` to `2n - 1` and read `v[i % n]`. That keeps the memory at O(n) and makes it easy to switch to 1 copy for `k = 1`: walk `i` from `0` to `n - 1` instead.

**Complexity boxes.** The brute force is O(n · k). Sorting has nothing to offer: the strips must stay in order. Binary search needs something monotone, and the best piece is not. O(n) means a constant number of passes over the pattern, and that is what we have: 1 pass for `total`, 1 Kadane pass over at most `2n` strips. We cannot do better than O(n), because we must at least read the pattern.

**C++.**

```cpp
long long total = 0;
for (int i = 0; i < n; i++) total += v[i];
int cells = (k == 1) ? n : 2 * n;
long long cur = 0, best2 = LLONG_MIN;
for (int i = 0; i < cells; i++) {
    long long x = v[i % n];
    cur = (cur > 0) ? cur + x : x;
    best2 = max(best2, cur);
}
long long ans = best2;
if (k >= 2 && total > 0) {
    ans = best2 + (k - 2) * total;
}
```

`k` is read into a `long long`, so `(k - 2) * total` is a 64-bit product. If `k` and `total` were both `int`, the product would overflow before it is ever stored in `ans`; in C++ a signed `int` overflow is undefined behaviour, so the program may print anything.

**Java.**

```java
long total = 0;
for (int i = 0; i < n; i++) total += v[i];
int cells = (k == 1) ? n : 2 * n;
long cur = 0, best2 = Long.MIN_VALUE;
for (int i = 0; i < cells; i++) {
    long x = v[i % n];
    cur = (cur > 0) ? cur + x : x;
    best2 = Math.max(best2, cur);
}
long ans = best2;
if (k >= 2 && total > 0) {
    ans = best2 + (k - 2) * total;
}
```

Here too `k` is a `long`. In Java an `int` product that passes `2^31 - 1` wraps around without any error, so `(k - 2) * total` with 2 `int` values quietly prints a wrong number. With `k = 10^9` and `total = 30`, the true middle part is `29,999,999,940`, which no `int` can hold.

## Writing The Solution

If the 2 shapes of a piece are clear, the code is short. Sanity checks first:

- Is `k = 1` handled with Kadane on 1 copy only?
- For `k ≥ 2`, does Kadane walk exactly `2n` strips, reading `v[i % n]`?
- Does Kadane start its best at the smallest value and take at least 1 strip?
- Is the step "extend when `cur > 0`, else start fresh"?
- Are the `k - 2` middle copies added only when `total > 0`?
- Are `k`, `total`, `best2` and `ans` all 64-bit, so the product `(k - 2) * total` is 64-bit too?

**About the input size.** The pattern has up to `10^5` values, at most about 700 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number.

**About Python.** Python integers never overflow, so `(k - 2) * total` is exact without any care. The Kadane loop walks at most `2 · 10^5` strips, which takes well under a second. The reference starts its best at `v[0]` instead of a smallest value: any single strip is a valid piece, so the best is at least `v[0]`, and Kadane will find anything larger.

**About JavaScript.** A Number holds whole numbers exactly only up to `2^53`, about `9 · 10^15`. Kadane over 2 copies stays below `2 · 10^9`, so Numbers are fine there, but the final answer can reach `10^18`. So the last step uses `BigInt`: `BigInt(best2) + BigInt(k - 2) * BigInt(total)`.

**Test it against the brute force.** A stress test with `n ≤ 8`, `k ≤ 6` and values in `-9..9`, comparing with Kadane on the real roll, finds the "always add copies" bug as soon as a pattern has a negative total, and the "1 copy only" bug as soon as the best piece wraps. Add a mode with `k = 1` to catch the "always 2 copies" bug. It will not find the `int` overflow, because small `k` gives small answers; that needs a test with `k` near `10^9` on purpose, which is why the hidden tests have many.

[[code-tabs]]

The C++ and Java code match step by step: read the pattern and its total, run Kadane over `n` or `2n` strips, then add the middle copies when they help. The C version is the same program with `scanf` and `printf("%lld")`. JavaScript does the Kadane part with Numbers and only the last formula with `BigInt`.

## Testing / Reflection

Let's run the code on Sample 1. We watch Kadane walk 2 copies of the pattern, and then the formula add the middle copies.

[[visual:roll-dry-run]]

Over the 2 copies `2 -5 4 2 -5 4`, the best piece ending at each strip is `2, -3, 4, 6, 1, 5`, and the best so far becomes `6`. 1 copy is worth 1, so `6 + 2 · 1 = 8` is printed.

**Time complexity:** 1 pass to add up `total`, and 1 Kadane pass over at most `2n` strips, so O(n). For `n = 10^5` that is about `3 · 10^5` simple steps, against up to `10^14` for walking the roll.

**Space complexity:** O(n) for the pattern. The 2 copies are never stored; `i % n` reads them.

Interesting observations:

- **A repeated array is decided by 2 copies and 1 number.** Everything a piece can do is either inside 2 neighbouring copies or that plus some full copies, and full copies are all worth the same `total`.
- **The sign of `total` is the switch.** Positive: take every middle copy. Zero or negative: take none. There is nothing in between.
- **Kadane's rule did not change.** Extend while the piece so far is positive, else start fresh, and never start the best at 0. Only the array it walks is longer.
- **The answer grows much faster than the input.** `10^5` values of `10^4` give an answer of `10^18`. Large `k` is where 64 bits stop being optional.
- **When `total > 0` the best of 2 copies always crosses the border.** That is why `best2 + (k - 2) · total` is a real piece: the tail and the head of `best2` sit on both sides of the middle copies.

How we tested it:

- Kadane on the real roll (the brute force) checked every test with a small `n · k`.
- Patterns with good ends and a loss in the middle and a negative `total` catch adding copies when they hurt.
- Patterns with good ends and a small positive `total` catch Kadane on 1 copy only.
- The same patterns with `k = 1` catch running 2 copies when there is only 1.
- `k` near `10^9` with a positive `total`, and a pattern of `10^4` everywhere (the answer is `10^18`), catch an `int` product.
- Patterns where every value is negative, and every value is `-10^4`, catch the best started at 0.
- A pattern whose `total` is exactly 0 checks the `total > 0` test at its edge.
- `n = 10^5` with `k = 10^9` catches walking the roll: it would take more than a day.

Common mistakes:

- Adding `(k - 2) · total` even when `total ≤ 0`.
- Running Kadane on 1 copy only, so a piece never wraps from one copy into the next.
- Running Kadane on 2 copies when `k = 1`.
- Computing `(k - 2) * total` with 2 `int` values, so it overflows before it reaches the `long long`.
- Starting the best at 0.
- Building the roll, or walking it, strip by strip.

Related problems in this chapter: `circular-ring-best-sum` (a pattern whose end joins its start once, like a ring: the same "a piece may wrap" idea with exactly 1 copy), `strip-best-rectangle` (Kadane inside a 2D problem) and `best-stretch-min-length-k` (Kadane when the piece must have at least `k` elements).

Interview follow-ups:

- **Can you print where the best piece starts and ends?** Track where Kadane's current piece started, as a strip of the 2 copies. When `total > 0`, the piece starts at that strip in copy 1 and ends at the matching strip in copy `k` instead of copy 2.
- **What if there are many questions, each with its own `k`?** Compute `best1`, `best2` and `total` once. Each question is then O(1): `best1` for `k = 1`, else `best2 + max(0, k - 2) · total` when `total > 0`, else `best2`.
- **What if the roll is a closed loop, so the last strip of copy `k` touches the first strip of copy 1?** Then the roll is a ring of `k · n` strips. If `total > 0`, the whole roll is a candidate; otherwise use the ring version of Kadane: the larger of the plain best and `k · total` minus the worst piece.
- **What if the copies alternate: the pattern, then the pattern reversed?** Then 2 copies form 1 new pattern of `2n` strips that repeats `k / 2` times. Solve that, and handle an odd `k` with 1 extra copy at the end.
- **What if we want the smallest value of a piece instead?** Flip every sign, solve the same problem, and flip the answer back.

**Revision card:** `k = 1`: Kadane on `v`. `k ≥ 2`: Kadane on `v + v` gives `best2`; add `(k - 2) · total` only when `total > 0`. O(n). 64-bit everywhere, answer up to `10^18`. Never add copies that hurt, never stop at 1 copy, never use 2 copies when there is 1.

**When an array repeats many times, look at the border between 2 copies and ask what 1 full copy is worth; those 2 facts decide everything the other copies can do.**
