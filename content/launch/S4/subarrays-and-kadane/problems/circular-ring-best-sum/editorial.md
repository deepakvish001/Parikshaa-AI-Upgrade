## Problem

**Given the profits `v[1..n]` of `n` shops standing in a ring, where shop `n` is next to shop 1, print the largest total of a block of 1 to `n` neighbouring shops. A block may pass from shop `n` to shop 1, and no shop may be used twice.**

```
Input:
7
4 -2 -6 3 -1 -5 6

Output:
10
```

If the shops stood in a straight line, the best block would be shop 7 alone, with 6. But the market is a ring: walking clockwise past shop 7 brings you to shop 1. So the block "shop 7, shop 1" is allowed, and it gives `6 + 4 = 10`. No other block does better.

## Understand The Problem

Let's not jump to code. The lesson of this chapter gave us Kadane for a straight line. This problem bends the line into a circle, and that one change creates new blocks, new traps and one famous edge case. So let's read the statement slowly.

- **The shops form a ring.** Shop 1, shop 2, ..., shop `n`, and then shop 1 again. In the array we keep them as `v[0..n-1]`, with the extra rule that index `n - 1` is next to index 0.
- **A block is a run of neighbours, going clockwise.** It starts at some shop and takes the next shops one by one. Shops 6, 7, 1, 2 form a block when `n = 7`. Shops 2, 4 do not: shop 3 is skipped.
- **At least 1 shop.** The company must rent something. The empty block, with total 0, is not allowed. **This is important:** it decides the answer when every shop loses.
- **At most `n` shops, each shop at most once.** The block can be the whole ring, but it cannot go around and take shop 1 again. **This is important too:** it is what makes "just copy the array twice" dangerous.
- **The answer is the sum of the profits in the block.** We print only that sum, not which block gives it.

There are really **2 kinds of blocks**:

| kind | what it looks like on the line `v[0..n-1]` | example for `n = 7` |
|---|---|---|
| straight | one run `v[a..b]` that does not pass the end | shops 4, 5, 6 |
| wrapped | a run at the end plus a run at the start: `v[a..n-1]` and `v[0..b]` with `b < a - 1` | shops 6, 7, 1, 2 |

The straight kind is the plain maximum subarray problem: Kadane solves it. The whole question is how to handle the wrapped kind without checking each one.

> **Note:** In an interview, ask 2 things at once: "Can the block be empty?" and "Can the block take a shop twice?". Here the answers are no and no. Each answer changes the code, and each one is the cause of a classic wrong answer.

The shape of the solution, before we know it:

```
read n and v[0..n-1] -> 1 pass over the shops, keeping a few numbers -> print 1 number
```

### Questions about the input

- How many shops? **From 1 to 2 · 10^5.** A ring of 1 shop is allowed: its only block is that shop.
- How big is a profit? **From -10^9 to 10^9.** It can be 0 and it can be negative.
- Can every profit be negative? **Yes.** Sample 2 is like that.
- Can every profit be positive? **Yes.** Then the best block is the whole ring, taken once.
- Are the shops given in clockwise order? **Yes,** shop 1 first and shop `n` last, and shop `n` is next to shop 1.

### Questions about the output

- How many numbers? **Exactly 1.**
- Can it be negative? **Yes,** when every shop makes a loss. It can also be 0.
- How big can it get? A block has at most `2 · 10^5` shops of at most `10^9` each, so the total is at most `2 · 10^14` in size. An `int` holds only up to `2,147,483,647`, and 3 shops of `10^9` already pass it. **Every sum needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few rings by hand.

**Example 1:** Sample 1, `v = 4 -2 -6 3 -1 -5 6` → `10`.

**Why this example?** The best straight block is only 6, and the best block wraps: shop 7 then shop 1. A solution that treats the shops as a straight line prints 6. It also has a long losing run in the middle, which will turn out to be the key to the whole method.

**Example 2:** Sample 2, `v = -3 -1 -4 -2` → `-1`.

**Why this example?** Every shop loses. The best block is the single shop with the smallest loss. A solution that ever allows the empty block prints 0, and we will see that the most common circular method does exactly that by accident.

**Example 3:** Sample 3, `v = 5 -1 5` → `10`.

**Why this example?** The whole ring gives 9, but wrapping around the 1 loss gives `5 + 5 = 10`. It also shows the "no shop twice" rule: going on to take `-1` and `5` again would give 14, which is not allowed.

**Example 4:** `v = 1 2 3 4` → `10`.

**Why this example?** Every shop gains, so the best block is all 4 shops. It is the cleanest test of the length limit: a block of more than 4 shops would repeat a shop, so 10 is the ceiling, not 20.

Let's answer Example 1 by hand, starting from index 0. First the straight blocks. Kadane keeps "the best block that ends here":

- Shop 1 (`v[0] = 4`): the best block ending here is `4`.
- Shop 2 (`v[1] = -2`): extend `4 - 2 = 2` or start fresh with `-2`. Extend: `2`.
- Shop 3 (`v[2] = -6`): extend `2 - 6 = -4` or fresh `-6`. Extend: `-4`.
- Shop 4 (`v[3] = 3`): extend `-4 + 3 = -1` or fresh `3`. Fresh: `3`.
- Shop 5 (`v[4] = -1`): extend `3 - 1 = 2`.
- Shop 6 (`v[5] = -5`): extend `2 - 5 = -3` or fresh `-5`. Extend: `-3`.
- Shop 7 (`v[6] = 6`): extend `-3 + 6 = 3` or fresh `6`. Fresh: `6`.

The best of these is `6`. So the best straight block is 6.

Now the wrapped blocks. Let's list a few that use both shop 7 and shop 1:

- shops 7, 1: `6 + 4 = 10`.
- shops 7, 1, 2: `6 + 4 - 2 = 8`.
- shops 6, 7, 1: `-5 + 6 + 4 = 5`.
- shops 4, 5, 6, 7, 1: `3 - 1 - 5 + 6 + 4 = 7`.

The best is 10. Listing them all is slow, so let's look at what a wrapped block leaves out. "Shops 7, 1" leaves out shops 2 to 6: `-2 - 6 + 3 - 1 - 5 = -11`. The ring total is `4 - 2 - 6 + 3 - 1 - 5 + 6 = -1`. And `-1 - (-11) = 10`. That is no accident.

Observations:

- **A wrapped block and the shops it leaves out make up the whole ring.** So `wrapped total = ring total - left-out total`.
- **The left-out shops of a wrapped block form a straight block.** They sit in the middle of the line, between the end run and the start run, and do not touch either end.
- **So the best wrapped block leaves out the worst straight block.** Making the left-out part as small as possible makes the rest as big as possible.
- **The worst straight block is Kadane with `min` instead of `max`.** "Extend or start fresh", but keep the smaller choice.
- **The best straight block and the worst straight block can be found in the same pass,** together with the ring total.

**A wrong turn first.** A popular trick for rings is "write the array twice and pretend it is a line": `4 -2 -6 3 -1 -5 6 4 -2 -6 3 -1 -5 6`. Every block of the ring is now a straight block of the doubled line. So run plain Kadane on the 14 numbers. On Example 1 it finds 10, the right answer. Now try Example 4, `1 2 3 4`. The doubled line is `1 2 3 4 1 2 3 4`, and Kadane happily takes all 8 numbers: 20. **But this gives the wrong answer!** The answer is 10. The doubled line contains blocks longer than `n`, and those take shops twice. Kadane has no idea that a block must stop after `n` shops. Example 3 fails the same way: `5 -1 5 5 -1 5` gives 18, against the true 10. **Lesson: doubling turns every ring block into a line block, but it also adds fake blocks. Either limit the length to `n` (which plain Kadane cannot do), or use a method that never builds a block longer than the ring.**

**A second wrong turn.** We now have the clean formula: answer = `max(best straight block, ring total - worst straight block)`. Try Example 2, `-3 -1 -4 -2`. The best straight block is `-1`. The worst straight block is the whole line, `-10`. The ring total is also `-10`. So the formula gives `max(-1, -10 - (-10)) = max(-1, 0) = 0`. **But this gives the wrong answer!** The answer is `-1`. What block has total 0? The ring minus the whole ring: the empty block. The formula quietly picked a block of 0 shops, which the statement forbids. **Lesson: the complement trick is only valid when the left-out part is not the whole ring. When every shop loses, the worst straight block is the whole ring, and the "wrapped" option is the empty block. In that case the answer is the best straight block.**

When exactly does this happen? The wrapped option is 0 by the empty block only when the worst straight block is the whole ring. If the best straight block is 0 or more, then the true answer is at least that, so the bogus 0 can never be bigger than the real answer, and it does no harm. If the best straight block is below 0, then every single shop is below 0, and then no block of any kind can beat the best single shop. So the rule is short: **if the best straight block is negative, print it; otherwise print the larger of the 2 options.**

### Brute force

The plain way follows the statement: try every start shop and every length from 1 to `n`, walking clockwise and adding up.

```
best = -infinity
for s = 0 .. n - 1:
    run = 0
    for len = 1 .. n:
        run += v[(s + len - 1) mod n]
        best = max(best, run)
print best
```

It is clearly correct. It visits every block of the ring exactly once: each start, each length. It never takes more than `n` shops, so no shop is counted twice, and it never takes 0 shops, because `best` is updated only after the first shop is added. Starting `best` at minus infinity (not 0) keeps an all-negative ring right.

How slow is it? `n` starts times `n` lengths is `n^2` steps. For `n = 2 · 10^5` that is `4 · 10^10` steps. A C++ program does maybe `10^9` simple steps a second, so this needs well over 30 seconds against a 1 second limit. In our tests the C++ brute force takes about 50 seconds on the largest ring. It is a fine checker for rings of a few thousand shops.

Where is the waste? For every start, the brute force rebuilds sums it has already seen from other starts. Kadane removed exactly this waste on a straight line by carrying "the best block ending here" from one index to the next. On the ring, the complement trick lets us reuse that same carry.

### Optimal

In 1 pass from index 0 to `n - 1`, keep 5 numbers:

- `hi`: the largest sum of a straight block that **ends at** the current shop.
- `lo`: the smallest sum of a straight block that ends at the current shop.
- `bestHi`: the largest `hi` seen so far: the best straight block.
- `bestLo`: the smallest `lo` seen so far: the worst straight block.
- `total`: the sum of all shops so far.

For shop 0 all of them start at `v[0]`. For each next shop:

```
hi = max(v[i], hi + v[i])
lo = min(v[i], lo + v[i])
bestHi = max(bestHi, hi)
bestLo = min(bestLo, lo)
total += v[i]
```

At the end:

```
if bestHi < 0: answer = bestHi
else:          answer = max(bestHi, total - bestLo)
```

Let's walk Example 1 with a table. Each column is the state after that shop.

| shop | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| v | 4 | -2 | -6 | 3 | -1 | -5 | 6 |
| hi | 4 | 2 | -4 | 3 | 2 | -3 | 6 |
| lo | 4 | -2 | -8 | -5 | -6 | -11 | -5 |
| bestHi | 4 | 4 | 4 | 4 | 4 | 4 | 6 |
| bestLo | 4 | -2 | -8 | -8 | -8 | -11 | -11 |
| total | 4 | 2 | -4 | -1 | -2 | -7 | -1 |

At the end `bestHi = 6`, which is not negative, so the answer is `max(6, -1 - (-11)) = max(6, 10) = 10`. The worst straight block, `-11`, is shops 2 to 6, and the ring minus those shops is exactly "shop 7, shop 1".

Look at the `lo` row at shop 4: it is `-5`, not `3`. Extending `-8` by `3` gives `-5`, which is smaller than starting fresh at `3`, so the min version extends. The min Kadane is the mirror of the max one: it keeps a running block as long as the block keeps it low.

Now Example 3, `5 -1 5`: `hi` goes `5, 4, 9`, so `bestHi = 9`. `lo` goes `5, -1, 4`, so `bestLo = -1`. `total = 9`. The answer is `max(9, 9 - (-1)) = 10`, the wrapped block "shop 3, shop 1". The method never builds a block of more than `n` shops, because the wrapped block is the ring minus a block of at least 1 shop.

And Example 2, `-3 -1 -4 -2`: `bestHi = -1`, which is negative, so we print `-1` at once and never look at `total - bestLo = 0`.

Example 4, `1 2 3 4`: `bestHi = 10` (the whole line is a straight block), `bestLo = 1`, `total = 10`, and `max(10, 10 - 1) = 10`. Leaving out the smallest shop gives 9; keeping everything gives 10. The whole ring is a straight block, so Kadane max covers it.

> **Note:** The whole ring counts as a straight block: shops 1 to `n`. So `bestHi` already covers "take everything", and the wrapped option only needs to cover blocks of 1 to `n - 1` shops. That is why leaving out at least 1 shop, as `total - bestLo` does, loses nothing.

**Why is it correct?** Every block of the ring is one of 3 things. (1) A straight block, including the whole ring: `bestHi` is the best of these, by Kadane. (2) A wrapped block of fewer than `n` shops: its left-out part is a straight block of at least 1 shop that does not touch either end, so its total is `total - (that block)`, which is at most `total - bestLo`. (3) Nothing else: a block that passes the end and is not shorter than `n` is the whole ring again. So the true answer is at most `max(bestHi, total - bestLo)`. In the other direction, `total - bestLo` is the total of the shops outside the worst straight block. If that block is not the whole line, the outside shops form a real block of the ring (a wrapped one, or a straight one at an end), so the value is reachable. If it is the whole line, the value is 0 from the empty block, and we showed above that this only matters when `bestHi < 0`, which the `if` handles. So the formula with its 1 exception is exactly the answer.

A subtle point: what if the worst straight block touches an end, say it is shops 1 to 3? Then the shops outside it, shops 4 to `n`, are a straight block, not a wrapped one. That is fine. Its total is still `total - bestLo`, and it is a real block, so the value is reachable. The formula never needs to know which kind it found.

**C++.**

```cpp
long long total = v[0];
long long hi = v[0], lo = v[0], bestHi = v[0], bestLo = v[0];
for (int i = 1; i < n; i++) {
    hi = std::max(v[i], hi + v[i]);
    lo = std::min(v[i], lo + v[i]);
    bestHi = std::max(bestHi, hi);
    bestLo = std::min(bestLo, lo);
    total += v[i];
}
long long ans = (bestHi < 0) ? bestHi : std::max(bestHi, total - bestLo);
```

Every variable is `long long`. Starting from `v[0]` instead of from 0 means there is no "minus infinity" to pick, and an all-negative ring is handled by the start values themselves. We write `std::max` with the prefix so that it can never clash with a name of our own.

**Java.**

```java
long total = v[0];
long hi = v[0], lo = v[0], bestHi = v[0], bestLo = v[0];
for (int i = 1; i < n; i++) {
    hi = Math.max(v[i], hi + v[i]);
    lo = Math.min(v[i], lo + v[i]);
    bestHi = Math.max(bestHi, hi);
    bestLo = Math.min(bestLo, lo);
    total += v[i];
}
long ans = (bestHi < 0) ? bestHi : Math.max(bestHi, total - bestLo);
```

The array `v` is a `long[]`, so `hi + v[i]` is a 64-bit sum. If `v` were an `int[]` and `hi` a `long`, Java would still widen correctly, but an `int` `total` or `hi` would wrap silently: in Java an overflow does not crash, it just gives a wrong number.

**Complexity boxes.** The brute force is O(n^2). Could sorting help? No: the order of the shops is the whole problem. A binary search needs something monotone, and block sums are not. O(n log n) would be possible with prefix sums on the doubled line and a structure for "smallest prefix in a window", but we do not need it. O(n) means a constant amount of work per shop, which is exactly what 2 Kadane runs give. We cannot do better, because every profit must be read at least once.

## Writing The Solution

If the 2 kinds of blocks and the table are clear, the code is short. Sanity checks first:

- Do `hi`, `lo`, `bestHi`, `bestLo` and `total` all start at `v[0]`, and does the loop start at index 1?
- Does `lo` use `min` in both places, and `hi` use `max` in both?
- Is the all-negative case checked with `bestHi < 0` before the complement is used?
- Is every sum 64-bit, including `total - bestLo`?
- Is the array written once, never doubled?
- Does a ring of 1 shop work? The loop does not run, `bestHi = v[0]`, and the answer is `v[0]` either way.

**About the input size.** The largest tests have 2 · 10^5 shops, so C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so printing is not a concern here.

**Test it against the brute force.** A quick stress test makes random rings with `n` up to 8 and values in `-5..5`, runs both programs, and stops at the first difference. Within a few hundred tries it finds the all-negative bug (a random ring of 3 or 4 negatives is common), the doubled-array bug (any ring with a positive total), and the straight-line bug (any ring whose ends are both positive). It will not find the `int` overflow, because small values give small sums; that needs a test with large values on purpose, which is why the hidden tests have one.

**What overflow looks like.** With 3 shops of `10^9` each, the true answer is `3000000000`. A Java solution with `int` sums prints `2000000000`. The block of all 3 shops sums to `3000000000`, which wraps to `-1294967296` (the true value minus `2^32`), so the program throws that block away and keeps the block of 2 shops instead. Nothing crashes and nothing warns: the answer is just quietly too small.

[[code-tabs]]

The C++ and Java code match step by step: read `n` and the profits, run both Kadanes and the total in 1 loop, then pick with 1 `if`. The C version does not even store the array: it reads each profit, updates the 5 numbers and forgets it. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly; our sums stay below `2 · 10^14` in size, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch the best and the worst block ending at each shop, the best and worst straight block so far, and the running total, and then the final pick.

[[visual:ring-block-dry-run]]

The best straight block stays at 4 until shop 7 lifts it to 6. The worst straight block falls to -8 at shop 3 and to -11 at shop 6. The total ends at -1, and the wrapped option `-1 - (-11) = 10` wins.

**Time complexity:** O(n): 1 pass with a constant number of steps per shop. For `n = 2 · 10^5` that is about `10^6` simple steps, against `4 · 10^10` for the brute force.

**Space complexity:** O(1) beyond reading the input. The C version keeps only 5 numbers; the C++, Java and Python versions keep the array only because they read it first.

Interesting observations:

- **A ring problem can often be turned into a line problem by looking at the complement.** The best wrapped block is the ring minus the worst straight block.
- **Kadane works for the minimum too.** Swap `max` for `min` and you get the worst block. Running both in 1 pass costs nothing extra.
- **The empty block hides inside the complement.** Whenever an answer is "total minus something", ask whether the something can be everything.
- **Doubling the array is not free.** It makes every ring block a line block, but it also makes fake blocks longer than `n`. Doubling is only safe when the length is limited, for example with a fixed window.
- **The whole ring is a straight block.** So the wrapped side never needs to consider "take everything", and the 2 options together cover every block exactly.

How we tested it:

- The brute force, trying every start and length, checked every small test.
- Rings of 1 shop check the loop that never runs.
- Rings where every shop loses, including all equal losses and the smallest value `-10^9`, catch printing 0.
- Rings where every shop gains, and rings like `5 -1 5`, catch doubling the array without a length limit.
- Rings with big gains at both ends and losses in the middle catch treating the shops as a line.
- Rings with gains in the middle and losses at the ends check that the wrapped option does not win by mistake.
- 3 shops of `10^9`, and 7 · 10^4 shops of `10^9`, push the sums past `2^31 - 1` (up to `7 · 10^13`) and catch `int`.
- 2 · 10^5 shops catch the O(n^2) brute force.

Common mistakes:

- Printing `max(bestHi, total - bestLo)` with no all-negative check, which prints 0.
- Starting `best` at 0 instead of the first value (or minus infinity) in any Kadane.
- Running Kadane on the doubled array, so a block takes a shop twice.
- Forgetting the wrap and solving the straight line only.
- Keeping `total` in an `int` while the block sums are 64-bit: `total - bestLo` then overflows.
- Using `max` in the min Kadane by copy and paste, so `lo` is really another `hi`.

Related problems in this chapter: `best-stretch-min-length-k` (the best block with a lower limit on its length, done with prefix sums and a running minimum), `repeated-tape-best-sum` (a line written out many times, where blocks may cross copies) and `two-disjoint-best-stretches` (2 blocks that may not overlap).

Interview follow-ups:

- **How do you also print which shops form the block?** Track the start index whenever `hi` starts fresh, and the start of the worst block whenever `lo` starts fresh. For the wrapped case, the block is the shop after the worst block's end, going around to the shop before its start.
- **What if the block may have at most `k` shops?** The complement trick no longer works, because the complement has its own length limit. Use prefix sums on the doubled line and, for each end, the smallest prefix within the last `k` positions. A monotonic deque keeps that minimum in O(1) per step, so the total is O(n).
- **What if we want the smallest circular block sum instead?** Swap the roles: the answer is `min(bestLo, total - bestHi)`, with the mirror exception when every value is positive.
- **What if the shops form a ring and we need the best block of at least `k` shops?** On the line, that is the method of `best-stretch-min-length-k`. On the ring, a wrapped block of at least `k` shops is the ring minus a straight block of at most `n - k` shops, which needs the windowed minimum from the follow-up above.
- **Could the empty block be allowed?** Then the answer is `max(0, the formula)`, and the all-negative exception disappears: the empty block is the honest answer for an all-loss ring.

**Revision card:** answer = `bestHi` if `bestHi < 0`, else `max(bestHi, total - bestLo)`; both Kadanes and the total in 1 pass; 64-bit; never double the array without limiting the length.

**On a ring, the best block that wraps is the whole ring minus the worst block that does not: but when that worst block is the whole ring, you are looking at the empty block, so fall back to the best straight block.**
