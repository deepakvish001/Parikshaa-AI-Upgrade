## Problem

**Given `n ≤ 20` dishes, each with a weight `w[i]` and a taste `t[i]`, answer `q` questions: for a dabba that carries at most `C` grams, print the largest total taste of a set of dishes whose total weight is at most `C`.**

```
Input:
3 4
4 6
3 4
2 5
8
3
1
20

Output:
11
5
0
15
```

Dish 0 weighs 4 and tastes 6, dish 1 weighs 3 and tastes 4, dish 2 weighs 2 and tastes 5. With 8 grams, dishes 0 and 2 weigh 6 and taste 11. With 3 grams, dish 2 alone tastes 5. With 1 gram nothing fits, so the answer is 0. With 20 grams all 3 dishes fit, for a taste of 15.

## Understand The Problem

This looks like the knapsack problem from a textbook, and it is one. But 2 numbers in the constraints change everything: **`n` is at most 20**, and the weights go up to **`10^9`**. The first one is a gift, and the second one closes the usual door.

The usual knapsack table has 1 column per possible weight. Here a weight can be a billion grams, and a capacity can be `2 · 10^10`. A table with that many columns does not fit in any memory. So the textbook table is out. What is left? With only 20 dishes, the number of different packs is `2^20 = 1048576`, about a million. **A million packs is small enough to list, every single one.** That is the door this chapter opens.

Let's name the parts.

- **A pack** is a set of dishes. We write it as a **mask**: bit `i` is 1 when dish `i` is in the pack. Bits are numbered from 0, the lowest bit first. Dish 0 is bit 0, which is worth 1; dish 2 is bit 2, which is worth 4.
- **The weight of a pack** is the sum of `w[i]` over its dishes, and **its taste** is the sum of `t[i]`.
- **A question** gives a capacity `C`. A pack fits when its weight is `≤ C`. The answer is the best taste among the packs that fit.

Here are all 8 packs of Sample 1:

| mask | binary | dishes | weight | taste |
|---|---|---|---|---|
| 0 | 000 | none | 0 | 0 |
| 1 | 001 | 0 | 4 | 6 |
| 2 | 010 | 1 | 3 | 4 |
| 3 | 011 | 0, 1 | 7 | 10 |
| 4 | 100 | 2 | 2 | 5 |
| 5 | 101 | 0, 2 | 6 | 11 |
| 6 | 110 | 1, 2 | 5 | 9 |
| 7 | 111 | 0, 1, 2 | 9 | 15 |

For `C = 8`, the packs that fit are all except mask 7 (weight 9). Among them the best taste is 11, mask 5. Notice that mask 3 is heavier (7 grams) but tastes less (10). **A heavier pack is not always a better pack.** Keep that in mind; it is the trap of this problem.

> **Note:** The empty pack, mask 0, is a real pack. It weighs 0, so it fits every capacity, even `C = 0`. That is why every question has an answer, and why the answer is 0 when no dish fits.

The shape of the solution, before we know it:

```
read n, q and the dishes -> prepare something from all 2^n packs -> answer each C fast -> print q lines
```

### Questions about the input

- How many dishes? **From 1 to 20.**
- How many questions? **From 1 to 5 · 10^4.**
- How big are a weight and a taste? **From 1 to 10^9.** Never 0, so every dish adds something.
- How big is a capacity? **From 0 to 2 · 10^10.** That is more than an `int` holds, so even reading it needs a 64-bit type.
- Can 2 dishes be the same? **Yes.** 2 dishes with the same weight and taste are still 2 different dishes, and a pack can take both.

### Questions about the output

- How many lines? **1 per question, `q` lines.**
- Can the answer be 0? **Yes,** when every dish is heavier than `C`.
- How big can the answer be? At most `20 · 10^9 = 2 · 10^10`, all 20 dishes at the largest taste. **That needs 64 bits:** `long long` in C++, `long` in Java. The weights add up the same way, so the pack weights need 64 bits too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few questions by hand.

**Example 1:** Sample 1, the dishes `(4, 6)`, `(3, 4)`, `(2, 5)` with capacities 8, 3, 1, 20 → `11`, `5`, `0`, `15`.

**Why this example?** It has the trap built in: with 8 grams, the heaviest pack that fits (mask 3, 7 grams, taste 10) is not the tastiest (mask 5, 6 grams, taste 11). It also has a capacity where nothing fits (1 gram) and one where everything fits (20 grams).

**Example 2:** 1 dish `(5, 7)` with capacities 4 and 5 → `0`, `7`.

**Why this example?** The capacity 5 is exactly the weight of the dish. The statement says a weight equal to the capacity fits, so the answer is 7, not 0. This is the place where `<` and `≤` part ways.

**Example 3:** 3 dishes, each `(10^9, 10^9)`, with capacities 3000000000 and 2999999999 → `3000000000`, `2000000000`.

**Why this example?** All 3 dishes weigh 3 billion grams together. That is more than `2^31 − 1 = 2147483647`, so a solution that keeps weights in a 32-bit `int` sees a negative weight and gets this wrong.

**Example 4:** 3 dishes `(1, 10)`, `(5, 1)`, `(5, 1)` with capacity 10 → `11`.

**Why this example?** The pack of dishes 1 and 2 weighs exactly 10 and tastes only 2. The pack of dishes 0 and 1 weighs 6 and tastes 11. Again the best pack is not the heaviest one that fits, and here the gap is large.

Let's start from mask 0 and build Example 1 by hand, 1 pack at a time.

- Mask 0 is empty: weight 0, taste 0.
- Mask 1 is dish 0 alone: weight 4, taste 6.
- Mask 2 is dish 1 alone: weight 3, taste 4.
- Mask 3 is dishes 0 and 1. We do not have to add both again: mask 3 is mask 2 plus dish 0. So its weight is `3 + 4 = 7` and its taste is `4 + 6 = 10`.
- Mask 4 is dish 2 alone: weight 2, taste 5.
- Mask 5 is mask 4 plus dish 0: weight `2 + 4 = 6`, taste `5 + 6 = 11`.
- Mask 6 is mask 4 plus dish 1: weight `2 + 3 = 5`, taste `5 + 4 = 9`.
- Mask 7 is mask 6 plus dish 0: weight `5 + 4 = 9`, taste `9 + 6 = 15`.

Then the questions. For `C = 8`, look at every row with weight `≤ 8` and take the largest taste: 11. For `C = 3`: masks 0, 2 and 4 fit, with tastes 0, 4 and 5, so 5. For `C = 1`: only mask 0, so 0. For `C = 20`: all, so 15.

Observations:

- **Every pack is a smaller pack plus 1 dish.** In the hand run, each mask was "the mask without its lowest dish" plus that dish. The smaller mask is a smaller number, so it was already done.
- **A question only cares about weight `≤ C`.** If we sort the packs by weight, the packs that fit are exactly a prefix of the sorted list.
- **The answer is the best taste in that prefix.** Not the taste of the last pack in the prefix: the best one anywhere in it.
- **The packs do not depend on the question.** All 4 questions used the same table. Only the cut point moved.

**A wrong turn first.** After sorting the packs by weight, it feels natural to take the last pack that fits and print its taste: "the heaviest pack I can carry is the fullest, so it must be the best". On Example 1 with `C = 8`, the sorted weights are `0, 2, 3, 4, 5, 6, 7, 9`, and the last 1 that fits is 7, mask 3, taste 10. **But this gives the wrong answer!** The answer is 11, from mask 5, which weighs 6. Weight and taste are not tied together: a heavy dish can taste of very little. **Lesson: when a question asks for the best value in a range, a sorted order by another key does not hand you the best value at the end of the range. Keep the best value so far, a prefix maximum.**

**A second wrong turn.** In the binary search, someone writes `weight < C` because "the dabba must not overflow". On Example 2 with `C = 5`, the dish weighs exactly 5 and is thrown out, so the answer comes out 0. **But this gives the wrong answer!** The statement says a weight equal to the capacity fits. **Lesson: read "at most" as `≤` and test the exact boundary with a sample, every time.**

### Brute force

The plain way: for each question, go through all `2^n` masks, add up each mask's dishes bit by bit, and keep the best taste among those that fit.

```
for each capacity C:
    best = 0
    for mask = 0 .. 2^n - 1:
        weight = taste = 0
        for i = 0 .. n - 1:
            if bit i of mask is 1: weight += w[i], taste += t[i]
        if weight <= C: best = max(best, taste)
    print best
```

It is clearly correct: every pack is tried, and the best one that fits is kept. It uses 64-bit sums.

How slow is it? Each question costs `2^n · n` steps: `1048576 · 20`, about `2 · 10^7`. That alone is fine for 1 question. But there are up to `5 · 10^4` questions, so the total is about `10^12` steps. Even a fast machine does around `10^9` simple steps per second, so this needs many minutes against a 1 second limit. It is a good checker for small tests and nothing more.

Where is the waste? 2 places. First, inside 1 question, the sum of every mask is rebuilt from scratch, `n` steps each, although most of the work was already done for a smaller mask. Second, across questions, the same `2^n` packs are listed again and again, although they never change. Both wastes can go.

### Optimal

**Step 1: every pack in O(1), by the lowest set bit.** Take any non-empty mask. Its lowest set bit is `low = mask & -mask`. In two's complement, `-mask` flips every bit above the lowest 1 and keeps that 1, so the AND leaves exactly the lowest 1. The dish of that bit is `i`, the number of trailing zeros of `low`. Remove it: `rest = mask ^ low`. Now `rest` is a smaller number than `mask`, so if we fill the masks in increasing order, `rest` is already done:

```
wsum[mask] = wsum[rest] + w[i]
tsum[mask] = tsum[rest] + t[i]
```

That is 1 addition per mask instead of `n`, so all `2^n` packs cost about `10^6` steps.

Let's check it on mask 6 = `110`. `-6` in binary ends in `...010`, so `6 & -6 = 010 = 2`, the lowest set bit. `i = 1`, dish 1. `rest = 6 ^ 2 = 4 = 100`, which is dish 2 alone, already built: weight 2, taste 5. So mask 6 weighs `2 + 3 = 5` and tastes `5 + 4 = 9`. Same as the hand run.

**Step 2: sort the packs by weight.** After sorting, the packs that fit a capacity `C` are a prefix of the list: all packs up to the last 1 with weight `≤ C`.

**Step 3: keep a prefix maximum.** Walk the sorted packs from light to heavy and keep the best taste seen so far. The answer for `C` is that running best at the end of the prefix. We store it in a small form: we keep a pack only when its taste beats every lighter pack, and record its weight in `ws` and its taste in `bs`. We start with the empty pack, `ws[0] = 0` and `bs[0] = 0`. A pack whose taste does not beat the best so far can never be an answer, because a lighter pack is at least as tasty, so we drop it.

On Example 1 the sorted packs are:

| weight | 0 | 2 | 3 | 4 | 5 | 6 | 7 | 9 |
|---|---|---|---|---|---|---|---|---|
| taste | 0 | 5 | 4 | 6 | 9 | 11 | 10 | 15 |
| kept? | yes | yes | no | yes | yes | yes | no | yes |

So `ws = 0, 2, 4, 5, 6, 9` and `bs = 0, 5, 6, 9, 11, 15`. The pack of weight 3 (taste 4) is dropped because the pack of weight 2 already tastes 5. The pack of weight 7 (taste 10) is dropped because the pack of weight 6 already tastes 11. Each `bs[k]` is the best taste of any pack weighing at most `ws[k]`, and `bs` only grows.

**Step 4: each question by a closed binary search.** Find the last `k` with `ws[k] ≤ C`. Because `ws` is sorted, this is a binary search. We use the closed template of this module: `lo = 0`, `hi = len - 1`, an answer variable `k`, and the loop `while (lo <= hi)`. When `ws[mid] ≤ C`, `mid` is a candidate, so `k = mid` and we look right with `lo = mid + 1`; otherwise we look left with `hi = mid - 1`. Since `ws[0] = 0 ≤ C` always, `k` starts at 0 and is always valid. The answer is `bs[k]`.

Let's run the questions of Example 1:

- `C = 8`: the last `ws[k] ≤ 8` is `ws[4] = 6`, so the answer is `bs[4] = 11`.
- `C = 3`: the last `ws[k] ≤ 3` is `ws[1] = 2`, so `bs[1] = 5`.
- `C = 1`: only `ws[0] = 0` fits, so `bs[0] = 0`.
- `C = 20`: everything fits, `ws[5] = 9`, so `bs[5] = 15`.

All 4 match the hand run.

> **Note:** 2 packs can have the same weight. Then the sort may put either first. If the tastier 1 comes first, the other is dropped. If the less tasty 1 comes first, both are kept with the same weight, and the binary search, which takes the last `ws[k] ≤ C`, lands on the tastier 1. Either way the answer is right, so the sort needs no tie rule.

**C++.**

```cpp
for (int mask = 1; mask < full; mask++) {
    int low = mask & -mask;
    int i = __builtin_ctz(low);
    int rest = mask ^ low;
    wsum[mask] = wsum[rest] + w[i];
    tsum[mask] = tsum[rest] + t[i];
}
// sort the masks by wsum, then keep a pack only if tsum beats bs.back()
int lo = 0, hi = (int)ws.size() - 1, k = 0;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ws[mid] <= cap) { k = mid; lo = mid + 1; }
    else hi = mid - 1;
}
long long ans = bs[k];
```

`__builtin_ctz` counts the trailing zeros, which is the index of the lowest set bit. `wsum` and `tsum` are `vector<long long>`, so `wsum[rest] + w[i]` is a 64-bit addition.

**Java.**

```java
for (int mask = 1; mask < full; mask++) {
    int low = mask & -mask;
    int i = Integer.numberOfTrailingZeros(low);
    int rest = mask ^ low;
    wsum[mask] = wsum[rest] + w[i];
    tsum[mask] = tsum[rest] + t[i];
}
// key = (weight << 20) | mask sorts the packs by weight with a plain long sort
int lo = 0, hi = len - 1, k = 0;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ws[mid] <= cap) { k = mid; lo = mid + 1; }
    else hi = mid - 1;
}
long ans = bs[k];
```

In Java, sorting a million `Integer` objects with a comparator is slow. A trick keeps it fast: a weight is below `2^35` (at most `2 · 10^10`), and a mask is below `2^20`. So `(weight << 20) | mask` is below `2^55` and fits in a `long`. Sorting these longs with `Arrays.sort` sorts by weight, and the low 20 bits give back the mask.

**Why is it correct?** Every pack is built exactly once, from a pack that was already right, so every `wsum` and `tsum` is right. The packs that fit `C` are exactly the sorted packs with weight `≤ C`, a prefix. The kept list holds, for each kept weight, the best taste among all packs up to that weight, and a dropped pack is never better than a kept lighter pack. The binary search finds the end of the prefix, so `bs[k]` is the best taste among all packs that fit.

**Complexity boxes.** The brute force is `O(q · 2^n · n)`. Building the packs is `O(2^n)`, sorting is `O(2^n · n)` (because `log 2^n = n`), and each question is `O(log 2^n) = O(n)`. So the total is `O(2^n · n + q · n)`, about `2 · 10^7 + 10^6` steps at the limits. Can we avoid the sort? Not in general: the weights are arbitrary, and sorting is how we make "weight `≤ C`" into a prefix. The meet-in-the-middle idea of the next stage splits the dishes into 2 halves to reach `n = 40`; with `n ≤ 20` we do not need it.

## Writing The Solution

If the 4 steps are clear, the code is short. Sanity checks first:

- Do the masks go from 1 to `2^n − 1`, with mask 0 left at weight 0 and taste 0?
- Is `rest = mask ^ low` (or `mask & (mask − 1)`), so it is smaller than `mask` and already filled?
- Are `wsum`, `tsum`, `ws`, `bs` and the capacity all 64-bit?
- Does the kept list start with the empty pack, so `k = 0` is always valid?
- Is the test `ws[mid] <= cap`, with `≤`, not `<`?
- Is the answer `bs[k]`, the prefix maximum, and not the taste of 1 sorted pack?
- Is the input read fast, and the output built in 1 string?

**About memory.** 4 arrays of `2^20` 64-bit numbers are 32 MB, well inside 256 MB. The kept list is at most `2^20 + 1` entries, and usually much shorter.

**About `mask & -mask` in Java and C++.** For an `int` mask below `2^20`, `-mask` is fine: no overflow, because `mask` is far from the smallest `int`. In Python, integers are not 32-bit, but `mask & -mask` still gives the lowest set bit for any positive `mask`, because Python treats negative numbers as if they had infinitely many leading 1 bits.

**Another way to build the packs.** Instead of the lowest bit, some people build the packs by doubling: start with the list `[0]`; for each dish, append a copy of the list with that dish added. After `n` dishes the list has `2^n` entries, and entry `mask` is exactly the pack `mask`, because the dish added in round `i` sits in the upper half of the list, where bit `i` is 1. Both ways cost `O(2^n)`. The lowest-bit way works mask by mask, which is easier to reuse when you need to fill some other value per mask, like the fewest switches of a later problem in this chapter.

**Test it against the brute force.** A stress test with random inputs of up to 8 dishes and small weights finds the heaviest-fit bug at once, because almost every random input has a heavy but bland pack. Use weights from 1 to 20, so many packs share a weight and the ties get tested. The `int` overflow needs big values on purpose, which is what Sample 3 does.

[[code-tabs]]

The C++ and Java code match step by step: read the dishes, build `wsum` and `tsum` by the lowest bit, sort, keep the prefix maximum, and answer each question with the closed binary search. The C version sorts packed keys with `qsort`, like the Java one. JavaScript stores numbers as 64-bit floats, which hold whole numbers exactly up to about `9 · 10^15`, and our totals stay below `2 · 10^10`, so plain numbers are safe there.

## Testing / Reflection

Let's run the code on Sample 1. We watch each pack being built from the pack without its lowest dish, and then each capacity answered by the binary search over the kept packs.

[[visual:tiffin-pack-dry-run]]

The 7 non-empty packs weigh 4, 3, 7, 2, 6, 5 and 9. After the sort, the kept weights are 0, 2, 4, 5, 6, 9 with best tastes 0, 5, 6, 9, 11, 15, and the 4 questions print 11, 5, 0 and 15.

**Time complexity:** `O(2^n)` to build the packs, `O(2^n · n)` to sort them, and `O(n)` per question for the binary search, so `O(2^n · n + q · n)` in all. At `n = 20` and `q = 5 · 10^4` that is about `2 · 10^7` steps, against about `10^12` for the brute force.

**Space complexity:** `O(2^n)` for the pack arrays and the kept list.

Interesting observations:

- **Small `n` is a hint.** `n ≤ 20` almost always means "list all `2^n` subsets". `n ≤ 40` means "split into 2 halves". Large weights with small `n` rule out the weight table of the classic knapsack.
- **The lowest set bit links every mask to a smaller 1.** `mask & -mask` and `mask ^ low` give a parent that is already done when masks go in increasing order. This is the base of most mask loops.
- **Sorting turns a condition into a prefix.** "Weight `≤ C`" becomes "the first `k + 1` packs", and the best of a prefix is a prefix maximum.
- **Dropping packs is safe.** A pack that is heavier and not tastier than some other pack is never an answer. The kept list is a staircase: weights go up and tastes go up.
- **The empty pack is a sentinel.** With it at index 0, the binary search never fails and needs no special case.

How we tested it:

- The brute force checked every small test with up to 10 dishes.
- Capacities equal to the weight of a random pack catch `<` in place of `≤`.
- Dishes whose taste falls as their weight grows make the heaviest fit wrong almost every time.
- Dishes of `10^9` grams and taste, with capacities up to `2 · 10^10`, break 32-bit totals.
- Dishes with only 3 different weights make many ties.
- Weights `2^i · 1000` give every pack its own weight.
- 20 dishes with `5 · 10^4` questions make the per-question scan of all packs run out of time.

Common mistakes:

- Printing the taste of the heaviest pack that fits instead of the best taste up to it.
- Using `<` instead of `≤` against the capacity.
- Keeping pack totals or the capacity in a 32-bit `int`.
- Forgetting the empty pack, so `C = 0` or a tiny capacity has no answer and the binary search returns `-1`.
- Building each pack by a loop over all `n` bits inside a loop over all questions.
- Writing `1 << n` with `n` large in a type that is too small; here `n ≤ 20`, so an `int` is fine.

Related problems in this chapter: `menu-mask-decoder` (read the dishes out of 1 mask), `submask-listing` (walk only the submasks of a mask) and `panel-switch-fewest-presses` (fill a value for every mask by the lowest bit, then answer many queries from the table).

Interview follow-ups:

- **What if each dish can be taken many times?** Then masks no longer describe the packs, and this becomes an unbounded knapsack. With large weights it is a different, harder problem.
- **What if `n` is 40?** `2^40` is too many. Split the dishes into 2 halves of 20, list each half's packs, and for each pack of 1 half binary search the best partner in the other half. That is meet-in-the-middle, in the next stage.
- **What if the weights are small, say at most 1000 in total?** Then the classic knapsack table over weights, `O(n · W)`, is simpler and works for any `n`.
- **What if the question also says "exactly `k` dishes"?** Group the packs by the number of set bits, and keep a separate sorted list and prefix maximum for each count.
- **What if questions come with a minimum taste and ask for the lightest pack?** Sort by taste the other way and keep a suffix minimum of weight; the same staircase, read from the other side.

**Revision card:** `n ≤ 20` → list all `2^n` masks; `sum[mask] = sum[mask ^ low] + item[ctz(low)]`; sort by weight; keep a prefix maximum of taste; closed binary search for the last weight `≤ C`; 64-bit sums; never the heaviest fit, never `<`.

**When a question asks for the best value among the items under a limit, sort by the limit and keep the best value so far; the last item under the limit is not the best one.**
