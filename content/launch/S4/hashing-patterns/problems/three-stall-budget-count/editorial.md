## Problem

**Given `n` prices `a[1..n]` and a budget `T`, count the choices of 3 different positions `i < j < k` with `a[i] + a[j] + a[k] = T`. Equal prices at different stalls are different choices.**

```
Input:
6 10
2 5 3 5 2 3

Output:
8
```

Only the prices 2, 3 and 5 add up to 10 (`2 + 3 + 5`). Each of these prices sits at 2 stalls: price 2 at stalls 1 and 5, price 3 at stalls 3 and 6, price 5 at stalls 2 and 4. A choice picks 1 stall of each price, so there are `2 · 2 · 2 = 8` choices.

## Understand The Problem

Let's not jump to code. The word "choice" carries 2 rules, and both matter for the count.

**Rule 1: a choice is a set of 3 stalls.** Irfan does not care about the order of his visits, so "stall 1, then 3, then 2" is the same choice as "stall 2, then 1, then 3". To count each set once, we always name the stalls in increasing order: `i < j < k`. That is the only reason the order appears in the statement.

**Rule 2: stalls are counted, not prices.** If 2 stalls both sell for 5 rupees, picking 1 of them or the other gives 2 different choices. So the answer depends on how many stalls have each price, not only on which prices exist.

And 1 rule that is easy to forget:

- **A stall is used at most once.** For `T = 6` and a single stall with price 2, `2 + 2 + 2` is not a choice. With 3 stalls of price 2 it is exactly 1 choice.

Here is Sample 1 with positions:

| stall | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| price | 2 | 5 | 3 | 5 | 2 | 3 |

The 8 choices are every `{x, y, z}` with `x ∈ {1, 5}` (price 2), `y ∈ {3, 6}` (price 3) and `z ∈ {2, 4}` (price 5), written in increasing order. For example `{1, 2, 3}`, `{1, 3, 4}`, `{2, 5, 6}` and `{4, 5, 6}`.

> **Note:** "i < j < k" in a counting problem is almost always a way to say "count each set once". It is not a constraint on the prices. Before coding, ask: "if I list the 3 positions in any order, do I get the same thing?" If yes, the order is bookkeeping, and you are free to fix whichever position helps you most.

The shape of the solution, before we know it:

```
read n, T and the prices -> fix 1 position -> count the matching pairs for the other 2 with a hash map -> add up -> print
```

### Questions about the input

- How many stalls? **From 1 to 4000.** With fewer than 3 stalls there is no choice at all.
- How big is a price? **From 1 to 10^9.** Prices are positive, and they can repeat.
- How big is the budget? **From 1 to `3 · 10^9`.** That alone is more than a 32-bit `int` holds (`2,147,483,647`), so read `T` into `long long` or `long`.
- Is there a promise that some choice exists? **No.** The answer can be 0.

### Questions about the output

- How many numbers? **1,** the number of choices.
- How big can it get? If all 4000 prices are equal and `T` is 3 times that price, every set of 3 stalls works: `4000 · 3999 · 3998 / 6 = 10658668000`, about `1.07 · 10^10`. **That needs 64 bits.**
- Can the sums overflow inside the code? `a[j] + a[k]` is at most `2 · 10^9`, and `T - a[j] - a[k]` is between about `-2 · 10^9` and `3 · 10^9`. Neither fits in `int`. Keep them in 64 bits too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count some cases by hand.

**Example 1:** Sample 1, `T = 10`, prices `2 5 3 5 2 3` → `8`.

**Why this example?** Every price that matters appears twice, so the answer is a product of counts. A solution that only remembers whether a price exists finds 1 way instead of 8.

**Example 2:** `T = 300`, prices `100 100 100 100` → `4`.

**Why this example?** All 3 stalls of a choice have the same price. The count is "how many ways to pick 3 of 4 stalls", which is 4. A solution that lets 1 stall play 2 roles finds more.

**Example 3:** `T = 3000000000`, prices `1000000000 1000000000 1000000000` → `1`.

**Why this example?** It is the largest budget. Reading `T` into an `int`, or adding 2 prices in an `int`, breaks here.

**Example 4:** `T = 6`, prices `2 1 4 2` → `0`.

**Why this example?** `2 + 2 + 2 = 6`, but there are only 2 stalls with price 2, and a stall cannot be used twice. `1 + 4 + ...` would need another 1. So no choice works.

Let's start from the first triple and count Example 1 the slow way, to see the structure. We need `a[i] + a[j] + a[k] = 10`. Prices are 2, 3 and 5; the only multiset of 3 of them that makes 10 is `{2, 3, 5}`. `5 + 5` already needs a 0, `3 + 3` needs a 4, `2 + 2` needs a 6. So every choice is 1 stall of price 2, 1 of price 3, 1 of price 5: `2 · 2 · 2 = 8`.

That reasoning worked because we grouped stalls by price. Now let's do it the way a program would, 1 position at a time, and see what repeats.

**Fix the middle stall.** Take the middle position `j` of the triple. For every right stall `k > j`, the left stall `i < j` must have exactly the price `T - a[j] - a[k]`. So the question for each pair `(j, k)` is: **how many stalls left of `j` have this price?** That is a count of a value in a prefix: a hash map question.

Let's run it on Example 1 with 0-based positions (`a = 2 5 3 5 2 3`) and a map `before` of the prices left of `j`:

- `j = 0`, price 2. `before` is empty. Nothing can be found. Then add price 2: `before = {2: 1}`.
- `j = 1`, price 5. Right stalls `k = 2..5` have prices 3, 5, 2, 3, so the left price must be `10 - 5 - 3 = 2`, `0`, `3`, `2`. `before` has 1 stall of price 2, found twice (for `k = 2` and `k = 5`): 2 choices. Add price 5: `before = {2: 1, 5: 1}`.
- `j = 2`, price 3. Right prices 5, 2, 3 need left prices `2`, `5`, `4`. Found: 1 (price 2) + 1 (price 5) = 2. Total 4. Add 3.
- `j = 3`, price 5. Right prices 2, 3 need `3`, `2`. Found 1 + 1 = 2. Total 6. Add 5: now `before` has 5 twice.
- `j = 4`, price 2. Right price 3 needs `5`. `before` has price 5 at 2 stalls: 2 choices. Total 8. Add 2.
- `j = 5`, price 3. No right stalls. Total stays 8.

Total 8, as expected. And every choice was found exactly once: at its middle stall.

Observations:

- **Fixing 2 positions determines the third price.** This is the complement idea of the lesson, with `T - a[j] - a[k]` instead of `T - x`.
- **The map must count, not just remember.** At `j = 4` the needed price 5 sits at 2 left stalls, and both are valid choices.
- **The map must hold exactly the stalls left of `j`.** Not `j` itself, not anything to its right. Then `i < j < k` holds automatically.
- **Each triple has exactly 1 middle.** So counting at the middle counts each triple once, with no division and no double counting.

**A wrong turn first.** "I just need to know if the left price exists", someone says, and keeps a set of left prices instead of a map of counts. On Example 1 at `j = 4` the set says "yes, 5 is on the left", and the code adds 1. **But this gives the wrong answer!** There are 2 stalls with price 5 on the left (positions 1 and 3, stalls 2 and 4), so 2 choices. Over the whole sample the set version finds 7 instead of 8. **Lesson: when the problem counts positions, the map must hold how many positions have each value. A set answers "is it there?", and this problem asks "how many?".**

**A second wrong turn.** Another person updates the map at the top of the loop: first add `a[j]` to `before`, then scan the right stalls. It looks tidy. On Example 2 (`100 100 100 100`, `T = 300`), at `j = 0` the map already holds stall 0's price when we look for `300 - 100 - 100 = 100`, and it finds stall 0 itself. That counts the "choice" `{0, 0, k}`, which uses stall 0 twice. **But this gives the wrong answer!** The code prints 10 instead of 4. **Lesson: in a "count with earlier items" loop, the current item joins the map only after it has been used as the current item. Look, then add.**

**A third wrong turn.** A clever-looking idea: put the sum of every pair of stalls into a map `pairSum`, then for every stall `k` add `pairSum[T - a[k]]`, and divide by 3 at the end because each triple is found from each of its 3 stalls. On Example 2 every pair sums to 200, so `pairSum = {200: 6}`, and every stall finds `pairSum[200] = 6`: `4 · 6 = 24`, divided by 3 is 8. **But this gives the wrong answer!** The answer is 4. The pairs counted for stall `k` include pairs that contain `k` itself, like `(k, x)`, which use stall `k` twice. Each stall finds 3 such bad pairs here: `4 · 3 = 12` bad finds, and `(24 - 12) / 3 = 4` is the true answer. Fixing that needs a correction for every stall, and the map holds up to `n² / 2` sums. **Lesson: when you precompute over the whole array, the item you stand on is inside your own data. Building the map step by step, so that it only holds items on 1 side, removes that problem for free.**

### Brute force

Try every triple:

```
ways = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        for k = j+1 .. n-1:
            if a[i] + a[j] + a[k] == T: ways += 1
print ways
```

It is clearly correct: it checks every set of 3 different stalls exactly once, in increasing order.

How slow is it? The number of triples is `n(n - 1)(n - 2) / 6`. For `n = 4000` that is about `1.07 · 10^10`. Even at 1 simple step per nanosecond that is more than 10 seconds of work; our C++ version of it runs about 6 seconds on the largest tests, against a limit of 1 second. It is a fine checker for small tests, and that is all.

Where is the waste? The innermost loop scans all `k` just to find the positions whose price equals 1 fixed number, `T - a[i] - a[j]`. Scanning to count copies of a value is exactly what a hash map replaces with 1 look-up.

### Optimal

Fix the middle position `j`, scan the right position `k`, and look up the left position in a map.

1. Keep a hash map `before`: price → number of stalls `i < j` with that price. It starts empty.
2. For `j = 0, 1, ..., n - 1`:
   - for every `k = j + 1 .. n - 1`, add `before[T - a[j] - a[k]]` to the answer (0 if missing);
   - then add 1 to `before[a[j]]`.
3. Print the answer.

That is `n(n - 1) / 2` look-ups: about `8 · 10^6` for `n = 4000`. Each is O(1) on average.

Let's look at the work for Example 1 as a table (0-based):

| `j` | `a[j]` | needed left prices for `k > j` | found | total | `before` after |
|---|---|---|---|---|---|
| 0 | 2 | 3, 5, 3, 6, 5 | 0 | 0 | `{2: 1}` |
| 1 | 5 | 2, 0, 3, 2 | 2 | 2 | `{2: 1, 5: 1}` |
| 2 | 3 | 2, 5, 4 | 2 | 4 | `{2: 1, 3: 1, 5: 1}` |
| 3 | 5 | 3, 2 | 2 | 6 | `{2: 1, 3: 1, 5: 2}` |
| 4 | 2 | 5 | 2 | 8 | `{2: 2, 3: 1, 5: 2}` |
| 5 | 3 | (none) | 0 | 8 | `{2: 2, 3: 2, 5: 2}` |

The answer is 8. Note the row `j = 1`: the needed price 0 does not exist (prices are at least 1), and the look-up simply returns 0. Negative needed prices are handled the same way.

Let's also check Example 2, `100 100 100 100` with `T = 300`, where every needed price is `300 - 100 - 100 = 100`:

- `j = 0`: 3 right stalls need 100, `before` is empty: 0. Add 100: `{100: 1}`.
- `j = 1`: 2 right stalls need 100, `before` has 1: `1 + 1 = 2`. Add: `{100: 2}`.
- `j = 2`: 1 right stall needs 100, `before` has 2: 2. Total 4. Add: `{100: 3}`.
- `j = 3`: no right stalls.

Total 4, the number of ways to pick 3 of 4 stalls. Because `a[j]` joins the map only after its own scan, no stall is ever counted as its own left partner.

**Why is it correct?** Take any valid choice `i < j < k`. When the loop is at this `j` and the inner loop at this `k`, the map `before` holds the prices of exactly the stalls `0..j-1`, and stall `i` is one of them with price `a[i] = T - a[j] - a[k]`. So this choice is 1 of the `before[T - a[j] - a[k]]` choices added at that moment. Conversely, every stall counted there is some `i < j` with the right price, so it gives a valid choice `i < j < k`. Each valid choice has 1 middle `j` and 1 right stall `k`, so it is counted exactly once.

**Why fix the middle, and not the first or the last?** Any position can be fixed, but the middle splits the triple into "something on the left" and "something on the right", and the left part grows by 1 stall per step, which is the easiest map to keep. If you fix the first stall `i` instead, you need the counts of prices in a range `j..n-1` that changes as `j` moves, and that needs a second map that you shrink as you go. It works, but it is easier to get wrong. Fixing the middle needs 1 map that only grows.

**C++.**

```cpp
unordered_map<long long, int> before;
before.reserve(2 * n);
long long ways = 0;
for (int j = 0; j < n; j++) {
    long long found = 0;
    for (int k = j + 1; k < n; k++) {
        auto it = before.find(T - a[j] - a[k]);
        if (it != before.end()) found += it->second;
    }
    ways += found;
    before[a[j]]++;
}
```

`a`, `T` and the key `T - a[j] - a[k]` are all `long long`. We use `find` for the look-up, not `before[...]`, because `before[x]` would insert every needed price as a new key with count 0, which can grow the map to millions of useless entries and slow everything down. `reserve(2 * n)` sizes the map once, since it never holds more than `n` keys.

**Java.**

```java
HashMap<Long, Integer> before = new HashMap<>();
long ways = 0;
for (int j = 0; j < n; j++) {
    long found = 0;
    for (int k = j + 1; k < n; k++) {
        Integer c = before.get(T - a[j] - a[k]);
        if (c != null) found += c;
    }
    ways += found;
    before.merge(a[j], 1, Integer::sum);
}
```

`a` is a `long[]` and `T` a `long`, so `T - a[j] - a[k]` is a `long`, boxed to `Long` for the look-up. `get` returns `null` for a missing key, so we check before adding. Boxing costs time, but `8 · 10^6` look-ups still run in a fraction of a second, well under the Java limit.

**Another O(n²) way: sort and 2 pointers.** Sort the prices, fix the first index `i`, and move 2 pointers inward over the rest to find pairs with sum `T - a[i]`. It also runs in O(n²), with no hash map. But with repeated prices you must count whole blocks of equal values at once (and use `c · (c - 1) / 2` when both pointers sit in the same block), which is where many people slip. The map version handles repeats with no special cases, which is why we use it here.

## Writing The Solution

Sanity checks before the code:

- Are `T`, the prices, the needed price and the answer all 64-bit?
- Does the map hold **counts**, not just presence?
- Is `a[j]` added to the map **after** the scan over `k`, never before?
- Does the inner loop start at `k = j + 1`, so `k` is never `j`?
- Is a missing key treated as 0, without inserting it into the map?
- With `n < 3`, do the loops simply find nothing and print 0?

**About the time.** The double loop makes `n(n - 1) / 2 ≈ 8 · 10^6` look-ups for `n = 4000`. In C++ that takes well under 0.1 seconds. The input is tiny (at most 4000 numbers), so reading speed does not matter here; the look-ups do. That is also why `find` matters: `before[x]` for every needed price would insert millions of keys.

**About Python.** A plain double loop in Python with `dict.get` makes 8 · 10^6 interpreted steps, which takes a few seconds. The reference builds the list of needed prices for each `j` with a comprehension and counts them with `sum(map(before.get, need, repeat(0)))`: `map` calls `get(key, 0)` for every key inside the C code of the interpreter, so the same work runs several times faster. It is the same algorithm, just with the inner loop pushed into built-in functions.

**Test it against the brute force.** For this problem a stress test is cheap and very effective: a short script makes random inputs with `n` up to 12 and prices from 1 to 5 (small prices give many equal values and many triples), runs the fast solution and the triple loop on each, and stops at the first difference. Within a few dozen inputs it catches a set instead of counts, and adding `a[j]` too early, because both bugs need only 1 repeated price to show. It will not catch an `int` answer, since small inputs have small answers; that needs a hand-made test with 4000 equal prices, which is why the hidden tests include one.

[[code-tabs]]

The C++ and Java code match line by line: read `n`, `T` and the prices, then for each middle stall scan the right stalls, add the counts of the needed prices, and finally add the middle price to the map. C has no hash map, so the C version writes a small one: an array of 8192 slots with linear probing, which is plenty for at most 4000 keys. In JavaScript every price, `T` and every needed price are below `2^53`, so ordinary `Number` keys in a `Map` are exact, and the answer (at most about `1.07 · 10^10`) is exact too.

## Testing / Reflection

Let's run the code on Sample 1. For each middle stall we see the list of needed left prices, how many of them the map finds, and then the middle stall joining the left side.

[[visual:three-stalls-dry-run]]

The choices found per middle stall are 0, 2, 2, 2, 2 and 0, for a total of 8. The map ends with every price counted twice.

**Time complexity:** the double loop makes `n(n - 1) / 2` look-ups, each O(1) on average, so O(n²) in all: about `8 · 10^6` steps for `n = 4000`, against about `1.07 · 10^10` for the brute force.

**Space complexity:** O(n) for the map, which holds at most `n` different prices.

Interesting observations:

- **3 positions, fix 1, scan 1, look up 1.** Going from pairs to triples adds 1 loop, not 2: the hash map always saves 1 loop.
- **The middle is the natural position to fix.** The map of "everything to the left" only grows, and `i < j < k` is built into the order of the loop.
- **Counting positions needs counts.** A set is enough for "does a triple exist?", never for "how many triples?".
- **The answer can be far larger than n.** 4000 stalls give up to about `10^10` choices; the type of the answer must be chosen from the worst case, not from `n`.
- **A needed price can be impossible.** It can be 0 or negative; the look-up just finds nothing.

How we tested it:

- The brute force, trying every triple, checked every small test.
- Repeated prices (Sample 1, `1 1 3 1 3`, prices of only 2 kinds) catch a set instead of counts.
- Equal prices with `T` equal to 3 times the price catch adding the middle stall before the scan.
- 4000 equal prices (`10658668000` choices) catch an `int` answer.
- Prices near `10^9` with `T` near `3 · 10^9` catch `int` sums and an `int` budget.
- Budgets below every sum, and above every sum, check that 0 is printed.
- 4000 stalls in several shapes catch the O(n³) brute force, which needs about 6 seconds.

Common mistakes:

- Adding `a[j]` to the map before scanning the right stalls.
- Using a set of prices instead of a map of counts.
- Keeping the answer, `T` or `T - a[j] - a[k]` in a 32-bit `int`.
- Looking up with `map[x]` in C++, which inserts every needed price and floods the map.
- Fixing the first index and forgetting to remove stalls from a "right side" map as `j` moves.

Related problems in this chapter: `tiffin-pair-earliest` (the 2-number version: the complement `T - x` in a map), `sum-divisible-pairs-count` (pairs whose remainders complete each other) and `xor-partner-pairs` (pairs whose partner is `a[i] XOR x`).

Interview follow-ups:

- **What if we need 4 stalls?** Walk the third position `k` from left to right with a map of the sums `a[i] + a[j]` for `i < j < k`. For every `l > k`, add `pairs[T - a[k] - a[l]]`; then put every sum `a[i] + a[k]` with `i < k` into the map. That is O(n²) look-ups and inserts, but the map can hold up to `n² / 2` sums, so ask about memory first.
- **What if the 3 prices must be different values, not only different stalls?** Work on the distinct prices with their counts and multiply: `cnt[x] · cnt[y] · cnt[z]` for `x < y < z`.
- **What if we want triples with sum at most `T`?** A map no longer helps, since many prices qualify. Sort and use 2 pointers: for each `i`, count pairs with sum at most `T - a[i]` in O(n).
- **What if `n` were 10^5?** O(n²) is 5 · 10^9, too slow. If prices are small (say at most 10^5), count prices in an array and combine pair sums with a convolution (FFT), handling repeated stalls with care.
- **What if we only need to know whether a choice exists?** The same loop works, and you can stop at the first find. Then a set really is enough.

**Revision card:** fix the middle `j`; `before` = counts of prices left of `j`; for every `k > j` add `before[T - a[j] - a[k]]`; then `before[a[j]] += 1`; O(n²); 64-bit everywhere; never add before the scan, never a set, never `int`.

**When a triple must hit a target, fix the middle position, let the right position run, and let a hash map of the left side answer "how many?" in 1 step.**
