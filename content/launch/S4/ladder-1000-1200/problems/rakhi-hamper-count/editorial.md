## Problem

**Every hamper needs `a[i]` units of each of `n` items. The godown has `b[i]` units of item `i`, and the shop may buy up to `k` extra units in total, split among the items in any way. Print the largest number of complete hampers.**

```
Input:
3 60
3 5 2
40 22 9

Output:
13
```

13 hampers need `3 · 13 = 39` rakhis, `5 · 13 = 65` sweet boxes and `2 · 13 = 26` diyas. The godown has 40, 22 and 9, so the shop must buy `0 + 43 + 17 = 60` units, which is exactly `k`. 14 hampers would need `42` rakhis, 2 more than the 40 in stock, plus 48 sweet boxes and 19 diyas: `2 + 48 + 19 = 69` units, more than 60. So 13 is the answer.

## Understand The Problem

This is a ladder problem, so the statement tells a story and leaves the method to us. Let's make the rules precise first.

A **hamper** is a fixed recipe: `a[1]` units of item 1, `a[2]` units of item 2, and so on. Every hamper uses the same recipe. To pack `x` hampers, the shop needs `a[i] · x` units of item `i`. It has `b[i]` of them. If `a[i] · x ≤ b[i]`, item `i` is fine. If not, item `i` is **short** by `a[i] · x - b[i]` units, and those units must be bought.

The `k` extra units are a **shared budget**. The shop may spend them on any items, in any split. But a unit of 1 item cannot stand in for another: spare rakhis do not fill a missing sweet box. So `x` hampers are possible exactly when

```
short(x) = sum over i of max(0, a[i] · x - b[i])  <=  k
```

The question is: **what is the largest `x` with `short(x) ≤ k`?**

The details that decide the output:

- **`k` can be 0.** Then only the godown counts, and the answer is the smallest `b[i] / a[i]` (rounded down).
- **The godown can be empty.** With every `b[i] = 0`, each hamper costs `a[1] + ... + a[n]` bought units.
- **The answer can be 0.** If even 1 hamper is out of reach.
- **The answer can be large.** With `a[i] = 1`, `b[i] = 10^9` and `k = 10^9`, the shop can pack `2 · 10^9` hampers. That is more than `10^9`, a bound people like to use "because every value is at most `10^9`".

The shape of the solution, before we know it:

```
read n, k, a, b -> find the largest x with short(x) <= k -> print x
```

> **Note:** When a story says "you may spend up to `k` of something anywhere", write down the total cost of a target `x` as a sum. If that sum only grows as `x` grows, the largest `x` within the budget can be searched instead of built.

### Questions about the input

- How many items? **From 1 to 10^5.**
- How big are the amounts? **`a[i]` from 1 to `10^9`, `b[i]` from 0 to `10^9`, `k` from 0 to `10^9`.**
- Can `a[i]` be 0? **No.** Every hamper needs at least 1 unit of every item, so we can divide by `a[i]` safely.
- How big can `a[i] · x` get? **It depends on how far `x` may go.** If we only try `x ≤ (b[i] + k) / a[i]`, then `a[i] · x ≤ b[i] + k ≤ 2 · 10^9`. If we try `x` up to `2 · 10^9` for every item, `a[i] · x` can reach `2 · 10^18`, close to the 64-bit limit of about `9.2 · 10^18`.

### Questions about the output

- What is printed? **1 integer, the largest number of complete hampers.**
- Can it be 0? **Yes.**
- Can several splits of `k` give the same count? **Yes, but only the count is printed.**

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `a = 3 5 2`, `b = 40 22 9`, `k = 60` → `13`.

**Why this example?** The 3 items run out at different speeds. Rakhis are plentiful, sweets and diyas are short, and the answer uses the budget exactly, which tests `≤` against `<`.

**Example 2:** `a = 4 7`, `b = 40 7`, `k = 0` → `1`.

**Why this example?** Nothing can be bought. The rakhis alone would allow 10 hampers, the sweets only 1. A shortcut that pools all units, `(40 + 7) / (4 + 7) = 4`, is wrong here, because spare rakhis cannot become sweets.

**Example 3:** `a = 1 2`, `b = 0 0`, `k = 7` → `2`.

**Why this example?** The godown is empty, so every unit is bought. Each hamper costs `1 + 2 = 3` units, and 7 units are enough for 2 hampers (6 units) but not 3 (9 units). It checks that the answer is rounded down and that `lo` can start at 0.

Let's start from index 0 on Example 1 and compute `short(x)` for growing `x`:

- `x = 4`: needs `12, 20, 8`. Stock `40, 22, 9`. Short: `0 + 0 + 0 = 0`.
- `x = 5`: needs `15, 25, 10`. Short: `0 + 3 + 1 = 4`.
- `x = 10`: needs `30, 50, 20`. Short: `0 + 28 + 11 = 39`.
- `x = 13`: needs `39, 65, 26`. Short: `0 + 43 + 17 = 60`.
- `x = 14`: needs `42, 70, 28`. Short: `2 + 48 + 19 = 69`.

Observations:

- **`short(x)` never goes down as `x` grows.** Each term `max(0, a[i] · x - b[i])` grows or stays 0 when `x` grows.
- **So the possible `x` form a block `0, 1, ..., answer`.** If 13 hampers are possible, then 12 are possible too (they need fewer units of everything). If 14 are impossible, so is 15.
- **Checking 1 value of `x` costs O(n).** Just add up the `n` shortfalls.
- **There are natural bounds.** Without buying anything, the shop can pack `min(b[i] / a[i])` hampers, so that many is always possible. And even if all `k` units went to item `i`, it could not pack more than `(b[i] + k) / a[i]` hampers; that holds for every item, so the answer is at most `min((b[i] + k) / a[i])`.

Before we write any code, let's read the statement once more as a ladder problem and ask which words point to which tool:

- **"The largest number of complete hampers"** asks for the largest value of something. That alone could be a formula, a greedy rule or a search.
- **"Up to `k` more units in total, split in any way"** says that for a fixed target the best use of the budget is obvious: buy exactly what is missing for each item. So "is this target possible?" is easy, while "what is the best target?" is not obvious.
- **"A unit of one item can never be used in place of another"** rules out any formula that adds the items together. Every item must be checked on its own.
- **The limits, `10^9` everywhere,** rule out trying targets 1 by 1.

"Easy to check 1 target, hard to find the best one, and the checks are monotone" is the fingerprint of a binary search on the answer. When you see it, stop looking for a clever formula and write the check.

On Example 1 the bounds are `lo = min(40 / 3, 22 / 5, 9 / 2) = min(13, 4, 4) = 4` and `hi = min(100 / 3, 82 / 5, 69 / 2) = min(33, 16, 34) = 16`. The answer 13 is inside.

### Brute force

The plain way tries `x = 1, 2, 3, ...` and stops at the first one that does not fit:

```
x = 0
while short(x + 1) <= k:
    x = x + 1
print x
```

This is clearly correct, and it is our `brute.py`. How slow is it? It does `answer + 1` checks of O(n) each. The answer can be up to `2 · 10^9`. Even a modest case, 60000 items with `a[i]` from 1 to 3 and a full godown, has an answer of about `1.7 · 10^8`, so the brute force does about `10^13` steps. Our C++ version runs for more than 8 seconds on such tests and is still nowhere near done. It is only a checker for tests with small answers.

### Optimal

The observations say exactly what we need for a **binary search on the answer**:

1. A yes/no question: "is `short(x) ≤ k`?"
2. It is **monotone**: yes for every `x` up to the answer, no above it.
3. It can be checked in O(n).
4. We know a range `[lo, hi]` that contains the answer, and `lo` is surely a yes.

The closed template with an answer variable:

```
lo = min(b[i] / a[i]), hi = min((b[i] + k) / a[i]), ans = lo
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if short(mid) <= k: ans = mid, lo = mid + 1   // mid hampers fit; try more
    else: hi = mid - 1                            // too many; try fewer
print ans
```

And the check, written so that it can never overflow:

```
can_pack(x):
    need = 0
    for i = 1 to n:
        want = a[i] * x
        if want > b[i]:
            need = need + (want - b[i])
            if need > k: return false     // stop early
    return true
```

Let's walk Example 1 with `lo = 4`, `hi = 16`, `ans = 4`:

- `mid = 4 + 12 / 2 = 10`. `short(10) = 39 ≤ 60`. Yes: `ans = 10`, range `11..16`.
- `mid = 11 + 5 / 2 = 13`. `short(13) = 60 ≤ 60`. Yes: `ans = 13`, range `14..16`.
- `mid = 14 + 2 / 2 = 15`. Needs `45, 75, 30`: short `5 + 53 + 21 = 79 > 60`. No: range `14..14`.
- `mid = 14`. `short(14) = 69 > 60`. No: range `14..13`, empty.

We print 13 after 4 checks. On the largest inputs the range is at most about `2 · 10^9` wide, so the loop runs at most about 31 times, each time O(n).

Example 3 shows the other end. The godown is empty, `a = 1 2` and `k = 7`. The bounds are `lo = min(0 / 1, 0 / 2) = 0` and `hi = min(7 / 1, 7 / 2) = min(7, 3) = 3`, and `ans = 0`.

- `mid = 0 + 3 / 2 = 1`. 1 hamper needs 1 and 2 units, all bought: `short(1) = 3 ≤ 7`. Yes: `ans = 1`, range `2..3`.
- `mid = 2 + 1 / 2 = 2`. `short(2) = 2 + 4 = 6 ≤ 7`. Yes: `ans = 2`, range `3..3`.
- `mid = 3`. `short(3) = 3 + 6 = 9 > 7`. No: range `3..2`, empty.

We print 2. Notice that `hi = 3` came from the second item: even with all 7 units spent on it, only 3 hampers' worth of that item (6 units) can be bought. The bound is already tight here; the search only had to decide between 0 and 3.

Let's also see the early stop at work. In the check for `x = 15`, the running total after item 1 is 5, after item 2 it is 58, and after item 3 it is 79. At that moment it passes 60, and we return "no" without looking at any further items. With 10^5 items and a large guess, this usually stops after a handful of items.

**Why are the bounds right?** `lo`: with `x = min(b[i] / a[i])`, every item has `a[i] · x ≤ b[i]`, so nothing is short and `short(x) = 0 ≤ k`. So `lo` is a real yes, and starting `ans = lo` is safe. `hi`: if `x` hampers are possible, then item `i` alone needs `a[i] · x - b[i] ≤ short(x) ≤ k` bought units, so `a[i] · x ≤ b[i] + k`, so `x ≤ (b[i] + k) / a[i]` for every `i`. So the answer is at most `hi`.

**Do we really need such tight bounds?** For correctness, no: any `lo` that is surely possible and any `hi` that is surely at least the answer will do. `lo = 0` and `hi = 2 · 10^9` also work, because every answer lies in that range. The tight bounds help in 2 ways. They shorten the search: on Example 1 the range `4..16` has 13 values and needs 4 checks, while `0..2 · 10^9` would need about 31. And they keep every product `a[i] · x` at most `b[i] + k ≤ 2 · 10^9`, so even a check without the early stop could not overflow. Computing them costs 1 extra pass over the items, which is nothing next to 31 checks. In a contest, if you are unsure about a bound, choose the safe loose one and protect the check with the early stop; if you can derive a tight one in a minute, take it.

**Why is the search correct?** The check answers "yes" exactly for `x ≤ answer`, because `short` is monotone. The closed template keeps `ans` as the largest yes seen, moves right after a yes and left after a no, and stops when the range is empty. At that moment every `x ≤ ans` has been shown possible (directly or by monotonicity) and every `x > ans` impossible, so `ans` is the answer.

Now the tempting wrong turns.

The first is to pool everything. "There are `40 + 22 + 9 = 71` units in the godown and 60 more to buy, so 131 units; a hamper uses `3 + 5 + 2 = 10`; so 13 hampers." On Example 1 that happens to give 13. **But this gives the wrong answer!** On Example 2 it says `47 / 11 = 4`, while the sweets allow only 1 hamper. The pooled formula pretends that 1 rakhi can replace 1 sweet box. The statement says it cannot. The lesson: when items are not interchangeable, the binding item decides, and you must check each item on its own.

The second is the upper bound. Many learners write `hi = 10^9` "because every number in the input is at most `10^9`". But the answer is a **count of hampers**, not an input value, and it can be `b[i] + k` when `a[i] = 1`: up to `2 · 10^9`. On the test with `a = 1`, `b = 10^9`, `k = 10^9`, such a search prints `10^9`. The lesson: derive `hi` from the problem, here `(b[i] + k) / a[i]`, or at least from "how large can the answer be?", never from the size of the input numbers.

The third is overflow in the check. Suppose you fix the bound by writing `hi = 2 · 10^9` for everyone, and compute `need` by adding every term before comparing with `k`. For a guess near `10^9` and `a[i] = 10^9`, one term is about `10^18`. 10 such items already pass `9.2 · 10^18`, the largest 64-bit value. In Java the sum silently wraps around to a negative number, which is `≤ k`, so an impossible guess looks possible, and the answer comes out huge and wrong. In C++ signed overflow is undefined behaviour, so anything can happen. 2 cures, and our code uses both: the tight `hi = min((b[i] + k) / a[i])` keeps every `a[i] · x` at most `2 · 10^9`, and the early stop `if (need > k) return false` keeps the sum below `k + 2 · 10^9`. Either one alone is enough; together they make the check safe even if you later change the bounds.

> **Note:** In a feasibility check that adds costs and compares with a budget, return as soon as the running total passes the budget. It is faster, and it is the simplest protection against overflow: the total never gets far above the budget.

There is also a tempting greedy that is not wrong but is the brute force in disguise: "pack 1 hamper at a time; when an item runs out, buy 1 more unit of it; stop when the budget is gone". It gives the right answer, because it buys exactly the shortfall of each item, but it moves 1 hamper per step, so it is just as slow as trying `x = 1, 2, 3, ...`. A good way to spot this: if your loop's number of rounds equals the answer, and the answer can be `10^9`, the idea is too slow even if every round is O(1).

A fourth, smaller trap is `<` instead of `≤`. Example 1 spends exactly `k = 60` units for 13 hampers. With `short(x) < k`, the search would reject 13 and print 12. The statement says "up to `k`", so spending all of it is allowed.

**C++: the check with an early stop, and the closed search.**

```cpp
bool can_pack(long long x) {
    long long need = 0;
    for (int i = 0; i < n; i++) {
        long long want = a[i] * x;
        if (want > b[i]) {
            need += want - b[i];
            if (need > k) return false;
        }
    }
    return true;
}

long long lo = LLONG_MAX, hi = LLONG_MAX;
for (int i = 0; i < n; i++) {
    lo = min(lo, b[i] / a[i]);
    hi = min(hi, (b[i] + k) / a[i]);
}
long long ans = lo;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (can_pack(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
cout << ans << "\n";
```

`a`, `b` and `k` are `long long`, so `a[i] * x` and `b[i] + k` are computed in 64 bits. If `a` were a `vector<int>` and `x` an `int`, `a[i] * x` would be an `int` product and overflow before it is stored, the stage's "`(long) a * b` placement" mistake.

**Java: the same.**

```java
static boolean canPack(long x) {
    long need = 0;
    for (int i = 0; i < n; i++) {
        long want = a[i] * x;
        if (want > b[i]) {
            need += want - b[i];
            if (need > k) return false;
        }
    }
    return true;
}

long lo = Long.MAX_VALUE, hi = Long.MAX_VALUE;
for (int i = 0; i < n; i++) {
    lo = Math.min(lo, b[i] / a[i]);
    hi = Math.min(hi, (b[i] + k) / a[i]);
}
long ans = lo;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (canPack(mid)) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
System.out.println(ans);
```

`a` and `b` are `long[]` and `k` is a `long`, read with `in.nextLong()`. All divisions here are of non-negative numbers, so rounding toward 0 and rounding down are the same thing.

## Writing The Solution

If the check and the bounds are clear, the code is short. Sanity checks first:

- Is the check `need ≤ k` (spending exactly `k` is allowed)?
- Does the check add only **positive** shortfalls (`want > b[i]`), never the spare units of a rich item?
- Does it stop as soon as `need > k`?
- Are `a`, `b`, `k`, `x` and `need` all 64-bit?
- Is `lo = min(b[i] / a[i])` and `ans = lo`, so that an answer of 0 or of `lo` is handled?
- Is `hi = min((b[i] + k) / a[i])`, not `10^9`?

[[code-tabs]]

All 5 programs compute the 2 bounds in 1 pass, then run the closed search with the early-stop check. The Python version builds the shortfalls with `map(sub, map(mul, a, repeat(x, n)), b)` and adds only the positive ones; Python integers never overflow, so it needs no early stop, and the built-in tools keep about 31 passes over `10^5` items fast. In JavaScript every number here stays below about `3 · 10^9` (each product is at most `b[i] + k`, and the sum stops just past `k`), far inside the exact range 2^53.

## Testing / Reflection

Let's run the code on Sample 1 and watch the range shrink.

[[visual:hamper-search-dry-run]]

The range starts as `4..16`. 10 and 13 hampers fit (13 uses all 60 bought units), 15 and 14 do not. After 4 checks the range is empty and the answer is 13.

**Time complexity:** O(n log V), where `V = hi - lo` is at most about `2 · 10^9`. That is about 31 checks of at most `10^5` items, about 3 · 10^6 steps. The brute force needs `answer · n`, which can be beyond 10^13.

**Space complexity:** O(n) for the 2 lists.

Interesting observations:

- **"Largest count within a budget" is a classic search on the answer.** The cost of `x` is a sum that only grows with `x`.
- **The binding item decides,** not the total stock. That is why pooling is wrong.
- **Bounds come from the story.** `lo` is what the godown alone gives; `hi` is what each item could give with the whole budget.
- **Early exit is a speed trick and a safety trick at once.** It turns the check from "always n steps" into "stop when the budget breaks", and it caps the running sum.
- **The answer can be bigger than every input number.** `2 · 10^9` from inputs of at most `10^9`.
- **The check is itself a tiny greedy.** For a fixed `x`, there is nothing to choose: every missing unit must be bought, and no spare unit helps. Many search-on-the-answer problems look like this: the hard choice is the target, and once the target is fixed the best action is forced.

How we tested it:

- The brute force, trying 1, 2, 3, ... hampers, checked every test with a small answer.
- Tests where 1 item is empty or nearly empty, while others are plentiful, catch the pooled formula.
- A test with `a = 1`, `b = 10^9`, `k = 10^9` has the answer `2 · 10^9` and catches `hi = 10^9`.
- Tests with `a[i] = 10^9` for every item and a loose bound make products near `10^18` and catch a sum without an early stop.
- Tests where the answer spends exactly `k` catch `<` instead of `≤`.
- Tests with `k = 0`, with an empty godown, and with an answer of 0.
- Large tests with answers around `10^8` make the one-by-one brute force run for many seconds.

Common mistakes:

- Pooling all units together.
- Taking `hi` from the input limits (`10^9`) instead of from the answer's real range.
- Adding all shortfalls before comparing with `k`: an overflow, the stage's first common mistake.
- Writing `a[i] * x` with 2 `int` factors: the stage's "`(long) a * b` placement" mistake.
- Using `need < k` and rejecting the case that spends the whole budget.
- Starting `lo` and `ans` at 1 and printing 1 when not even 1 hamper fits.
- Dividing in the bounds before checking `a[i]` (here `a[i] ≥ 1` is guaranteed, but in a variant where an item may be optional, `a[i] = 0` would crash `b[i] / a[i]`).

The search on the answer was taught in the S4 chapter **Binary search on the answer** (for example `tempo-capacity-in-d-days`, `marigold-garlands-by-day` and `ladoo-batch-by-time`), and the habit of stopping a costly sum early comes from the same chapter's checks. What is new here is the shared budget across items: each check is a small greedy fact, "buy exactly what is missing, nothing more".

Interview follow-ups:

- **What if each item has its own price, and `k` is money instead of units?** The check becomes `sum of price[i] · max(0, a[i] · x - b[i]) ≤ k`; it is still monotone, so the same search works. Watch the 3-factor products for overflow.
- **What if there are many queries with different budgets `k`?** Sort the items by `b[i] / a[i]`; for a fixed `x`, the shortfall is a simple formula over the items with `b[i] / a[i] < x`. With prefix sums over that order, each check is O(log n), and each query is O(log n · log V).
- **What if a hamper may leave out 1 item of your choice?** Then for each `x` you may drop the item with the largest shortfall from the sum. The check is still monotone and still O(n).
- **What if the shop also wants the cheapest way to split `k`?** For the final `x`, buying exactly the shortfall of each item is forced; there is only 1 way that wastes nothing.
- **What if the wholesaler sells item `i` only in packs of `c[i]` units, and `k` counts packs?** Then item `i` costs `ceil(max(0, a[i] · x - b[i]) / c[i])` packs. Rounding up never makes a larger `x` cheaper, so the check is still monotone and the same search works; write the rounding up as `(s + c[i] - 1) / c[i]` for `s ≥ 0`.

**Revision card:** Search `x` in `[min(b[i] / a[i]), min((b[i] + k) / a[i])]`, `ans = lo`; check `sum of max(0, a[i] · x - b[i]) ≤ k` in 64 bits with an early stop; O(n log V); never pool the items; `hi` is not `10^9`.

**When a budget can be spent anywhere, ask "is `x` affordable?" for 1 `x` at a time: add only what is missing, stop the moment the budget breaks, and let a binary search find the largest `x` that passes.**
