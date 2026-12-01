## Problem

**Given `n` stall positions `x[1..n]` on a road (in any order) and a distance `d`, pair up stalls into disjoint pairs, where a pair is allowed only if its 2 stalls are at least `d` apart. Print the largest number of pairs.**

```
Input:
10 8
12 3 9 1 15 7 4 20 10 6

Output:
4
```

Sorted, the stalls stand at `1, 3, 4, 6, 7, 9, 10, 12, 15, 20`. 4 pairs are possible, for example 1 with 10, 3 with 12, 4 with 15 and 6 with 20, each at least 8 apart. 5 pairs would use all 10 stalls, and that is impossible, as we will see.

## Understand The Problem

Let's not jump to code. This is a "maximum" problem, and in maximum problems the obvious greedy is often wrong, so let's first be very sure what is asked.

- **Pairs are disjoint.** A stall is in at most 1 pair. Some stalls may stay alone.
- **A pair is allowed when `|x[a] - x[b]| ≥ d`.** Far enough is fine; too far does not exist. A distance of exactly `d` is allowed.
- **We maximise the number of pairs**, not the total distance and not anything else. Which stalls end up in the pairs does not matter, only how many pairs.
- **The positions come in no order,** and 2 stalls can stand at the same mark.
- **`d` can be 0.** Then every 2 stalls may pair, and the answer is simply `n / 2`, rounded down.

> **Note:** In an interview, ask what is maximised before thinking about how. "Pair them up as well as possible" could mean the number of pairs, the smallest distance in a pair, or the sum of distances. Each one is a different problem with a different answer.

The shape of the solution, before we know it:

```
read n, d and x[1..n] -> sort -> count the pairs with 2 pointers -> print 1 number
```

### Questions about the input

- How many stalls? **From 1 to 2 · 10^5.** With 1 stall the answer is 0.
- What positions? **From 0 to 10^9,** not sorted, repeats allowed.
- What `d`? **From 0 to 10^9.** `x[j] - x[i]` is at most `10^9`, so it fits in an `int`; we still use 64-bit variables in C++ and Java, which costs nothing.
- Is the answer always at most `n / 2`? **Yes:** each pair uses 2 stalls.
- Can 2 stalls at the same mark be paired? **Only when `d = 0`,** because their distance is 0.

### Questions about the output

- What is printed? **1 integer, the number of pairs.**
- What range? **From 0 to `n / 2` rounded down,** so at most `10^5`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few examples by hand.

**Example 1:** Sample 1, `d = 8`, sorted `1 3 4 6 7 9 10 12 15 20` → `4`.

**Why this example?** The answer is not `n / 2`: 1 pair is lost, and the reader has to see why. It is unsorted in the input, so it checks the sort. And the "pair the ends inward" idea fails on it, as we will see.

**Example 2:** Sample 2, `d = 3`, `1 2 3 4 5` → `2`.

**Why this example?** `n` is odd, so 1 stall is always left over, and 2 pairs are exactly `d` apart, which is allowed.

**Example 3:** Sample 3, `d = 100`, `10 20 30 40` → `0`.

**Why this example?** No pair works at all. The answer is 0.

**Example 4:** `d = 2`, `1 3 4 5` → `2`.

**Why this example?** It is the smallest case where "pair each stall with its nearest allowed partner" fails: it pairs 1 with 3 and leaves 4 and 5, which are too close. The answer pairs 1 with 4 and 3 with 5.

Let's start from the first stall and look at Example 4 by hand, trying the natural greedy and then fixing it.

- Stall 1: the nearest stall at least 2 away is 3. Pair (1, 3).
- Stall 4: the nearest free stall at least 2 away would be at 6 or more. None. Alone.
- Stall 5: none. Alone.

That is 1 pair. But (1, 4) and (3, 5) are both allowed: 3 and 2 metres. So 2 pairs are possible, and the nearest-partner greedy is wrong. It used 3, a "small" stall, as the far end of a pair, and then the far ends ran out.

Now let's think about Example 1, `1 3 4 6 7 | 9 10 12 15 20`, `d = 8`. Can we make 5 pairs? 5 pairs use all 10 stalls. The stalls `1 3 4 6 7` cannot be far ends, because nobody is 8 metres smaller than them, so they are the 5 near ends and `9 10 12 15 20` are the 5 far ends. Now look at what the near ends need: 3 needs a partner at 11 or more, 4 needs 12 or more, 6 needs 14 or more and 7 needs 15 or more. So 3, 4, 6 and 7 all need a partner from `12 15 20`. That is 4 stalls for 3 partners: impossible. So the answer is at most 4, and `1-10, 3-12, 4-15, 6-20` shows that 4 works.

Observations:

- **Sorting changes nothing about the answer,** and it lets us talk about "small" and "large" stalls.
- **In a pair, call the smaller position the near end and the larger the far end.** The near end must be at least `d` smaller.
- **Small stalls make good near ends, large stalls make good far ends.** Using a small stall as a far end (like 3 in Example 4) wastes it.
- **The key claim: if `k` pairs are possible, then pairing the `k` smallest with the `k` largest, in order, also works.** The `t`-th smallest goes with the `t`-th of the `k` largest: `x[t]` with `x[n - k + t]` (0-based).

**Why is the key claim true?** Take any valid set of `k` pairs. In each pair call the smaller position the near end and the larger the far end. We change the set in 2 steps without breaking any pair.

1. **Uncross the pairs.** Sort the near ends `a1 ≤ a2 ≤ ... ≤ ak` and the far ends `b1 ≤ b2 ≤ ... ≤ bk`. If `a_s` is paired with `b_u` and `a_t` with `b_v`, where `s < t` but `u > v` (a crossing), swap the partners: pair `a_s` with `b_v` and `a_t` with `b_u`. The new gaps are `b_v - a_s ≥ b_v - a_t ≥ d` and `b_u - a_t ≥ b_v - a_t ≥ d`, so both pairs are still allowed. Repeat until no pairs cross. Now `a_t` is paired with `b_t` for every `t`.
2. **Slide the near ends down and the far ends up.** Among all `n` sorted stalls, the `t`-th smallest overall is never larger than the `t`-th smallest of any `k` chosen stalls. So the `t`-th stall of the sorted list is `≤ a_t`. In the same way, the `t`-th of the last `k` stalls is `≥ b_t`. Pair them instead: their gap is at least `b_t - a_t ≥ d`. And because `k ≤ n / 2`, the first `k` stalls and the last `k` stalls never overlap, so the new pairs are disjoint.

So some best answer pairs the first `k` with the last `k`, in order. That is a classic **exchange argument**: take any optimal answer and exchange pieces until it looks like the one our algorithm builds, never making it worse.

A consequence: the near ends are among the first `n / 2` stalls and the far ends among the last `n / 2`, because `k ≤ n / 2`. For odd `n`, the middle stall is never needed.

### Brute force

The truly brute force tries every way to pair the stalls. That is exponential: fine for 16 stalls as a checker (our tests use it), hopeless for 2 · 10^5.

With the key claim, a first polynomial solution is easy to write. Sort, then give each small stall, in order, the first free large stall that is far enough:

```
sort x
h = n / 2
used = all false
count = 0
for i = 0 .. h - 1:
    for j = n - h .. n - 1:
        if not used[j] and x[j] - x[i] >= d:
            used[j] = true, count += 1, break
print count
```

It is correct: it builds exactly the "small with large, in order" matching, as long as pairs exist.

How slow is it? Each small stall scans the right half from its start. When many pairs form, the `i`-th scan first walks past `i` used stalls: about `h^2 / 2` steps. When no pair forms, every scan walks the whole right half: `h^2`. With `h = 10^5` that is `10^10` checks. Our C++ version takes about 6 seconds on those tests, against a 1 second limit.

Where is the waste? Every scan walks again over the stalls the earlier scans already used or already rejected. A rejected large stall was too close to a small stall `x[i]`; it is even closer to every later, larger `x[i']`. So it can never be used again. A pointer that only moves forward is enough.

### Optimal

Sort. Let `h = n / 2`. Put `i = 0` at the start of the left half, and walk `j` over the right half `x[n - h .. n - 1]`:

```
i = 0
for j = n - h .. n - 1:
    if i < h and x[j] - x[i] >= d:
        i += 1          # pair x[i] with x[j]
    # else: skip x[j], it is too close to x[i] and to every later small stall
print i
```

At the end, `i` is the number of pairs.

**Why is it correct?** At each step, `x[i]` is the smallest small stall without a partner, and `x[j]` is the smallest large stall not yet looked at.

- If `x[j] - x[i] ≥ d`, pairing them is safe: `x[i]` must be paired with some large stall anyway if it is used, and `x[j]` is the smallest one that works for it, so it leaves the bigger large stalls for the bigger small stalls.
- If `x[j] - x[i] < d`, then `x[j]` is too close to `x[i]`, and every later small stall is `≥ x[i]`, so it is too close to them as well. `x[j]` is useless: skip it.

Each step moves `j`, and sometimes `i`; neither ever goes back.

**Why does the walk reach the best count?** Let `k` be the best answer. By the key claim, `x[t]` with `x[n - k + t]` works for every `t < k`. We show that the walk pairs small stall `t` at some `j ≤ n - k + t`. For `t = 0`: `j` starts at `n - h ≤ n - k`, and when `j` reaches `n - k` (or earlier), `x[j]` is far enough from `x[0]`, so stall 0 is paired by then. If small stall `t` was paired at `j_t ≤ n - k + t`, the walk goes on from `j_t + 1 ≤ n - k + t + 1`, and `x[n - k + t + 1]` is far enough from `x[t + 1]`, so stall `t + 1` is paired at the latest there. So the walk makes at least `k` pairs, and it can never make more than the best. It makes exactly `k`.

Let's walk Example 1, `x = 1 3 4 6 7 | 9 10 12 15 20`, `h = 5`, `d = 8`:

| j | x[j] | i | x[i] | gap | action | pairs |
|---|---|---|---|---|---|---|
| 5 | 9 | 0 | 1 | 8 | pair (1, 9) | 1 |
| 6 | 10 | 1 | 3 | 7 | skip 10 | 1 |
| 7 | 12 | 1 | 3 | 9 | pair (3, 12) | 2 |
| 8 | 15 | 2 | 4 | 11 | pair (4, 15) | 3 |
| 9 | 20 | 3 | 6 | 14 | pair (6, 20) | 4 |

The answer is 4. The walk paired 1 with 9, not with 10 as in the statement's example: different pairs, same count. 10 was skipped because it is only 7 from 3, and so also too close to 4, 6 and 7.

Example 2, `1 2 | 3 | 4 5` with `d = 3`: `h = 2`, so `j` walks `x[3..4] = 4 5`. 4 pairs with 1 (3 apart), 5 pairs with 2 (3 apart). The answer is 2, and the middle stall at 3 is never touched.

Example 4, `1 3 | 4 5` with `d = 2`: 4 pairs with 1, 5 pairs with 3. The answer is 2. The left half, `1 3`, are the near ends, so 3 is never wasted as a far end.

**A wrong turn first.** The nearest-partner greedy from the hand run: "each free stall from the left takes the nearest free stall at least `d` to its right". On Example 4 it gives 1. **But this gives the wrong answer!** The answer is 2. **Lesson: a greedy that looks only at the current stall can use up a stall that someone else needed more. Decide first which stalls play which role (near ends: the small half; far ends: the large half), then match.**

**A second wrong turn.** "Pair the smallest with the largest, then the second smallest with the second largest, inward, and stop at the first pair that is too close." On Example 1: `1-20` (19), `3-15` (12), `4-12` (8), `6-10` (4, too close), stop. 3 pairs. **But this gives the wrong answer!** The answer is 4. The inward pattern makes the middle pairs the closest of all: `6-10` is 4 apart. Matching "in order", the `t`-th smallest with the `t`-th of the largest, spreads the gaps evenly: `1-10, 3-12, 4-15, 6-20`. **Lesson: when every pair must clear the same bar, do not give the widest gap to 1 pair and the narrowest to another; shift the 2 halves past each other.**

**A third wrong turn.** Forgetting to sort. The input `12 3 9 1 15 7 4 20 10 6` split into halves gives "small" stalls `12 3 9 1 15` and "large" `7 4 20 10 6`, which is meaningless. On Example 1 the walk prints 1. **But this gives the wrong answer!** **Lesson: 2 pointers on halves rely on sorted order; when the input is not sorted, sorting is step 1.**

**Complexity boxes.** The exhaustive search is exponential. The rescanning greedy is `O(n^2)`. Sorting costs `O(n log n)`, and after it the 2-pointer walk is `O(n)`. Another fine solution: **binary search on `k`.** The check "do the first `k` and the last `k` work?" is `O(k)`: test `x[n - k + t] - x[t] ≥ d` for every `t < k`. If `k` pairs work, so do `k - 1` (drop 1 pair), so the answer can be binary searched: `O(n log n)` in all. The 2-pointer walk does the same job in 1 pass after sorting. On Example 1 the check for `k = 5` compares `9 - 1`, `10 - 3`, ... and fails at `10 - 3 = 7`; the check for `k = 4` compares `10 - 1 = 9`, `12 - 3 = 9`, `15 - 4 = 11` and `20 - 6 = 14`, all at least 8, and passes. So the answer is 4, the same as the walk, with the pairs from the statement's example.

> **Note:** This problem looks like matching on a graph, which is hard in general. It becomes easy because the points lie on a line: a sorted order plus an exchange argument turns "find a best matching" into "match 2 halves in order". When a matching problem lives on a line, try sorting and the first-`k`-with-last-`k` idea first.

## Writing The Solution

Sanity checks first:

- Is the input sorted before anything else?
- Is `h = n / 2`, with integer division, and does `j` run from `n - h` to `n - 1`?
- Does `i` start at 0 and only move when a pair is made?
- Is the test `x[j] - x[i] >= d`, with `>=` (exactly `d` is allowed)?
- Is the answer `i`, not the number of `j` steps?

**C++.**

```cpp
sort(x.begin(), x.end());
int h = n / 2;
int i = 0;
int skipped = 0;
for (int j = n - h; j < n; j++) {
    if (i < h && x[j] - x[i] >= d) {
        i++;
    } else {
        skipped++;
    }
}
cout << i << "\n";
```

`skipped` is only there so the walkthrough can show the skips; the answer does not need it. `x` is a `vector<long long>`, so `x[j] - x[i]` is computed in 64 bits.

**Java.**

```java
Arrays.sort(x);
int h = n / 2;
int i = 0;
int skipped = 0;
for (int j = n - h; j < n; j++) {
    if (i < h && x[j] - x[i] >= d) {
        i++;
    } else {
        skipped++;
    }
}
System.out.println(i);
```

`x` is a `long[]`, so `Arrays.sort` sorts primitives in place. Sorting an `Integer[]` or a `List<Integer>` would work too, but boxes every number and runs several times slower on 2 · 10^5 stalls.

**Why `n - h` and not `h` for the start of the right half?** For even `n` they are the same. For odd `n`, `n - h = h + 1`, so the middle stall `x[h]` is skipped. That is safe: with at most `h` pairs, the far ends can always be the last `h` stalls. Starting at `h` would also give the right answer, because the walk would at worst skip 1 more stall, but `n - h` says the idea exactly.

**What about `d = 0`?** Then `x[j] - x[i] ≥ 0` is always true after sorting, so every step of the walk makes a pair and the answer is `h = n / 2`. No special case is needed, but it is a good quick test: if your program prints anything else for `d = 0`, the loop bounds are wrong. The same goes for `n = 1`: `h = 0`, the loop does not run, and the answer is 0.

**About the input size.** The largest tests have 2 · 10^5 stalls, about 800 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java the `In` class. The sort is the slowest part of every version and takes a few milliseconds.

**Test it against the brute force.** A stress script that makes up to 12 stalls at positions 0 to 15 with `d` from 0 to 8, and compares the walk with the exhaustive pairing search, is the best way to trust an exchange argument: it checks the claim on thousands of cases you would never try by hand. It finds the nearest-partner greedy and the inward greedy within a few tries.

[[code-tabs]]

All 5 programs sort and then run the same walk. The C version sorts with `qsort` and a comparator that returns `(x > y) - (x < y)`. The JavaScript version sorts a `Float64Array`, which sorts by value; a plain array's `sort()` would compare the numbers as strings.

## Testing / Reflection

Let's run the code on Sample 1. We watch `j` walk the right half and `i` move only when a pair is made.

[[visual:stall-pairs-dry-run]]

4 pairs and 1 skip: the stall at 10 is too close to 3, and so to every later small stall.

**Time complexity:** `O(n log n)` for the sort and `O(n)` for the walk, so `O(n log n)` in all. For `n = 2 · 10^5` that is a few million steps, against up to `10^10` for the rescanning version.

**Space complexity:** `O(n)` for the positions. The walk needs `O(1)` more.

Interesting observations:

- **An exchange argument turns a search into a formula.** Any best pairing can be rearranged into "first `k` with last `k`, in order" without getting worse.
- **Roles first, matching second.** Small stalls are near ends, large stalls are far ends. Most wrong greedies mix the roles.
- **Shift, don't nest.** Matching in order (`x[t]` with `x[n - k + t]`) keeps all gaps large; matching inward (`x[t]` with `x[n - 1 - t]`) makes the middle gaps tiny.
- **A rejected far stall is rejected forever.** That 1 fact is why `j` never goes back.
- **"If `k` works, `k - 1` works"** makes the answer binary-searchable. Many "maximum count" problems have this shape.
- **For odd `n`, the middle stall never matters.** The answer is at most `(n - 1) / 2`, and the near and far ends fit in the first and last halves without it.

How we tested it:

- An exhaustive pairing search checked every small test (up to 16 stalls).
- Small cases like `1 3 4 5` with `d = 2`, and chains of stalls 1 step apart, catch the nearest-partner greedy.
- Evenly spaced rows and Sample 1 catch pairing the ends inward.
- Inputs given in reverse or random order catch forgetting to sort.
- `d = 0` (every pair allowed, answer `n / 2`) and `d = 10^9` (only the 2 ends of the road) check the bounds.
- 2 · 10^5 stalls with no pair at all, and with many pairs, catch the rescanning loop.

Common mistakes:

- Forgetting to sort.
- Pairing each stall with its nearest allowed partner.
- Pairing the ends inward and stopping at the first failure.
- Using `>` instead of `>=` for the distance.
- Restarting the scan of the right half for every small stall.

Related problems in this chapter: `boats-of-two` (pairs with a sum limit, pointers from both ends), `pair-difference-count` (pairs with an exact difference, pointers moving the same way) and `count-pairs-in-range-sum` (counting pairs in a sum range).

Interview follow-ups:

- **What if the pairs must be at most `d` apart instead of at least?** Then neighbours are best: sort and pair `x[t]` with `x[t + 1]` greedily from the left when they are close enough, skipping a stall otherwise.
- **What if you must also print the pairs?** Record `(x[i], x[j])` when a pair is made. Keep the original indexes with the positions if the stall numbers are needed.
- **What if each stall has a weight and you want the most weight in pairs?** The simple structure breaks; it becomes a weighted matching problem and needs a different method, often dynamic programming over the sorted order.
- **What if the road is a circle?** Distances wrap around, and the first-`k`-with-last-`k` claim no longer holds as stated. Ask for limits; for small `n`, try each rotation as the cut point.
- **What if many committees ask with different `d`?** Sort once. Each question is then 1 walk of `O(n)`, or a binary search on `k` with the `O(k)` check. If the questions are many, note that the answer only falls as `d` grows, so sorting the questions by `d` helps.
- **What if groups of 3 stalls are needed, each 2 at least `d` apart?** Sort, and test `k` groups by matching the first `k`, middle `k` and last `k` in order; binary search on `k`.

**Revision card:** sort; some best answer pairs the first `k` with the last `k` in order; `i` walks the first half, `j` walks `x[n - n/2 .. n - 1]`; pair and move `i` when `x[j] - x[i] ≥ d`, else skip `j`; answer `i`; `O(n log n)`.

**When pairs live on a line, give each stall a role first, small ones near and large ones far, and then match the 2 groups in order with 2 pointers that never go back.**
