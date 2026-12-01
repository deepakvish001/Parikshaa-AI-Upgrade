## Problem

**Given `n` sack weights `w[1..n]` in non-decreasing order and a test weight `T`, pick 2 different sacks whose total is as close to `T` as possible. Print the difference and the 2 weights. On a tie, the smaller total wins, then the lighter first sack.**

```
Input:
6 17
2 5 8 11 14 20

Output:
1 2 14
```

No pair makes exactly 17. The totals 16 (2 + 14 and 5 + 11) miss by 1, and nothing does better. Both pairs total 16, so the tie goes to the pair with the lighter sack: 2 and 14.

## Understand The Problem

Let's not jump to code. A "closest" problem has 3 parts: what is measured, what is printed, and what happens on a tie. Let's fix each one.

**What is measured.** For a pair of sacks `i < j`, the distance from the target is `|w[i] + w[j] − T|`. A total of 16 and a total of 18 are both 1 away from 17. The absolute value makes "too light" and "too heavy" count the same.

**What is printed.** 3 numbers: the smallest distance, the lighter weight of the chosen pair, and the heavier one. We print **weights**, not positions. So if 2 sacks both weigh 5 kg, it does not matter which of them we "used".

**What happens on a tie.** The statement gives 2 rules, in order:

- **Same distance: the smaller total wins.** If 16 and 18 are both 1 away from 17, the pair totalling 16 wins.
- **Same total too: the lighter first sack wins.** 2 + 14 and 5 + 11 both total 16, and 2 is lighter than 5, so 2 and 14 win.

These 2 rules make the answer unique. Without them, sample 1 would have 2 right answers, and a judge could not check them with a plain comparison.

One more rule hides in "2 different sacks": **1 sack cannot be used twice.** If `T = 10` and there is 1 sack of 5 kg, then "5 + 5" is not a pair. If there are 2 sacks of 5 kg, it is.

The shape of the solution, before we know it:

```
read n, T, w (sorted) -> look at pairs i < j -> keep the best by (distance, total, lighter weight) -> print it
```

> **Note:** When a problem asks for "the closest", write the tie rule as a tuple before you code: here (distance, total, lighter weight), smallest first. A tuple turns 3 English rules into 1 comparison, and it is hard to get the order of the rules wrong once it is written down.

### Questions about the input

- How many sacks? **From 2 to 2 · 10^5.** So there is always at least 1 pair.
- Is the list sorted? **Yes, non-decreasing.** This is a gift; we will use it.
- Can 2 weights be equal? **Yes.** Equal weights are different sacks.
- How heavy is a sack? **From 1 to 10^9 kg.**
- How big is `T`? **From 1 to 2 · 10^9.** A total of 2 sacks is at most 2 · 10^9, and the distance is at most about 2 · 10^9 too. That is right at the edge of a 32-bit `int`, so we use `long long` / `long` for totals and distances.

### Questions about the output

- Is there always an answer? **Yes.** `n ≥ 2`.
- Can the distance be 0? **Yes,** when a pair hits `T` exactly. We still print 0 and the pair.
- Can several outputs be right? **No.** The 2 tie rules fix the weights.

Short questions, but each one shapes the code: the 64-bit type, the loop condition (2 different sacks), and the order of the comparisons.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, T = 17`, weights `2 5 8 11 14 20` → `1 2 14`.

**Why this example?** No pair hits `T`, 2 pairs tie on the same total, and the best pair is not 2 neighbours. It has 15 pairs, few enough to check by hand.

**Example 2:** `n = 4, T = 12`, weights `3 4 7 10` → `1 4 7`.

**Why this example?** It has a tie between a total below `T` (4 + 7 = 11) and a total above it (3 + 10 = 13). Both are 1 away. The rule "smaller total wins" picks 11. A solution that reverses the rule prints `1 3 10`.

**Example 3:** `n = 3, T = 10`, weights `1 5 10` → `1 1 10`.

**Why this example?** The middle sack, 5, would hit 10 exactly if it could be used twice. It cannot. The real best is 1 + 10 = 11. A loop that lets the 2 pointers meet and add `w[l] + w[l]` prints `0 5 5`, a pair that does not exist.

Let's start from index 0 on Example 1 and try every pair:

- With 2: `2 + 5 = 7` (off by 10), `2 + 8 = 10` (7), `2 + 11 = 13` (4), `2 + 14 = 16` (1), `2 + 20 = 22` (5).
- With 5: `5 + 8 = 13` (4), `5 + 11 = 16` (1), `5 + 14 = 19` (2), `5 + 20 = 25` (8).
- With 8: `8 + 11 = 19` (2), `8 + 14 = 22` (5), `8 + 20 = 28` (11).
- With 11: `11 + 14 = 25` (8), `11 + 20 = 31` (14).
- With 14: `14 + 20 = 34` (17).

The smallest distance is 1, reached by `2 + 14` and `5 + 11`, both totalling 16. The lighter first sack is 2. Answer: `1 2 14`. That is the brute force: try all pairs, keep the best tuple.

Observations:

- **The best pair is not always 2 neighbours.** 2 and 14 sit 4 places apart. Checking only `w[i] + w[i + 1]` is a tempting shortcut, and it is wrong.
- **The list is sorted, so totals are ordered in a useful way.** Fix the left sack: as the right sack gets heavier, the total only grows. Fix the right sack: as the left sack gets heavier, the total only grows.
- **"Too light" and "too heavy" tell us which way to go.** If a total is below `T`, we need a heavier pair. If it is above, a lighter one.

### Brute force

The plain way tries every pair.

```
best = (infinity, 0, 0)
for i = 1 to n:
    for j = i + 1 to n:
        key = (|w[i] + w[j] - T|, w[i] + w[j], w[i])
        if key < best: best = key, remember w[i], w[j]
print best distance, the 2 weights
```

It is correct: `j > i` keeps the sacks different, and comparing tuples applies the 3 rules in order. Because the list is sorted, `w[i] ≤ w[j]`, so `w[i]` is the lighter sack of the pair.

How slow is it? It checks `n · (n - 1) / 2` pairs: for `n = 2 · 10^5`, about **2 · 10^10**. That is many seconds, against a 1 second limit. It is our `brute.py` for small tests.

### Optimal

Use the order. Put `l` on the lightest sack and `r` on the heaviest. Look at the total `s = w[l] + w[r]`, compare it with the best so far, and then decide which sack can be dropped for good.

**If `s < T`:** the pair is too light. Pair the lightest sack `w[l]` with any other sack still in play: they are all at most `w[r]`, so every such total is at most `s`, which is already below `T`. Each of those totals is at least as far from `T` as `s`. So `w[l]` can never beat the pair we just checked, except by being equally good, and we will see below that ties are safe too. Drop `w[l]`: `l++`.

**If `s ≥ T`:** the pair is too heavy, or exact. By the mirror argument, `w[r]` with any lighter partner gives a total at least `s`, so at least as far from `T` above. Drop `w[r]`: `r--`.

Every step checks 1 total and drops 1 sack. When `l` meets `r`, 1 sack is left, and 1 sack cannot make a pair. Stop.

Let's walk Example 1, `2 5 8 11 14 20` with `T = 17`:

- `l = 0, r = 5`: `2 + 20 = 22`, off by 5. Best so far: `(5, 22, 2)`. 22 ≥ 17, so drop 20: `r = 4`.
- `l = 0, r = 4`: `2 + 14 = 16`, off by 1. Better: `(1, 16, 2)`. 16 < 17, so drop 2: `l = 1`.
- `l = 1, r = 4`: `5 + 14 = 19`, off by 2. Not better. Drop 14: `r = 3`.
- `l = 1, r = 3`: `5 + 11 = 16`, off by 1. Same distance, same total, but 5 is heavier than 2: not better. Drop 5: `l = 2`.
- `l = 2, r = 3`: `8 + 11 = 19`, off by 2. Not better. Drop 11: `r = 2`.
- `l = 2 = r`: stop.

We print `1 2 14`. Only 5 totals were checked instead of 15, and the 2 pairs that tie at 16 were both seen.

**Why is the best pair never missed, even with the tie rules?** Take the winning pair, with total `s*` and distance `d*`. Say it sits at positions `p < q`, with `p` the leftmost position that can start a winning pair.

- Suppose first that `s* ≤ T`. Could `r` drop below `q` before `l` reaches `p`? `r` moves only when `w[l] + w[r] ≥ T`. With `l ≤ p` and `r = q`, the total is at most `w[p] + w[q] = s* ≤ T`. It can equal `T` only if `s* = T`, and then the pair at `(l, q)` is itself an exact pair with `w[l] ≤ w[p]`, which the scan has just checked: it is a winner at least as good. Otherwise the total is below `T`, and `r` does not move. So `l` reaches `p` while `r ≥ q`. Now `l` leaves `p` only when `w[p] + w[r] < T`. That total is at least `s*`, and below `T`, so it is at most `d*` away; since `d*` is the smallest distance, it is exactly `s*`, the winning total with the winning lighter sack. The scan checks it.
- If `s* > T`, the mirror argument works with `r` reaching `q` first.

So some pair with the winning (distance, total, lighter weight) is always checked, and the tuple comparison keeps it. Since we print weights, not positions, that is enough.

Now the tempting wrong turns.

The first is "the list is sorted, so the closest pair must be neighbours". It sounds like the classic "closest 2 numbers" fact, where neighbours really are the answer. **But this gives the wrong answer!** Here we want a total near `T`, not 2 values near each other. In Example 1 the neighbours total 7, 13, 19, 25 and 34, and the best of them, 19, is off by 2. The real answer is off by 1. The lesson: "sorted" helps a different question in a different way. Neighbours answer "closest values"; 2 ends answer "closest total".

The second is the tie rule written backwards. It is easy to write `s > bs` while thinking "prefer the bigger one", or to break ties by the heavier sack. On Example 2 that prints `1 3 10`. Read the rule once more and turn it into a tuple: smaller distance, then smaller total, then lighter sack.

The third is the loop `while (l <= r)`. When `l` meets `r`, it checks `w[l] + w[l]`: 1 sack on the scale twice. On Example 3 the scan reaches `l = r = 1` and finds `5 + 5 = 10`, distance 0, and prints `0 5 5`. The fix is `l < r`. 2 equal sacks are still found, because they sit at 2 different positions.

The fourth is moving the wrong pointer: `r--` when the total is too light. That makes the total lighter still. The scan walks away from `T`, drops good sacks, and prints a poor pair. Say the rule out loud: **too light, move the light end up; too heavy, move the heavy end down.**

> **Note:** When the total equals `T` exactly, we can stop: distance 0 cannot be beaten, and the scan meets exact pairs in order of the left sack, so the first one has the lightest first sack. Our code does not stop early; it moves `r` and keeps going, and the tuple comparison keeps the first exact pair. Both are correct.

**C++: 2 pointers with a 3-part comparison.**

```cpp
long long bd = 4000000000LL, bs = 0, bx = 0, by = 0;
int l = 0, r = n - 1;
while (l < r) {
    long long s = a[l] + a[r];
    long long d = llabs(s - t);
    if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
        bd = d; bs = s; bx = a[l]; by = a[r];
    }
    if (s < t) l++;
    else r--;
}
cout << bd << " " << bx << " " << by << "\n";
```

`bd` starts at 4 · 10^9, more than any real distance, so the first pair always becomes the best. `llabs` is the `long long` absolute value; plain `abs` on a `long long` works in C++ too, but `llabs` says what it means.

**Java: the same with `long`.**

```java
long bd = 4000000000L, bs = 0, bx = 0, by = 0;
int l = 0, r = n - 1;
while (l < r) {
    long s = a[l] + a[r];
    long d = Math.abs(s - t);
    if (d < bd || (d == bd && (s < bs || (s == bs && a[l] < bx)))) {
        bd = d; bs = s; bx = a[l]; by = a[r];
    }
    if (s < t) l++;
    else r--;
}
System.out.println(bd + " " + bx + " " + by);
```

The `L` on `4000000000L` matters: without it, Java reads the number as an `int` and refuses to compile, because it is above 2^31 − 1.

## Writing The Solution

The idea is short; the details are where marks are lost. Sanity checks first:

- Are totals and distances 64-bit?
- Does the best start above every real distance, or at the first pair?
- Is the comparison (distance, then total, then lighter weight), each with `<`?
- Is the loop `l < r`, so 1 sack is never used twice?
- Does a total below `T` move `l`, and a total at or above `T` move `r`?
- Do you print the lighter weight first? With a sorted list, `w[l] ≤ w[r]`, so `bx` is the lighter one.

[[code-tabs]]

All 5 programs run the same scan. C++, Java and C use 64-bit integers. C computes the distance with `s >= t ? s - t : t - s` instead of a library call. JavaScript numbers hold every total exactly, since the largest is about 2 · 10^9, far below 2^53. Java reads with the `In` reader, which is much faster than `Scanner` for 2 · 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the 2 fingers close in on 17.

[[visual:mandi-scale-dry-run]]

The first total, 22, is too heavy, so 20 goes. 16 is too light and becomes the best, so 2 goes. 19 and 16 and 19 follow; the second 16 ties but does not win, because its lighter sack is 5, not 2. The output is `1 2 14`.

**Time complexity:** O(n). The input is already sorted, so there is no sort. Each step moves `l` or `r` by 1, and they start `n - 1` apart, so there are at most `n - 1` steps. Reading the input is O(n) as well.

**Space complexity:** O(n) for the weights; the scan itself uses O(1).

Interesting observations:

- **Each step throws away 1 sack for good.** The comparison with `T` proves that sack cannot do better than the pair just checked.
- **The best pair is checked, not just "near" the scan.** The proof above shows the winning tuple appears at some step, ties included.
- **Tie rules are a tuple.** Writing (distance, total, lighter weight) keeps the 3 rules in order.
- **`l < r` is the "2 different sacks" rule.** Equal weights at 2 positions are still allowed.
- **The input was sorted for us.** If it were not, we would sort first and pay O(n log n); the answer depends only on the weights, not their order.

How we tested it:

- The brute force, trying every pair, checked every small test.
- Tests where every weight is even and `T` is odd make totals `T − d` and `T + d` tie often; they catch the reversed tie rule.
- Tests with only a few distinct weights create many equal totals, so the lighter-first-sack rule decides.
- Tests where 2 copies of a middle sack would hit `T`, while no real pair comes within 2, catch `l <= r`.
- Tests with `T = 1` and `T = 2 · 10^9` push the answer to the 2 lightest or the 2 heaviest sacks.
- Random tests catch the neighbour-only shortcut and the swapped pointer moves.

Common mistakes:

- Checking only neighbours.
- Reversing a tie rule, or applying the 2 rules in the wrong order.
- Looping while `l <= r`.
- Moving `r` when the total is too light.
- A 32-bit distance: `|1 + 1 − 2 · 10^9|` is close to the `int` limit, and one wrong cast makes it wrap.
- Starting the best distance at a small number like 10^9, which a real distance can exceed.

Related problems in this chapter: `budget-pair-count-sorted` (the same 2 fingers, counting pairs under a budget), `smallest-gap-two-lists` (2 pointers over 2 sorted lists, closest values), and `three-shops-closest-prices` (3 lists, keep moving the smallest).

Interview follow-ups:

- **What if 3 sacks go on the scale?** Fix the first sack, then run this scan on the sacks after it: O(n^2) in all, still far better than O(n^3).
- **What if the list is not sorted?** Sort first: O(n log n). The answer is about weights, so the order does not matter.
- **What if we want the closest total that does not exceed `T`?** Same scan, but only totals `≤ T` may become the best.
- **Can binary search replace the scan?** For each `l`, binary search the partner that brings the total nearest `T`, and check its 2 neighbours: O(n log n). The 2-pointer scan does it in O(n).
- **Why does stopping at an exact match not break the tie rule?** Exact pairs are met in order of their left sack, so the first one has the lightest first sack.

**Revision card:** `l = 0`, `r = n - 1`; while `l < r`: `s = w[l] + w[r]`; keep the smallest (`|s − T|`, `s`, `w[l]`); if `s < T` then `l++` else `r--`. O(n), 64-bit.

**From the 2 ends, too light moves the light end and too heavy moves the heavy end; every step drops a sack that cannot win, so 1 pass sees the answer, tie and all.**
