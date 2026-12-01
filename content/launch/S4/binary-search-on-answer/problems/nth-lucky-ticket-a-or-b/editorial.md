## Problem

**A ticket is lucky if its number is divisible by `a` or by `b`. For each of `q` rounds with its own `n`, `a` and `b`, print the `n`-th lucky ticket number.**

```
Input:
1
10 4 6

Output:
30
```

The lucky tickets are 4, 6, 8, 12, 16, 18, 20, 24, 28, 30, ... The tickets 12 and 24 are divisible by both 4 and 6, but each is still 1 ticket. Counting from the smallest, the 10th lucky ticket is 30.

## Understand The Problem

Let's not jump to code. The task looks like "list some numbers and pick 1", but the numbers are huge, and the trap is in how we count them. Let's break it down.

- **The tickets:** all positive whole numbers, 1, 2, 3, ..., with no end.
- **Lucky:** divisible by `a`, or by `b`, or by both. **A ticket divisible by both is 1 lucky ticket, not 2.** This is important.
- **The question:** sort the lucky tickets from small to large and give the `n`-th one.
- **The rounds:** `q` rounds, each with its own `n`, `a`, `b`. They do not affect each other, so each round is its own small problem.

So for 1 round we need a function `nth(n, a, b)`.

> **Note:** In an interview, ask "is a number divisible by both counted once or twice?" and "can `a` equal `b`?" The answers here are once, and yes. If both-divisible numbers were counted twice, the list would have repeats like `12, 12`, and the answer would change.

The shape of the solution, before we know it:

```
read q -> for each round: read n, a, b -> find the n-th lucky number -> print it
```

### Questions about the input

- How many rounds? **From 1 to 2 · 10^4.** So each round must be fast: we cannot spend even `10^6` steps on each.
- How big is `n`? **From 1 to 10^9.**
- How big are `a` and `b`? **From 1 to 10^9.** They can be equal, one can divide the other, and either can be 1.

### Questions about the output

- Is there always an answer? **Yes.** The multiples of `a` go on forever, and all of them are lucky.
- How big can the answer be? The multiples of the smaller number, `min(a, b)`, are all lucky, so the first `n` lucky tickets are found by the time we reach `n · min(a, b)`. That is up to `10^9 · 10^9 = 10^18`. **That needs 64 bits,** and it is close to their limit of about `9.2 · 10^18`, so every step of the arithmetic needs care.

**Why does the number of rounds matter so much?** A single round could almost afford a slow method: `10^9` simple steps take about a second in C++. But with `2 · 10^4` rounds, even `10^5` steps per round would add up to `2 · 10^9`. So the real budget is a few hundred steps per round, and that rules out anything that grows with `n`. This is a good habit: divide the time limit by the number of queries before choosing a method.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few rounds by hand first.

**Example 1:** Sample 1, `n = 10`, `a = 4`, `b = 6` → `30`.

**Why this example?** The 2 lists overlap at 12 and 24, the multiples of `lcm(4, 6) = 12`. It shows that the lucky tickets are not evenly spaced: the gaps are 2, 2, 4, 4, 2, 2, 4, 4, 2. It is small enough to list by hand.

**Example 2:** `n = 7`, `a = b = 2` → `14`.

**Why this example?** When `a = b` every lucky ticket is on both lists. The answer is just `n · a`. A count that adds the 2 lists and forgets the overlap would count every even number twice.

**Example 3:** `n = 6`, `a = 3`, `b = 9` → `18`.

**Why this example?** Every multiple of 9 is also a multiple of 3, so `b` adds nothing. The lucky tickets are 3, 6, 9, 12, 15, 18. Here `lcm(3, 9) = 9 = b`.

**Example 4:** `n = 7`, `a = 10^9`, `b = 999999999` → `3999999996`.

**Why this example?** The numbers are huge and the answer passes `2^31 - 1`. The 2 lists alternate: 999999999, 1000000000, 1999999998, 2000000000, ... A program that keeps anything in a 32-bit `int` fails here.

Let's start from ticket 1 and walk Example 1 by hand. Mark each ticket that is divisible by 4 or by 6, and keep a count:

- 1, 2, 3: not lucky. Count 0.
- 4: divisible by 4. **Count 1.**
- 5: no. 6: divisible by 6. **Count 2.**
- 7: no. 8: by 4. **Count 3.**
- 9, 10, 11: no. 12: by 4 and by 6, 1 ticket. **Count 4.**
- 16: **5.** 18: **6.** 20: **7.** 24 (both): **8.** 28: **9.** 30: **10.**

The 10th lucky ticket is 30. Now look at the count after each ticket, written as a function `count(x)` = the number of lucky tickets among 1 to `x`:

| x | 4 | 6 | 8 | 12 | 16 | 18 | 20 | 24 | 28 | 30 |
|---|---|---|---|---|---|---|---|---|---|---|
| count(x) | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |

Between the lucky tickets the count stays flat: `count(29) = 9`, `count(30) = 10`.

Observations:

- **`count(x)` has a formula.** Among 1 to `x` there are `x / a` multiples of `a` (integer division) and `x / b` multiples of `b`. A ticket divisible by both was counted in both, and those tickets are exactly the multiples of `lcm(a, b)`. So `count(x) = x / a + x / b - x / lcm(a, b)`. This is **inclusion-exclusion**: add the 2 groups, subtract what they share. Check: `count(30) = 7 + 5 - 2 = 10`.
- **`count` never goes down.** Going from `x - 1` to `x` adds 1 if `x` is lucky and 0 if not.
- **The `n`-th lucky ticket is the first `x` with `count(x) ≥ n`.** Before it, the count is at most `n - 1`; at it, the count becomes `n`.
- **Computing `count` costs O(1).** 3 divisions and 2 additions, whatever the size of `x`.

**Why the pattern repeats every `lcm(a, b)` tickets.** Whether a ticket `x` is lucky depends only on `x % a` and `x % b`. Both of these repeat when `x` grows by a common multiple of `a` and `b`, and the smallest such step is `lcm(a, b)`. For 4 and 6 that is 12: the block 1 to 12 has the lucky tickets 4, 6, 8, 12, the block 13 to 24 has 16, 18, 20, 24, and so on, each block a copy of the first shifted by 12. Each block holds `12 / 4 + 12 / 6 - 1 = 4` lucky tickets: the multiples of 4, plus the multiples of 6, minus the 1 ticket at the end of the block that is on both lists. This is the same inclusion-exclusion as the formula for `count(x)`, written for 1 block.

**A wrong turn first.** The first try at counting is often `x / a + x / b`: "multiples of `a` plus multiples of `b`". On Example 1, `24 / 4 + 24 / 6 = 6 + 4 = 10`, so this count says 24 already holds 10 lucky tickets, and the search answers 24. **But this gives the wrong answer!** 12 and 24 were counted twice; the true count at 24 is `10 - 2 = 8`. **Lesson: when 2 groups can overlap, add them and subtract the overlap. For "divisible by `a`" and "divisible by `b`", the overlap is "divisible by `lcm(a, b)`", not by `a · b`.** (For `a = 4`, `b = 6` the overlap is every 12, while `a · b = 24` would miss 12.)

**A second wrong turn.** On average, a stretch of length `L` holds about `L · (1/a + 1/b - 1/lcm)` lucky tickets. For 4 and 6 that density is `1/4 + 1/6 - 1/12 = 1/3`. So a formula suggests itself: "the `n`-th lucky ticket is about `n / density = 3n`". For `n = 10` that gives 30, correct. For `n = 3` it gives 9. **But this gives the wrong answer!** The 3rd lucky ticket is 8. The tickets are not evenly spaced, so the density says where the answer is roughly, not exactly. **Lesson: an estimate is a good way to pick `lo` and `hi`, and a bad way to pick the answer. When an exact count is easy, search with it.**

### Brute force

The plain way walks the 2 lists of multiples in order, like merging 2 sorted lists:

```
x = a, y = b
repeat n times:
    cur = min(x, y)
    if x == cur: x += a
    if y == cur: y += b      # a number on both lists moves both, so it counts once
print cur
```

It is clearly correct: it produces the lucky tickets in increasing order, without repeats, and stops at the `n`-th.

How slow is it? It takes `n` steps per round. With `n = 10^9` that is `10^9` steps for 1 round, about a second in C++ on its own. With `2 · 10^4` rounds it would be `2 · 10^13` steps. Walking ticket by ticket (checking `x % a` and `x % b` for every `x`) is even slower, up to `10^18` steps.

Where is the waste? We produce all `n` lucky tickets only to throw away the first `n - 1`. But we can count the lucky tickets up to any `x` in O(1) with the formula. When a count is cheap and never goes down, binary search on the answer finds the first `x` with a big enough count.

### Optimal

We binary search on the answer.

**The decision question.** "Are there at least `n` lucky tickets among 1 to `x`?" That is `count(x) ≥ n`. The answer is the smallest `x` for which it is true.

**Why it is monotone.** In plain words: if the tickets 1 to `x` already hold `n` lucky ones, then the tickets 1 to `x + 1` hold all of those and maybe 1 more, so they hold at least `n` too. So the question is false, false, ..., false, true, true, ..., and we want the first true.

**Why the first true is the answer.** Let `x` be the first true. Then `count(x - 1) < n ≤ count(x)`. The count goes up by at most 1 per ticket, so `count(x - 1) = n - 1` and `count(x) = n`. The count went up at `x`, so `x` is lucky, and it is the `n`-th lucky ticket. We never need to check separately that the answer is lucky.

**The check in O(1).**

```
count(x) = x / a + x / b - x / lcm(a, b)
lcm(a, b) = a / gcd(a, b) * b
```

The `gcd` comes from Euclid's method, `gcd(x, y) = gcd(y, x % y)`, a few dozen steps at most. We compute `lcm` once per round, before the search.

**Choosing lo and hi.**

- `lo = 1`: the smallest ticket.
- `hi = n · min(a, b)`: the numbers `min(a, b), 2 · min(a, b), ..., n · min(a, b)` are `n` different lucky tickets, all at most `hi`. So `count(hi) ≥ n`, and the answer is never above `hi`.

`hi` can be `10^18`, and the first true is at most `hi`, so `ans` can start at `hi`.

**About overflow.** 3 places need care.

1. `hi = n · min(a, b)` is up to `10^18`. It fits in a signed 64-bit number, whose limit is about `9.2 · 10^18`, but not in 32 bits.
2. `lcm`: write `a / gcd(a, b) * b`, dividing first. Here `a · b` is at most `10^18` and would just fit, but dividing first is the habit that keeps working when the limits grow. And in Java, if `a` and `b` are `int`, then `a / g * b` is computed in `int` and wraps around before it is stored in a `long`.
3. `mid`: `lo + hi` can be about `2 · 10^18`. That still fits, but `mid = lo + (hi - lo) / 2` never even forms the sum, so we write it that way.

The counts themselves are safe: `x / a` is at most `x`, and `count(x) ≤ x ≤ 10^18`.

Let's see Euclid's method on Example 1: `gcd(4, 6) = gcd(6, 4 % 6) = gcd(6, 4) = gcd(4, 6 % 4) = gcd(4, 2) = gcd(2, 4 % 2) = gcd(2, 0) = 2`. So `lcm = 4 / 2 * 6 = 12`. And on Example 4: `gcd(10^9, 999999999) = 1`, because 2 numbers next to each other never share a factor, so `lcm = 10^9 · 999999999 = 999999999000000000`, almost `10^18`. Then `count(3999999996) = 3 + 4 - 0 = 7` and `count(3999999995) = 3 + 3 - 0 = 6`, so the 7th lucky ticket is 3999999996, exactly as the list said.

**What an `int` `lcm` does.** Take `a = 99991` and `b = 99989`. They are coprime, so `lcm = a · b = 9998000099`, about `10^10`. In 32-bit `int` arithmetic that product wraps around to `1408065507`. The program now believes that tickets like 1408065507 are on both lists, subtracts them, and its count is too small from there on. For small `n` the answer is below the fake `lcm` and nothing shows; for `n = 10^9` the answer is about `5 · 10^13`, the fake `lcm` subtracts about 35500 tickets instead of about 5000, and the answer comes out far too large. That is why the tests have such rounds.

**The search,** with the module's template, "first true":

```
lo = 1, hi = n * min(a, b), ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if count(mid) >= n: ans = mid, hi = mid - 1
    else:               lo = mid + 1
print ans
```

**C++.**

```cpp
long long gcd_ll(long long x, long long y) {
    while (y) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

long long lc = a / gcd_ll(a, b) * b;
long long lo = 1, hi = n * min(a, b), ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    long long c = mid / a + mid / b - mid / lc;
    if (c >= n) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static long gcd(long x, long y) {
    while (y != 0) {
        long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

long lc = a / gcd(a, b) * b;
long lo = 1, hi = n * Math.min(a, b), ans = hi;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    long c = mid / a + mid / b - mid / lc;
    if (c >= n) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

Here `n`, `a` and `b` are already `long long` / `long`. In C++ the function is called `gcd_ll`, because `gcd` is also the name of a standard function (`std::gcd`), and with `using namespace std` a function of our own with that name can clash with it.

Let's run the search on Example 1: `n = 10`, `a = 4`, `b = 6`, `lcm = 12`, so `lo = 1`, `hi = 40`.

| lo | hi | mid | count(mid) | ≥ 10? | next |
|---|---|---|---|---|---|
| 1 | 40 | 20 | 5 + 3 - 1 = 7 | no | lo = 21 |
| 21 | 40 | 30 | 7 + 5 - 2 = 10 | yes | ans = 30, hi = 29 |
| 21 | 29 | 25 | 6 + 4 - 2 = 8 | no | lo = 26 |
| 26 | 29 | 27 | 6 + 4 - 2 = 8 | no | lo = 28 |
| 28 | 29 | 28 | 7 + 4 - 2 = 9 | no | lo = 29 |
| 29 | 29 | 29 | 7 + 4 - 2 = 9 | no | lo = 30 |

Now `lo = 30 > hi = 29`, and `ans = 30`. Notice that the search never needed to know that 30 is lucky: it only counted.

**Complexity boxes.** The brute force is O(n) per round. Better? An O(1) formula would need the exact position of the answer inside the repeating pattern of length `lcm`, and that pattern can be `10^18` long. O(log) means binary search, and we have a monotone count. So the cost is **log(range) × check**: `log2(10^18) ≈ 60` steps, each O(1), per round.

> **Note:** This problem has the cheapest check in the chapter, O(1), so the search costs only about 60 steps per round. Many "k-th smallest" problems look like this: when you can count how many values are at most `x`, the `k`-th value is the first `x` whose count reaches `k`. A half-open loop (`while (lo < hi)`) would also work here, but we keep the module's closed template so all the problems read the same.

## Writing The Solution

If the count formula and the table are clear, the code is short. Sanity checks first:

- Is the count `x / a + x / b - x / lcm`, with the minus?
- Is `lcm` computed as `a / gcd * b`, in 64 bits?
- Is `hi = n · min(a, b)`, in 64 bits, not a fixed `INT_MAX` or `2 · 10^9`?
- Is the comparison `count(mid) >= n`, with `>=`, so the first true is the `n`-th lucky ticket and not the one after it?
- Is `lcm` computed once per round, before the loop?
- Are the `q` answers collected in 1 output string?

**About `>=` versus `>`.** With `count(mid) > n`, the first true would be the first `x` holding `n + 1` lucky tickets: the `(n + 1)`-th lucky ticket. On Example 1 that prints 32 (the 11th lucky ticket) instead of 30.

**About JavaScript.** Its numbers are 64-bit floats, exact only up to `2^53 ≈ 9 · 10^15`. Our answers reach `10^18`, so the JavaScript version uses `BigInt` everywhere: `BigInt(token)`, `2n`, and `/` on `BigInt` values is integer division.

**About C.** C has no built-in `gcd`, so it gets the same small loop. Read `n`, `a` and `b` with `%lld` into `long long`, even though each fits in an `int`: then `n * min(a, b)` and `a / g * b` are computed in 64 bits without any cast. A cast placed after the multiplication, like `(long long)(a * b)`, comes too late, because the product has already wrapped.

**Test it against the brute force.** A loop over random rounds with `n` up to a few thousand and `a`, `b` up to a few hundred, comparing with the merge walk, finds the missing overlap at once. Small values never overflow, so the `int` `lcm` and a small fixed `hi` need tests with big values on purpose, like Sample 3.

[[code-tabs]]

C++, Java and C share the same steps per round: read 3 numbers, compute `gcd` and `lcm`, run the closed binary search, store the answer. Python's integers are unbounded, so nothing can overflow there, but the formula and the bounds are the same. Each round takes about 60 steps, so `2 · 10^4` rounds take about `1.2 · 10^6` steps.

## Testing / Reflection

Let's run the code on Sample 1. We watch `lo`, `hi`, the probe `mid`, its count `c` and the answer so far.

[[visual:lucky-ticket-dry-run]]

The probes are 20, 30, 25, 27, 28 and 29. Only 30 holds 10 lucky tickets, and every probe below 30 holds 9 or fewer, so the answer is 30.

**Time complexity:** O(log(n · min(a, b))) per round for the search, plus O(log min(a, b)) for the `gcd`, so O(q · log(10^18)) in all, about `2 · 10^4 · 60 = 1.2 · 10^6` simple steps. That time complexity does not depend on how large `n` is, only on the number of its digits.

**Space complexity:** O(1) per round, apart from the output.

Interesting observations:

- **Counting is easier than listing.** Listing the lucky tickets costs O(n); counting them up to `x` costs O(1).
- **The `k`-th smallest is the first `x` whose count reaches `k`.** This turns "find the `k`-th" into "binary search on a count", a pattern that comes back in many problems.
- **Inclusion-exclusion fixes double counting.** Add the groups, subtract the overlap, and the overlap of "multiple of `a`" and "multiple of `b`" is "multiple of `lcm(a, b)`".
- **The first true is automatically lucky.** The count only rises at lucky tickets, so the search cannot land between them.
- **The cost does not grow with `n`.** `n = 5` and `n = 10^9` both take about 60 steps, because binary search only cares about the size of the range in bits.
- **hi comes from 1 simple witness.** The multiples of `min(a, b)` alone give `n` lucky tickets by `n · min(a, b)`.

How we tested it:

- The brute force (the merge walk) checks every small round.
- Rounds with `a = b`, with `b` a multiple of `a`, and with small coprime pairs catch a missing `- x / lcm`.
- Rounds with `a`, `b` near `10^5` and coprime make `lcm` about `10^10` and catch an `int` `lcm`.
- Rounds with `n = 10^9` and `a`, `b` near `10^9` make answers near `10^18` and catch `hi = INT_MAX`.
- Rounds with `a = 1` or `b = 1` check that every ticket is lucky and the answer is `n`.
- 200 rounds with `n = 10^9` catch the merge walk, which needs `10^9` steps for each.

Common mistakes:

- Forgetting to subtract `x / lcm(a, b)`.
- Subtracting `x / (a · b)` instead of `x / lcm(a, b)`.
- Computing `lcm` in 32 bits, or as `a * b / gcd` in a language where `a * b` can overflow.
- Using a fixed `hi` like `INT_MAX` or `2 · 10^9`.
- Using `count(mid) > n`, which finds the `(n + 1)`-th lucky ticket.
- Plain numbers in JavaScript, which lose precision above `2^53`.
- Computing `lcm` inside the loop for every probe: still correct, but it repeats the same `gcd` about 60 times per round for nothing.

Related problems in this chapter: `kth-in-times-table` (the `k`-th smallest in a multiplication table, by counting the values at most `x` row by row), `ladoo-batch-by-time` (the smallest time when machines have made enough batches, a sum of `x / t[i]` terms) and `kth-cheapest-combo-meal` (the `k`-th smallest pair sum, by counting pairs at most `x`).

Interview follow-ups:

- **What if there are 3 numbers, `a`, `b` and `c`?** Inclusion-exclusion grows to 7 terms: add the 3 singles, subtract the 3 pairwise `lcm`s, add back `lcm(a, b, c)`. Watch the `lcm`s: they can pass 64 bits, so cap them at something above `hi`.
- **What if a ticket is lucky when divisible by exactly 1 of `a` and `b`?** Then the count is `x / a + x / b - 2 · x / lcm(a, b)`. It still never goes down, so the same search works.
- **What if we want the `n`-th ticket that is not divisible by `a`?** The count is `x - x / a`. Binary search works again; there is also a direct formula, which is a nice check.
- **Can it be done in O(1) per round?** Inside each block of `lcm(a, b)` tickets there are `m = lcm / a + lcm / b - 1` lucky ones, so the `n`-th is in block `(n - 1) / m`. Finding its place inside the block is again a search, unless `lcm` is small enough to list the block once.
- **Why not `hi = n · max(a, b)` or `hi = 10^18`?** Both are valid, because each is at least `n · min(a, b)`. They only cost a few more steps. But `hi = n` is wrong unless `a = 1` or `b = 1`: the `n`-th lucky ticket is at least `n`, and usually much more.
- **What if `a` and `b` stay the same and only `n` changes in every round?** Compute `lcm` once, and the search per round is still about 60 steps; nothing else can be shared between rounds.

**Revision card:** decision "are there at least `n` lucky tickets in 1 to `x`?"; `count(x) = x / a + x / b - x / lcm(a, b)` never goes down; first true; lo = 1, hi = `n · min(a, b)`; `lcm = a / gcd · b`; all 64-bit; about 60 steps per round.

**When you need the `k`-th smallest of a set that is too big to list, look for a cheap way to count how many members are at most `x`, and let binary search find where the count reaches `k`.**
