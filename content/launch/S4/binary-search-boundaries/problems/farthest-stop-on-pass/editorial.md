## Problem

**Given the positive fares `f[1..n - 1]` between neighbouring stops, answer `q` riders: a rider gets on at stop `l` with a card balance `B`; print the farthest stop `r ≥ l` whose fare from `l`, `f[l] + ... + f[r - 1]`, is at most `B`.**

```
Input:
6 4
10 20 5 15 30
1 35
2 24
3 0
4 100

Output:
4
3
3
6
```

From stop 1 the fares add up to 10 (stop 2), 30 (stop 3), 35 (stop 4), 50 (stop 5) and 80 (stop 6). A balance of 35 pays exactly for stop 4. From stop 2, stop 3 costs 20 and stop 4 costs 25, more than 24, so stop 3. A balance of 0 keeps the rider at stop 3. From stop 4, 100 rupees are more than the 45 needed to reach the last stop, 6.

## Understand The Problem

Let's not jump to code. The question looks like a walk ("keep paying until the money runs out"), and a walk per rider is too slow. But there is a sorted list hiding in this problem, and once we see it, the walk turns into a binary search.

Read the statement again and mark the key parts:

- There are `n` stops and **`n - 1` fares**. `f[i]` is the fare of the **step from stop `i` to stop `i + 1`**. Getting the indexes of this right is half of the work.
- Every fare is **at least 1**. **This is important:** it is what makes the cost grow strictly as the rider goes farther.
- A ride from `l` to `r` costs `f[l] + ... + f[r - 1]`: the steps between them, **not** including a fare "at" stop `r`. Staying at `l` costs 0.
- The card pays when the fare is **at most `B`**. A fare equal to `B` is fine.
- The rider only goes **forward**, so `r ≥ l`, and the answer is never smaller than `l`.

Here is Sample 1 as a picture of the route:

```
stop:   1 ---10--- 2 ---20--- 3 ---5--- 4 ---15--- 5 ---30--- 6
```

The rider "from stop 2 with 24" pays 20 to reach stop 3, and would need 5 more, 25 in all, for stop 4. 25 is more than 24, so the answer is 3.

> **Note:** In an interview, ask "are the fares always positive?" first. With a fare of 0 or a negative fare (a refund), the cost would not grow steadily, and the binary search below would be wrong. The whole solution rests on this 1 line of the statement.

The shape of the solution, before we know it:

```
read n, q and the fares -> prepare something in O(n) -> answer each (l, B) in O(log n) -> print q lines
```

### Questions about the input

- How many stops? **From 2 to 2 · 10^5.** So the fare line has at least 1 number.
- How many riders? **From 1 to 2 · 10^5.**
- How big is a fare? **From 1 to 10^9.**
- How big is a balance? **From 0 to 10^15.** That does not fit in an `int`.
- Can a rider get on at the last stop? **Yes.** Then the answer is `n`.

### Questions about the output

- How many lines? **1 per rider, `q` lines.**
- Is there always an answer? **Yes**: staying at `l` costs 0, so `r = l` always works.
- How big can a total fare get? Up to `(n - 1) · 10^9`, about `2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. The answer itself is a stop number and fits in an `int`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few riders by hand.

**Example 1:** Sample 1, fares `10 20 5 15 30`, riders `(1, 35)`, `(2, 24)`, `(3, 0)`, `(4, 100)` → `4`, `3`, `3`, `6`.

**Why this example?** It has a balance that pays exactly (35 for stop 4), a balance that runs out between 2 stops (24), a balance of 0, and a balance that is more than enough (100 reaches the end). Every way a ride can end shows up once.

**Example 2:** fares `1000000000 1000000000`, riders `(1, 2000000000)`, `(1, 1999999999)`, `(2, 999999999)` → `3`, `2`, `2`.

**Why this example?** The total fare 2000000000 is already near the `int` limit, and a third fare would pass it. 1 rupee less than the exact fare drops the rider 1 stop. A balance just below the next fare keeps the rider in place.

**Example 3:** fares `4 4 4 4`, riders `(5, 7)`, `(1, 8)`, `(2, 11)` → `5`, `3`, `4`.

**Why this example?** A rider at the last stop has nowhere to go. Equal fares make it easy to check by hand: 8 rupees are exactly 2 steps, 11 rupees are 2 steps and a bit.

**Example 4:** fares `7 1 1`, riders `(1, 6)`, `(2, 2)` → `1`, `4`.

**Why this example?** The very first step costs 7, more than 6, so the rider from stop 1 cannot move at all, even though the later steps are cheap. A rider who could "skip" an expensive step would get a different answer, and the statement does not allow that.

Let's start from stop `l` and answer Example 1 by hand, the slow way: pay fare after fare.

- Rider `(1, 35)`: pay 10 (spent 10, at stop 2), pay 20 (spent 30, at stop 3), pay 5 (spent 35, at stop 4). The next fare is 15, and `35 + 15 = 50 > 35`. Stop at **4**.
- Rider `(2, 24)`: pay 20 (spent 20, at stop 3). The next fare is 5, and `20 + 5 = 25 > 24`. Stop at **3**.
- Rider `(3, 0)`: the next fare is 5, and `0 + 5 > 0`. Stay at **3**.
- Rider `(4, 100)`: pay 15 (spent 15, at stop 5), pay 30 (spent 45, at stop 6). There is no next stop. Stop at **6**.

Now look at the running totals from stop 1: `0, 10, 30, 35, 50, 80`. Call them `p[1..6]`. Every number in the hand run is a difference of 2 of them. The fare from stop 2 to stop 4 is `p[4] - p[2] = 35 - 10 = 25`.

Observations:

- **The fare from `l` to `r` is a difference of prefix sums.** Let `p[i]` be the fare from stop 1 to stop `i`, with `p[1] = 0` and `p[i] = p[i - 1] + f[i - 1]`. Then the fare from `l` to `r` is `p[r] - p[l]`. This is the range sum from the prefix sums chapter.
- **`p` is strictly increasing.** Each step adds a fare of at least 1. So `p` is a sorted list, and sorted lists can be binary searched.
- **"Can the card reach stop `r`?" is true, ..., true, false, ..., false.** The test is `p[r] - p[l] ≤ B`, that is `p[r] ≤ p[l] + B`. As `r` grows, `p[r]` grows, so once the test is false it stays false. It is true at `r = l` (the fare is 0).
- **So the answer is the last true** of `p[r] ≤ p[l] + B` over `r = l..n`. This is the "last true" template, with the default `l`.

**Recap.** (1) Build `p`. (2) Each rider becomes "last `r` in `l..n` with `p[r] ≤ p[l] + B`". (3) That is 1 binary search. (4) `p` and `p[l] + B` need 64 bits.

**A wrong turn first.** "Find where the money runs out" sounds like a first true: the first stop that the card can **not** pay for. So the hand writes first true on `p[r] > p[l] + B` and prints that `r`. On Example 1, rider `(1, 35)`: the first stop with `p[r] > 35` is stop 5 (`p[5] = 50`), and it prints 5. **But this gives the wrong answer!** The rider can reach stop 4, not 5. The first false stop is 1 past the answer; the answer is the stop just before it. When no stop is too far (rider `(4, 100)`), the search finds no true and returns its default; with the default `n` that rider happens to be right, which makes the bug harder to spot. **Lesson: decide whether the question asks for the last true or the first false, and search for exactly that. "The farthest stop I can reach" is a last true; turning it into "the first stop I cannot reach, minus 1" works too, but only if you do the minus 1 and pick the default with care.**

**A second wrong turn.** Someone writes the test as `p[r] - p[l] < B`, reading "the balance must be enough" as "there must be money left". On rider `(1, 35)` the ride to stop 4 costs exactly 35, and `35 < 35` is false, so it prints 3. **But this gives the wrong answer!** The statement says a fare equal to the balance is fine. **Lesson: the boundary case of a budget (spending exactly all of it) is decided by 1 character, `<` or `≤`. Find the sentence in the statement that decides it, and keep a test where it happens.**

### Brute force

The plain way is the hand run: pay fare after fare.

```
for each rider (l, B):
    r = l, spent = 0
    while r < n and spent + f[r] <= B:
        spent += f[r]
        r += 1
    print r
```

It is clearly correct: it pays exactly the fares of the steps it takes, and stops just before the first step it cannot pay for. It uses a 64-bit `spent`.

How slow is it? A rider can walk up to `n - 1` steps. With `n = 2 · 10^5` and `q = 2 · 10^5`, that is `4 · 10^10` steps. In our largest tests (2 · 10^5 stops, 4.5 · 10^4 riders who get on near stop 1 and travel almost to the end) it is about `9 · 10^9` steps, and the C++ version takes about 4 seconds against a 1 second limit. It is a fine checker for small tests.

Where is the waste? Each rider adds up the same fares again, 1 by 1. The running totals are the same for every rider; only the starting point and the budget change.

### Optimal

Do the adding once, and search for each rider.

**Step 1: prefix fares.** `p[1] = 0`, and `p[i] = p[i - 1] + f[i - 1]` for `i = 2..n`, in 64 bits.

**Step 2: each rider.** Let `lim = p[l] + B`. Stop `r` is reachable exactly when `p[r] ≤ lim`. Run last true over `r = l..n`:

```
lim = p[l] + B
lo = l, hi = n, ans = l
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if p[mid] <= lim: ans = mid, lo = mid + 1
    else: hi = mid - 1
print ans
```

The default `ans = l` is safe because `p[l] ≤ p[l] + B` is always true; the search will in fact set `ans` at least once, but starting from `l` documents what "no step possible" means.

Let's walk Example 1. Step 1: `p[1..6] = 0, 10, 30, 35, 50, 80`.

- Rider `(1, 35)`: `lim = 0 + 35 = 35`. Range 1..6: `mid = 3`, `p[3] = 30 ≤ 35`, `ans = 3`, `lo = 4`. `mid = 5`, `p[5] = 50 > 35`, `hi = 4`. `mid = 4`, `p[4] = 35 ≤ 35`, `ans = 4`, `lo = 5`. Done: **4**.
- Rider `(2, 24)`: `lim = 10 + 24 = 34`. Range 2..6: `mid = 4`, `p[4] = 35 > 34`, `hi = 3`. `mid = 2`, `p[2] = 10 ≤ 34`, `ans = 2`, `lo = 3`. `mid = 3`, `p[3] = 30 ≤ 34`, `ans = 3`, `lo = 4`. Done: **3**.
- Rider `(3, 0)`: `lim = 30`. Range 3..6: `mid = 4`, `35 > 30`, `hi = 3`. `mid = 3`, `30 ≤ 30`, `ans = 3`. Done: **3**.
- Rider `(4, 100)`: `lim = 35 + 100 = 135`. Range 4..6: `mid = 5`, `50 ≤ 135`, `ans = 5`, `lo = 6`. `mid = 6`, `80 ≤ 135`, `ans = 6`. Done: **6**.

All 4 match the hand run. And Example 2: `p = 0, 1000000000, 2000000000`. Rider `(1, 2000000000)` has `lim = 2000000000`, and `p[3] = 2000000000 ≤ lim`, so stop 3. Rider `(1, 1999999999)` has `lim = 1999999999 < p[3]`, so stop 2. Rider `(2, 999999999)`: `lim = 1000000000 + 999999999 = 1999999999`, and only `p[2]` fits, so stop 2. With 1 more stop and fare, `p[4]` would be 3000000000, past the `int` limit.

Example 4 (`7 1 1`) shows why the cheap steps after an expensive one do not help. `p = 0, 7, 8, 9`. Rider `(1, 6)` has `lim = 6`, and over 1..4 only `p[1] = 0` fits, so the answer is 1: the rider cannot pay the first step, so the stops behind it do not matter. Rider `(2, 2)` has `lim = 7 + 2 = 9`, and `p[2], p[3], p[4]` are all `≤ 9`, so the answer is 4: from stop 2 only the 2 cheap steps are on the way. The search never looks at stops before `l`, so the step of 7 is never counted for this rider.

> **Note:** We add `B` to `p[l]` instead of subtracting `p[l]` from every `p[mid]`. Both compare the same thing, `p[mid] - p[l] ≤ B`, but `lim` is computed once per rider, and the loop compares 2 stored numbers. In 64 bits there is no overflow: `p[l] + B` is at most about `1.2 · 10^15`.

**C++.**

```cpp
vector<long long> p(n + 1, 0);
for (int i = 2; i <= n; i++) p[i] = p[i - 1] + f[i - 1];
// for each rider (l, b):
long long lim = p[l] + b;
int lo = l, hi = n, ans = l;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

`f` and `p` are `long long`, and `b` is read as `long long`. The indexes `lo`, `hi`, `mid` are stop numbers, at most `2 · 10^5`, so `int` is fine for them.

**Java.**

```java
long[] p = new long[n + 1];
for (int i = 2; i <= n; i++) p[i] = p[i - 1] + f[i - 1];
// for each rider (l, b):
long lim = p[l] + b;
int lo = l, hi = n, ans = l;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
}
```

In Java an `int` overflow wraps around without a warning. With `int[] p`, 3 fares of `10^9` already give `-1294967296` instead of 3000000000, and the search then compares nonsense. That is why `p` is `long[]` from the start, and `b` is read with `nextLong`.

**Why is it correct?** For a rider `(l, B)`, stop `r ≥ l` is reachable when the fare `p[r] - p[l]` is at most `B`, that is when `p[r] ≤ p[l] + B`. Fares are at least 1, so `p` is strictly increasing, and the set of reachable `r` is `l, l + 1, ..., r*` for some `r*`: true, then false. The last-true template over `l..n` returns exactly `r*`. And `r* ≥ l` because `r = l` is always reachable.

**Library note.** In C++, `upper_bound(p.begin() + l, p.end(), lim) - p.begin() - 1` is the same answer: the first `p` value greater than `lim`, minus 1 index. In Python, `bisect_right(p, lim, l) - 1`. These are the first-false-minus-1 form from the wrong turn, done correctly. They also pass.

**What if the fares were not positive?** Then `p` would not be sorted, "reachable" would not be a prefix of the stops, and the question itself would change (can the rider pass an expensive step if a refund comes later?). Binary search would not apply. This is the general rule: **binary search on prefix sums needs values of 1 sign**. With fares of 0 allowed, `p` would be non-decreasing; the last true would still be right, because it still finds the farthest `r` with `p[r] ≤ lim`.

**Why not a sliding window?** The sliding window chapter answers "the longest stretch within a budget" for **1** budget, moving 2 pointers. Here every rider has their own start and their own budget, in any order, so there is no single window to slide. Prefix sums plus 1 search per rider handle each question on its own in O(log n).

**Complexity boxes.** The brute force is O(n · q) in the worst case. O(n log n) or O(q log n) suggests a binary search per question on something sorted: `p` is that sorted thing. O(n + q) would need each answer in O(1), and with arbitrary starts and budgets there is no simple table for that. So O(n + q log n) is the natural target.

## Writing The Solution

If the picture of `p` as a sorted list is clear, the code is short. Sanity checks first:

- Does `p[i]` hold the fare from stop 1 to stop `i`, with `p[1] = 0`, built from `f[i - 1]`?
- Are `f`, `p`, `B` and `lim` all 64-bit?
- Is the search range `l..n`, both inclusive, with the default `ans = l`?
- Is the test `p[mid] ≤ lim`, with `≤`?
- Does the true branch move `lo` up (`lo = mid + 1`), as last true needs?
- Is the input read fast, and are the `q` answers collected in 1 output string?

**About the indexes.** The fares are given as `n - 1` numbers. The code stores them as `f[1..n - 1]`, so that `f[i]` is the step from stop `i` to stop `i + 1`, exactly as in the statement. Then `p[i] = p[i - 1] + f[i - 1]` reads "the fare to stop `i` is the fare to stop `i - 1` plus the step that arrives at `i`". Mixing 0-based storage with 1-based stops is the most common bug here, and it shifts every answer by 1 stop.

**About the input size.** The largest tests have 2 · 10^5 stops and tens of thousands of riders, close to 900 KB. So C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), and both build the whole output before printing. Tests with fares of `10^9` are shorter, so that they still fit, and they push `p` past `2^31 - 1`.

**What overflow looks like.** In the edge test with 3 fares of `10^9`, the rider `(1, 2999999999)` should stop at stop 3. With `int` prefix sums, `p[4]` becomes -1294967296, which is less than the limit, so the search thinks stop 4 is the cheapest stop of all and prints 4. Nothing crashes. The wrapped value is not even close to the true one, and its sign is wrong, which breaks the sorted order the whole search depends on. A single test with large fares is enough to catch it, which is why the hidden tests have several.

**The first-false form, done right.** If you prefer to search for the first stop that is too far, use first true on `p[r] > lim` over `l..n` with the default `n + 1` ("no stop is too far"), and print that index minus 1. For rider `(1, 35)` the first `p[r] > 35` is stop 5, and `5 - 1 = 4`. For rider `(4, 100)` there is no such stop, the default `n + 1 = 7` comes back, and `7 - 1 = 6`. Both forms are fine; mixing them (searching one, printing the other) is the bug.

**Test it against the brute force.** Random small routes with small fares, riders with balances that are exactly a fare total, 1 less, 0 and huge: compare the binary search with the walk. Exact balances must be in the mix on purpose; random balances almost never land exactly on a total, and that is how `<` survives.

[[code-tabs]]

The C++, Java and Python code match step by step: read the fares, build `p` in 1 loop, then for each rider compute `lim`, run last true over `l..n`, and collect the stop. The C version stores only `p`, reading each fare straight into the running total. JavaScript numbers are exact up to about `9 · 10^15`, and every `lim` here stays below about `1.2 · 10^15`, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. We watch the prefix fares grow stop by stop, and then each rider's limit and the stop the search lands on.

[[visual:bus-card-dry-run]]

`p` becomes 0, 10, 30, 35, 50, 80. The limits are 35, 34, 30 and 135, and the searches land on stops 4, 3, 3 and 6.

**Time complexity:** O(n) to build `p`, and O(log n) per rider, about 18 steps for `n = 2 · 10^5`. In all O(n + q log n), about `3.8 · 10^6` steps at the limits, against up to `4 · 10^10` for the walk.

**Space complexity:** O(n) for `p` (and the fares, which the C version does not even keep).

Interesting observations:

- **Positive values make prefix sums sorted.** That 1 fact turns a range-sum question into a binary search.
- **A budget question is a last true.** "How far can I go" is the last `r` where the cost fits.
- **Adding to the right side is cleaner than subtracting inside the loop.** `p[mid] ≤ p[l] + B` compares stored values with 1 precomputed limit.
- **The default of last true is the start.** Staying put always fits, so the answer is never below `l`.
- **The answer is small, the sums are not.** Stop numbers fit in `int`; the fares added up need 64 bits.

How we tested it:

- The brute force, walking fare by fare, checked every small test.
- Balances that are exactly the fare to some stop catch `<` in place of `≤`.
- Balances 1 less than an exact fare check that the rider stops 1 stop earlier.
- `B = 0` and riders at stop `n` check the default `ans = l`.
- A first fare larger than the balance, with cheap fares after it, checks that the rider cannot skip a step.
- Fares of `10^9` push `p` past `2^31 - 1`, which catches `int` prefix sums.
- Printing the first unreachable stop fails on almost every test.
- 2 · 10^5 stops with riders who travel almost to the end catch the walk per rider.

Common mistakes:

- Printing the first stop the card cannot pay for, instead of the stop before it.
- Using `<` instead of `≤` for the budget.
- Keeping `p` in a 32-bit `int`.
- Shifting the fares by 1 (using `f[i]` where `f[i - 1]` belongs), so every ride costs 1 wrong step.
- Searching `1..n` instead of `l..n`, which can return a stop behind the rider.

Related problems in this chapter: `wide-gap-pairs-count` (a first true that starts just after the element's own index), `last-affordable-day` (the same last true on a sorted list, with no prefix sums) and `kth-missing-token` (a binary search on a value computed from each index, also in 64 bits).

Interview follow-ups:

- **What if the rider can also go backward, and wants the farthest stop in either direction?** Do a second search to the left, a first true over `1..l` on `p[l] - p[r] ≤ B`, and compare the 2 distances.
- **What if each rider wants the most stops for the budget, starting anywhere?** That is the longest window with sum at most `B`, a sliding window problem, O(n) per budget.
- **What if fares change between riders?** Prefix sums go stale. Use a Fenwick tree for `p`, and search on it: either O(log² n) with a normal binary search, or O(log n) by walking down the tree.
- **What if the card has a daily cap, and every ride also pays a fixed boarding fee?** Subtract the fee from `B` first (if it is negative, the rider cannot board), then search as before.
- **What if the route is a loop?** Double the fare list (stops `1..n` and then `1..n` again) and build `p` over `2n` stops; a ride from `l` goes over `l..l + n - 1`.

**Revision card:** `p[1] = 0`, `p[i] = p[i - 1] + f[i - 1]` (64-bit); `lim = p[l] + B`; last true over `r = l..n` on `p[r] ≤ lim`, default `l`; O(n + q log n); fares must be positive; never print the first unreachable stop, never use `<`.

**When the costs only grow, "how far can I go with this budget?" is a last true on the prefix sums.**
