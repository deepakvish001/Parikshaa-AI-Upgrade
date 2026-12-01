## Problem

**`n` sacks of wheat stand in a line, sack 1 next to the door. A move takes 1 kilo from a sack `i ≥ 2` and pours it into sack `i - 1`. After any number of moves, print the smallest possible weight of the heaviest sack.**

```
Input:
4
3 1 9 4

Output:
5
```

Sack 3 is the problem: it holds 9 kilos. Pour 4 of them, 1 kilo at a time, into sack 2. The line becomes `3 5 5 4`, and the heaviest sack weighs 5. No set of moves can do better, and we will see exactly why.

## Understand The Problem

Let's read the move slowly, because everything depends on it.

- A move takes **1 kilo** out of sack `i` and puts it into sack `i - 1`. Only that neighbour, only towards the door.
- Sack 1 has no sack in front of it. **No move ever takes wheat out of sack 1.** It can only receive.
- Sack `n`, at the back wall, has no sack behind it. **It can only give.**
- Wheat can travel further than 1 sack, but only step by step: to send 1 kilo from sack 5 to sack 2, Shamim makes 3 moves, through sacks 4 and 3.
- The total never changes. Wheat is only moved.

What do we print? Not the moves, and not the final line of sacks. Only 1 number: the weight of the heaviest sack in the best final line.

Here is Sample 1 before and after:

| sack | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| before | 3 | 1 | 9 | 4 |
| after (best) | 3 | 5 | 5 | 4 |

Sack 3 gave 4 kilos to sack 2. Nothing else moved.

> **Note:** Be careful with the direction. Many people first read "move wheat between neighbours" and imagine that wheat can go both ways. Then the answer would just be the average, rounded up. Here wheat only goes towards the door, and that one rule makes the problem interesting: a heavy sack near the door cannot be helped at all.

The shape of the program, before we know the idea:

```
read n and a[1..n] -> find the smallest x such that "every sack can end with at most x" is possible -> print x
```

### Questions about the input

- How many sacks? **From 1 to 2 · 10^5.**
- How heavy is a sack? **From 0 to 10^9 kilos.** A sack can be empty.
- Is the line sorted? **No.** The weights come in line order, door first.
- How big can the total be? **Up to `2 · 10^5 · 10^9 = 2 · 10^14`.** That does not fit in a 32-bit `int`, so any sum of weights needs `long long` (C++) or `long` (Java).

### Questions about the output

- How many numbers? **Exactly 1.**
- Can it be 0? **Yes, when every sack is empty.**
- Can it be larger than every sack today? **No.** Making no move at all is allowed, so the answer is at most today's heaviest sack.
- Can it be smaller than sack 1 today? **No.** Sack 1 never loses wheat.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few lines of sacks by hand.

**Example 1:** Sample 1, sacks `3 1 9 4` → 5.

**Why this example?** The heavy sack is in the middle. It has light sacks in front of it that can take its extra wheat, so the answer is much lower than 9. It is also the dry run of this page.

**Example 2:** Sample 2, sacks `6 2 0 0 1` → 6.

**Why this example?** Here the heaviest sack is sack 1. Wheat cannot leave it, so the answer is 6 even though the other sacks are almost empty and the average is only 2. A program that spreads the total evenly prints 2 here.

**Example 3:** Sample 3, sacks `0 0 1000000000` → 333333334.

**Why this example?** All the wheat is at the back wall, so it can be spread over all 3 sacks. But `10^9` is not a multiple of 3, so 1 sack keeps 1 kilo more than the others. The answer rounds **up**. The numbers are also big, which is a reminder about sums.

Let's start with Example 1 and just try things. The heaviest sack is sack 3 with 9 kilos. Could the heaviest sack end at 4 kilos?

- Sack 4 holds 4. That is fine, it passes nothing.
- Sack 3 holds 9. It must get rid of 5 kilos, and the only way out is forward, into sack 2.
- Sack 2 now holds `1 + 5 = 6`. Too much: it must pass 2 kilos into sack 1.
- Sack 1 now holds `3 + 2 = 5`. It cannot pass anything. 5 is more than 4, so **4 is impossible**.

And 5?

- Sack 4 holds 4: passes nothing.
- Sack 3 holds 9: passes 4.
- Sack 2 holds `1 + 4 = 5`: passes nothing.
- Sack 1 holds 3: fine. **5 is possible.**

So the answer is 5. Notice what we did: we did not search over moves at all. We fixed a target weight `x` and asked a yes/no question about it.

Observations:

- **Deciding is easier than optimising.** "What is the smallest heaviest sack?" is hard to attack directly. "Can every sack end with at most `x` kilos?" can be answered by one walk from the back wall.
- **The back sack's choice is forced.** Sack `n` can only give, and it gives only to sack `n - 1`. If it holds more than `x`, it must pass exactly the extra forward. Passing more would only load the sacks in front, and nothing comes back to it.
- **The same is true for every sack, one by one from the back.** Once we know how much sack `i` receives from behind, its total is fixed, and it must pass forward exactly what is above `x`, or nothing.
- **If `x` works, `x + 1` works.** The same moves leave every sack at most `x`, which is also at most `x + 1`. So the answers to "can it be done with `x`?" look like `no, no, ..., no, yes, yes, ..., yes` as `x` grows.

**A wrong turn first.** The first idea many people have is: "wheat can move, so just level everything to the average". The total of Example 2 is 9 over 5 sacks, and `ceil(9 / 5) = 2`. **But this gives the wrong answer!** Sack 1 holds 6 kilos, and no move takes wheat out of sack 1, so the heaviest sack is at least 6. **Lesson: the average is only a lower bound when wheat can reach every sack from every sack. Here wheat flows one way, so every group of sacks at the front, sacks 1 to `i`, has its own average that cannot go down.**

**A second wrong turn.** Someone writes the walk for one `x`, but from the door to the back: sack 1 passes its extra to sack 2, sack 2 to sack 3, and so on. On Example 2 with `x = 2`, sack 1 holds 6 and "passes" 4 to sack 2, sack 2 passes 4, sack 3 passes 2, sack 4 passes 0, and sack 5 ends with 1: the walk says "yes". **But this gives the wrong answer!** That walk moves wheat backwards, which no move allows. **Lesson: the check must follow the direction of the moves. Walk from the sack that can only give, the one at the back wall, towards the sack that can only receive.**

### Brute force

The check is clear now. The simplest full program tries every weight from 0 upwards and stops at the first one that works:

```
for x = 0, 1, 2, ...:
    carry = 0
    for i = n down to 2:
        v = a[i] + carry
        carry = max(0, v - x)
    if a[1] + carry <= x: print x, stop
```

It is correct: it returns the first `x` for which the check says yes, and we argued that the check is exact.

How slow is it? The loop over `x` runs `answer + 1` times, and each run walks all `n` sacks. The answer can be close to `10^9` (take 7 · 10^4 sacks of about `10^9` each). That is about `10^9 · 7 · 10^4 = 7 · 10^13` steps, hours of work against a 1 second limit. Even with small weights, say an answer near `5 · 10^4` and `10^5` sacks, it is `5 · 10^9` steps, still several seconds.

Where is the waste? We already know the answers to the check are `no ... no yes ... yes`. Testing every `x` one by one uses none of that order.

### Optimal

**Binary search on the answer.** The check is monotone, so we can find the first `x` that works with the same "first true" template that this module uses everywhere.

**The decision question.** "Can Shamim make every sack weigh at most `x` kilos?" We call it `canLevel(x)`.

**Why the check is correct.** Walk from the back wall with a variable `carry`, the kilos that must be poured from sack `i` into sack `i - 1`.

1. Start with `carry = 0`: nothing comes into sack `n` from behind.
2. At sack `i` (from `n` down to 2), its wheat is `v = a[i] + carry`: its own wheat plus what the sack behind it had to pass.
3. If `v > x`, the sack must pass at least `v - x` forward, because forward is the only way out. It never helps to pass more: extra wheat would only make the front sacks heavier. So set `carry = v - x`.
4. If `v ≤ x`, the sack passes nothing: `carry = 0`.
5. Sack 1 cannot pass anything, so `x` works exactly when `a[1] + carry ≤ x`.

Each step passes the **least** wheat that the rules force. If even the least forced wheat makes sack 1 too heavy, no plan can work. If it does not, the walk itself is a plan: do the moves of sack `n` first, then the moves of sack `n - 1`, and so on. When sack `i` pours its `carry`, it already holds `v ≥ carry` kilos, so it is never asked to give wheat it does not have.

**Why the check is monotone.** If every sack can end at most `x`, the very same moves leave every sack at most `x + 1`. In the walk you can also see it directly: a bigger `x` makes every `carry` smaller or equal, so sack 1 ends lighter or equal.

**The range `lo..hi`.**

- `lo = 0`: no sack weighs less than 0 kilos, so no answer is below 0.
- `hi = max(a)`: making no move at all leaves the heaviest sack at `max(a)`, so `canLevel(max(a))` is always true. The answer is never above `hi`, and the search always finds a true value.

Could the range be tighter? Yes. Sack 1 never loses wheat, so the answer is at least `a[1]`, and the total is spread over `n` sacks, so it is at least `ceil(total / n)`. Starting at `lo = max(a[1], ceil(total / n))` is also correct, and it saves a check or 2. It is not worth the risk: every extra formula in the bounds is one more place for an off-by-one, and the search over `0..max(a)` costs at most 31 checks anyway. What matters is the rule behind both bounds: **`lo` must be a value that no answer can be below, and `hi` must be a value that surely works.** If `hi` were a value that might fail, for example the average, the loop could end without ever saving an `ans`.

**The template.** First true: when `canLevel(mid)` is true, save `ans = mid` and look left (`hi = mid - 1`); when it is false, every smaller `x` fails too, so go right (`lo = mid + 1`).

```
lo = 0, hi = max(a), ans = hi
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if canLevel(mid): ans = mid, hi = mid - 1
    else: lo = mid + 1
print ans
```

Let's run it on Example 1 (`3 1 9 4`), using the walk from above.

- `lo = 0, hi = 9`. `mid = 4`: sack 4 passes 0, sack 3 passes 5, sack 2 holds 6 and passes 2, sack 1 holds 5 > 4. **No**: `lo = 5`.
- `lo = 5, hi = 9`. `mid = 7`: sack 3 passes 2, sack 2 holds 3 and passes 0, sack 1 holds 3. **Yes**: `ans = 7`, `hi = 6`.
- `lo = 5, hi = 6`. `mid = 5`: sack 3 passes 4, sack 2 holds 5 and passes 0, sack 1 holds 3. **Yes**: `ans = 5`, `hi = 4`.
- `lo = 5 > hi = 4`: stop. Print 5.

Example 2 (`6 2 0 0 1`): `lo = 0, hi = 6`. `mid = 3`: the walk ends with sack 1 at 6 > 3, no, `lo = 4`. `mid = 5`: sack 1 at 6 > 5, no, `lo = 6`. `mid = 6`: sack 1 at 6, yes, `ans = 6`. Print 6.

Example 3 (`0 0 1000000000`): `hi = 10^9`, and about 30 checks later the search settles on 333333334. With `x = 333333333`, sack 3 passes 666666667, sack 2 holds that and passes 333333334, and sack 1 ends at 333333334 > 333333333: no. With `x = 333333334`, sack 1 ends at 333333332: yes.

**A second view: prefix averages.** Look at the first `i` sacks, sacks 1 to `i`. Wheat can enter this group from sack `i + 1`, but no move takes wheat out of it, because wheat never moves towards the back. So their total, `P[i] = a[1] + ... + a[i]`, can only grow. `i` sacks holding at least `P[i]` kilos must include one sack of at least `ceil(P[i] / i)`. So

`answer ≥ max over i of ceil(P[i] / i)`.

In Example 1 the prefix totals are 3, 4, 13, 17, and the bounds are 3, 2, 5, 5: the largest is 5, the answer. In Example 2 the bound from `i = 1` alone is 6. It turns out this bound is always reached, so the problem also has a 1-pass formula.

Here is a line where the bound comes from the middle: `1 1 20 0 0 0`. The prefix totals are 1, 2, 22, 22, 22, 22, and the bounds are 1, 1, 8, 6, 5, 4. The largest is 8, from the first 3 sacks. The 3 empty sacks at the back look like room for the 20 kilos, but they are **behind** sack 3, and wheat never moves backwards, so they cannot help. The check agrees: with `x = 7`, the empty sacks pass nothing, sack 3 passes 13, sack 2 holds 14 and passes 7, and sack 1 ends at 8 > 7, no. With `x = 8`, sack 3 passes 12, sack 2 holds 13 and passes 5, and sack 1 ends at 6, yes. A program that averages over all 6 sacks prints `ceil(22 / 6) = 4`, which is far too small. Our brute checker uses it. We still solve the problem with binary search on the answer, because the check is easy to prove step by step, and the same pattern solves the next problem where no formula exists.

> **Note:** You may also see the half-open form `lo = 0, hi = max(a) + 1, while (lo < hi)` that returns `lo` at the end. It finds the same first true, but its `hi` is an exclusive bound and its loop condition is different. In this module we keep one form, the closed `lo..hi` with `while (lo <= hi)` and an `ans` variable, so the code for "minimise the maximum" always looks the same.

**C++.**

```cpp
bool canLevel(const vector<long long>& a, long long x) {
    long long carry = 0;   // kilos that must be poured from sack i into sack i - 1
    for (int i = (int)a.size() - 1; i >= 1; i--) {
        long long v = a[i] + carry;
        carry = v > x ? v - x : 0;
    }
    return a[0] + carry <= x;
}

// in main:
long long lo = 0, hi = *max_element(a.begin(), a.end());
long long ans = hi;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (canLevel(a, mid)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Java.**

```java
static boolean canLevel(long[] a, long x) {
    long carry = 0;   // kilos that must be poured from sack i into sack i - 1
    for (int i = a.length - 1; i >= 1; i--) {
        long v = a[i] + carry;
        carry = v > x ? v - x : 0;
    }
    return a[0] + carry <= x;
}

// in main:
long lo = 0, ans = hi;   // hi = the heaviest sack, found while reading
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (canLevel(a, mid)) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
```

**Why `long` for the carry?** The carry is wheat that has been collected over many sacks. In the test `0 0 0 0 0 10^9 10^9 10^9 10^9 10^9` with `x` near `5 · 10^8`, the carry grows by `5 · 10^8` at each heavy sack and passes `2^31 - 1 ≈ 2.1 · 10^9` after 4 of them. In C++ a signed `int` overflow is undefined; in Java it wraps to a negative number, the check sees a "small" sack 1 and says yes for a weight that is far too small. A `long` holds up to about `9.2 · 10^18`, and the carry is never more than the total, `2 · 10^14`.

**How many steps in our largest tests?** The largest tests have `10^5` sacks with weights below `10^5`, or `7 · 10^4` sacks with weights near `10^9`. The first kind needs about 17 checks of `10^5` sacks, under `2 · 10^6` steps. The second needs about 30 checks of `7 · 10^4` sacks, about `2.1 · 10^6` steps. Even the Python program finishes in a fraction of a second.

**Complexity boxes.** The brute force is O(n · answer), with the answer up to `10^9`. The binary search needs `log2(10^9 + 1) ≈ 30` checks, each O(n). Could we beat O(n · log(max a))? The prefix-average formula is O(n), so yes, but only because this problem happens to have a formula. The binary search costs at most 30 times more, which is about `6 · 10^6` steps for `n = 2 · 10^5`.

## Writing The Solution

The plan is a small check and the module's template around it. Sanity checks before writing:

- Does the check walk from the back wall (the last index) to sack 2 (index 1), and look at sack 1 only at the end?
- Is the carry `v - x` when `v > x` and 0 otherwise, never negative?
- Are `carry`, `v`, `lo`, `hi`, `mid` and `ans` 64-bit?
- Is `hi = max(a)`, a value that surely works, and `lo = 0`?
- Does the search save `ans = mid` on a yes and then go left?
- Is `mid = lo + (hi - lo) / 2`, so it never overflows?

**Input size.** Up to `2 · 10^5` numbers, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class. The output is 1 number.

**Test against the brute force.** A stress loop with `n ≤ 8` and weights up to 20, comparing with "try every `x` from 0", catches both wrong turns quickly: the average fails as soon as sack 1 is heavy, and the walk from the door fails as soon as a heavy sack stands near the door with light sacks behind it.

[[code-tabs]]

The 5 programs are the same: read the weights, set `lo = 0` and `hi = max(a)`, and run the first-true loop with the carry check. JavaScript uses plain numbers: every carry is at most `2 · 10^14`, far below `2^53`, so the numbers stay exact.

## Testing / Reflection

Let's run the code on Sample 1 and watch the 3 checks of the binary search, sack by sack from the back wall.

[[visual:grain-sacks-dry-run]]

The search tests 4 (no: sack 1 would end at 5), then 7 (yes), then 5 (yes), and prints 5.

**Time complexity:** O(n · log(max a)). The search range has at most `10^9 + 1` values, so it makes at most 31 checks, and each check is one walk over the `n` sacks. For `n = 2 · 10^5` that is about `6 · 10^6` steps.

**Space complexity:** O(n) for the weights. The check itself needs only the carry.

Interesting observations:

- **When something can only move one way, walk from the end that can only give.** Its decision is forced, and then the next one's is forced, and so on.
- **The check passes the least wheat it is forced to pass.** That is what makes a "no" from the check a real "impossible": if even the least forced wheat is too much for sack 1, nothing works.
- **A front group of sacks can only gain wheat.** That gives the lower bound `ceil(P[i] / i)` for every `i`, and the largest of these bounds is the answer.
- **"Minimise the maximum" is the natural home of first true.** Small `x` fails, large `x` works, and we want the boundary.

How we tested it:

- The brute force, the prefix-average formula, cross-checked by "try every `x`" on small lines, checked every small test.
- A heavy sack 1 with nearly empty sacks behind it catches the even-average answer.
- Heavy sacks at the front with light ones behind catch the walk in the wrong direction.
- 5 sacks of `10^9` at the back, behind 5 empty ones, push the carry past `2^31 - 1` and catch an `int` carry.
- All empty sacks (answer 0), 1 sack, 2 sacks, and all sacks at `10^9` (answer `10^9`) check the ends of the range.
- Up to 7 · 10^4 sacks with weights near `10^9` make the "try every `x`" program run for hours, so it gets TLE.

Common mistakes:

- Printing the average of all sacks, rounded up, which ignores that wheat only moves forward.
- Walking the check from the door, which moves wheat the wrong way.
- Keeping the carry or the sums in a 32-bit `int`.
- Starting with `hi` smaller than `max(a)`, for example at the average, so the search may never see a true value.
- Rounding the average down: `0 0 7` needs 3, not 2.

Related problems in this chapter: `raise-lowest-wall` ("maximise the minimum" with a budget, a last true), `chapter-split-for-k-readers` (minimise the largest block, another first true with a greedy check), and `sweet-boxes-split-k-times` (minimise the largest box by counting splits).

Interview follow-ups:

- **What if wheat could move in both directions?** Then any spread is possible, and the answer is `ceil(total / n)`.
- **What if each move may carry wheat only from sack `i` to sack `i - 1` when sack `i` is heavier?** Moving 1 kilo from a lighter sack never helps the maximum anyway, so the answer is the same.
- **What if each move costs 1 rupee and Shamim has a budget of `B` moves?** Then the check must also count the moves: every kilo of carry from sack `i` into sack `i - 1` is 1 move, so add the carries and compare with `B`. The check is still monotone in `x`.
- **What if you must also print the final line of sacks?** Run the check once more with `x = answer` and record how much each sack ends with: `min(v, x)` for sacks 2 to `n`, and `a[1] + carry` for sack 1.
- **Can you get O(n)?** Yes: the answer is `max over i of ceil(P[i] / i)`. Proving that the bound is always reached is a nice exercise, and the check above is exactly that proof.

**Revision card:** decision "every sack ≤ `x`?"; check from the back wall with a 64-bit carry, `carry = max(0, a[i] + carry - x)`, yes when `a[0] + carry ≤ x`; monotone because the same moves work for `x + 1`; first true on `0..max(a)`; O(n · log(max a)).

**When a quantity can only flow one way, fix the target, start from the end that can only give, and let each forced step decide the next one.**
