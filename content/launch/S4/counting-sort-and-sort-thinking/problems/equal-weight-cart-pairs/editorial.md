## Problem

**Given `2n` parcel weights, decide whether they can be split into `n` pairs so that every pair has the same total. Print `YES` and that total, or `NO`.**

```
Input:
5
4 11 7 9 2 13 6 8 5 10

Output:
YES 15
```

There are 10 parcels and 5 handcarts. Sorted, the weights are `2 4 5 6 7 8 9 10 11 13`. Put the lightest with the heaviest: `2 + 13 = 15`. Then the next lightest with the next heaviest: `4 + 11 = 15`, `5 + 10 = 15`, `6 + 9 = 15`, `7 + 8 = 15`. Every cart carries 15, so we print `YES 15`.

## Understand The Problem

Let's not jump to code. Let's first pin down exactly what is being asked, because a pairing problem hides a lot of freedom.

We have **`2n` numbers**. We must cut them into **`n` groups of exactly 2**. Every number is used once. Among all the ways to do that, we ask: **is there one where all `n` groups have the same sum?** If there is, we also print that sum.

How many ways are there to pair `2n` items? For 4 items there are 3 pairings. For 6 items there are 15. For 10 items there are 945. In general it is `(2n - 1) · (2n - 3) · ... · 3 · 1`, which grows faster than `2^n`. So "try every pairing" is out of the question for `2 · 10^5` parcels. We need a reason why only **one** pairing is worth checking.

Now the details that decide the output:

- **The total of a cart is fixed if an answer exists.** All `n` carts carry the same `T`, so `n · T` is the sum of all weights. That means `T = (sum of all weights) / n`. There is never a choice of `T`.
- **With `n = 1` the answer is always `YES`.** The 2 parcels share the only cart, and 1 cart is always "balanced" with itself.
- **Repeated weights are allowed.** Sample 3 has two parcels of 2, two of 4 and two of 6.
- **The output is either `YES T` on one line, or the single word `NO`.**

The shape of the solution, before we know it:

```
read n and 2n weights -> decide if a balanced pairing exists -> print "YES T" or "NO"
```

> **Note:** When a problem says "can the items be paired / grouped so that ...", ask first: **is the pairing forced?** Very often, once the items are sorted, only one pairing can possibly work, and the whole problem becomes one check.

### Questions about the input

- How many carts? **From 1 to 10^5**, so up to `2 · 10^5` parcels.
- Can a weight be 0 or negative? **No.** Every weight is from 1 to `2 · 10^9`.
- Are the weights sorted? **No.** They come in any order.
- Can weights repeat? **Yes.** Any number of parcels can have the same weight.

### Questions about the output

- How big can `T` be? **Up to `2 · 10^9 + 2 · 10^9 = 4 · 10^9`.** That is more than `2^31 - 1 = 2147483647`, the largest `int`. So `T` and every pair sum need **64 bits**: `long long` in C++, `long` in Java. A single weight still fits in an `int`, which is exactly what makes the bug easy to miss.
- Can there be several correct outputs? **No.** If a balanced pairing exists, its total is the sum divided by `n`, so `T` is unique.

Short questions, but each one changes the code: the 64-bit type, the `n = 1` case, and the fact that we never have to search for `T`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 5`, weights `4 11 7 9 2 13 6 8 5 10` → `YES 15`.

**Why this example?** It is a clean YES with all weights different. The input is shuffled, so we see that the order in which parcels arrive tells us nothing. Sorting shows the pattern at once.

**Example 2:** `n = 2`, weights `1 2 3 6` → `NO`.

**Why this example?** The total is 12, and 12 divides by 2, so "the total splits evenly" is true. Yet the answer is NO: the parcel 1 needs a partner of `6 - 1 = 5`, and there is no 5. This example kills the idea "just check `sum % n == 0`".

**Example 3:** `n = 3`, weights `6 2 6 4 4 2` → `YES 8`.

**Why this example?** It has repeats. Sorted it is `2 2 4 4 6 6`. Pairing **neighbours** gives `2 + 2 = 4`, `4 + 4 = 8`, `6 + 6 = 12`, which is not balanced. Pairing **light with heavy** gives `2 + 6`, `2 + 6`, `4 + 4`, all 8. So the "pair close weights" instinct is wrong.

Let's hand run Example 1 from index 0. Sort first:

```
index:  0  1  2  3  4  5  6  7  8  9
w:      2  4  5  6  7  8  9 10 11 13
```

The total is `2 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 13 = 75`, and `75 / 5 = 15`. So if an answer exists, every cart weighs 15.

- Index 0 holds 2. Its partner must weigh `15 - 2 = 13`. That is index 9, the heaviest.
- Index 1 holds 4. Its partner must weigh 11. That is index 8.
- Index 2 holds 5, partner 10 at index 7.
- Index 3 holds 6, partner 9 at index 6.
- Index 4 holds 7, partner 8 at index 5.

Every partner was found, and each partner was the mirror position `9 - i`. The pattern is **`w[i]` with `w[2n - 1 - i]`**.

Observations:

- **`T` is known in advance:** it is the total divided by `n`.
- **The lightest parcel needs the heaviest partner.** Since `T - x` is largest when `x` is smallest, the lightest parcel asks for the largest weight of anyone.
- **After the first pair is removed, the same picture repeats** on the `2n - 2` parcels left.
- **Close weights are the wrong partners.** Light goes with heavy, so the sums stay level.

### Brute force

The plain idea uses only the first observation. Compute `T = sum / n` (if `sum` does not divide by `n`, print `NO`). Then repeat: take the lightest parcel left, `x`, and look among the remaining parcels for one of weight `T - x`. If it is there, remove both and continue. If it is not there, print `NO`.

```
if sum % n != 0: print NO
T = sum / n
left = all weights
while left is not empty:
    x = the smallest in left, remove it
    if T - x is in left: remove it
    else: print NO and stop
print YES T
```

Why is it correct? The parcel `x` has to go on some cart, and that cart must total `T`, so its partner **must** weigh `T - x`. If two parcels of that weight are left, it does not matter which one we take, because they are identical. So the search never makes a wrong choice.

How slow is it? Each round scans the list to find the smallest and the partner, and removing from the middle of a list shifts the rest. That is about `2n` steps per round and `n` rounds, so about `2n^2` steps. For `n = 10^5` that is `2 · 10^10` steps. Far too slow for 1 second. But on small tests it is a perfect checker, and it is our `brute.py`.

> **Note:** The brute force here is not "try every pairing". Even the slow version already uses one insight: the partner of `x` is forced to be `T - x`. A good brute force is the simplest **correct** idea, not the dumbest one.

### Optimal

The brute force spends its time searching. Sorting removes the search, because in sorted order we know **where** the partner sits.

**The key claim:** in the sorted list, if a balanced pairing exists, then `w[0]` (the lightest) is paired with `w[2n - 1]` (the heaviest).

**Why?** Suppose a balanced pairing exists with total `T`. Look at the heaviest parcel, `w[2n - 1]`. Its partner is some `y = T - w[2n - 1]`. Look at the lightest parcel, `w[0]`. Its partner is some `x = T - w[0]`.

- Since `w[0] ≤` every weight, `x = T - w[0] ≥ T - (any weight)`. So `x` is at least as large as any partner anyone needs. And `x` is the weight of a real parcel, so `x ≤ w[2n - 1]`.
- Now suppose `x < w[2n - 1]`, strictly. Then `y = T - w[2n - 1] < T - x = w[0]`. So the heaviest parcel's partner weighs **less than the lightest parcel**. That is impossible: no parcel is lighter than `w[0]`.
- So `x = w[2n - 1]` as a weight. The lightest parcel's partner has the same weight as the heaviest parcel, and we may simply take the heaviest parcel itself.

Remove these 2 parcels. The `2n - 2` parcels left are still sorted, and they must still pair up with total `T`. The same argument says `w[1]` goes with `w[2n - 2]`. And so on. So **if any balanced pairing exists, the pairing `w[i]` with `w[2n - 1 - i]` is balanced.** We only have to check that one pairing.

The other direction is trivial: if that pairing is balanced, then a balanced pairing exists, namely that one. So the check is exact.

The algorithm:

```
sort w
T = w[0] + w[2n - 1]
for i = 0 to n - 1:
    if w[i] + w[2n - 1 - i] != T: print NO and stop
print YES T
```

We do not even need to compute `sum / n`. The first pair already tells us `T`, and the loop checks the rest against it.

Let's walk Example 3. Sorted: `2 2 4 4 6 6`, so `2n - 1 = 5`.

- `i = 0`: `w[0] + w[5] = 2 + 6 = 8`. This sets `T = 8`.
- `i = 1`: `w[1] + w[4] = 2 + 6 = 8`. Equal.
- `i = 2`: `w[2] + w[3] = 4 + 4 = 8`. Equal.

Print `YES 8`. And Example 2: sorted `1 2 3 6`. `i = 0`: `1 + 6 = 7`, so `T = 7`. `i = 1`: `2 + 3 = 5`, not 7. Print `NO`. That matches the hand reasoning: 1 had no partner of 5.

Now the tempting wrong turns.

The first wrong turn is to pair **neighbours** after sorting. Sorting is the right first step, and in many problems neighbours are what matters (the closest pair, the smallest gap). So it feels natural to pair `w[0]` with `w[1]`, `w[2]` with `w[3]`. On Example 1 the neighbour sums are `6, 11, 15, 19, 24`: NO. **But this gives the wrong answer!** The real answer is YES 15. The lesson: neighbours make the **difference** small. To make **sums** level, a light parcel must be balanced by a heavy one. Ask which quantity you want equal before choosing the partners.

The second wrong turn is to skip the sort and pair `w[0]` with `w[2n - 1]` in input order. The mirror idea is right, but only on the sorted list. On `4 1 3 2` it computes `4 + 2 = 6` and `1 + 3 = 4` and says NO, while sorting gives `1 + 4 = 5` and `2 + 3 = 5`.

The third wrong turn is to only check `sum % n == 0`. That condition is **necessary** (we proved `T = sum / n`), but not **sufficient**, as Example 2 shows. A necessary condition is a good quick filter, never a full answer.

The fourth is overflow. Each weight fits in an `int`, so `int w[]` looks fine. But `2000000000 + 2000000000 = 4000000000` does not fit. In Java the sum silently wraps to `-294967296`, and the program prints `YES -294967296`. In C++ signed overflow is undefined behaviour. Store the weights in `long long` / `long`, or at least add them in 64 bits.

**C++: sort, then check the mirrored pairs.**

```cpp
int m = 2 * n;
vector<long long> w(m);
for (auto& x : w) cin >> x;
sort(w.begin(), w.end());
long long target = w[0] + w[m - 1];
bool ok = true;
for (int i = 0; i < n; i++) {
    if (w[i] + w[m - 1 - i] != target) { ok = false; break; }
}
if (ok) cout << "YES " << target << "\n";
else cout << "NO\n";
```

The loop runs `i` from 0 to `n - 1`, and `m - 1 - i` runs from `m - 1` down to `n`. The 2 indices meet in the middle, and every parcel is used once.

**Java: the same with `long[]` and `Arrays.sort`.**

```java
int m = 2 * n;
long[] w = new long[m];
for (int i = 0; i < m; i++) w[i] = in.nextLong();
Arrays.sort(w);
long target = w[0] + w[m - 1];
boolean ok = true;
for (int i = 0; i < n; i++) {
    if (w[i] + w[m - 1 - i] != target) { ok = false; break; }
}
System.out.println(ok ? "YES " + target : "NO");
```

`Arrays.sort` on a primitive `long[]` is fast (a dual-pivot quicksort). Sorting `Long[]` with a comparator would box every value and be several times slower.

## Writing The Solution

If the proof is clear, the code is short. Sanity checks first:

- Do we sort before pairing?
- Is the partner of index `i` the index `2n - 1 - i`, not `i + 1`?
- Does the loop run exactly `n` times, from 0 to `n - 1`?
- Are the weights, the sums and `T` all 64-bit?
- Is the output `YES T` on one line, or exactly `NO`?
- With `n = 1`, does it print `YES` and the sum of the 2 parcels?

[[code-tabs]]

All 5 programs sort, take `T` from the lightest and the heaviest parcel, and compare every mirrored pair with it. C++, Java and C use 64-bit integers. JavaScript stores the weights in a `Float64Array`, which sorts as numbers (a plain array's `sort()` would compare them as text, so 10 would come before 9), and sums up to `4 · 10^9` are exact in a JavaScript number.

## Testing / Reflection

Let's run the code on Example 1 and watch each cart get its 2 parcels.

[[visual:cart-pairs-dry-run]]

After sorting, the first cart takes 2 and 13 and sets the target 15. Then 4 + 11, 5 + 10, 6 + 9 and 7 + 8 all match it, and the program prints `YES 15`.

**Time complexity:** O(n log n) for the sort, plus O(n) for the check. For `2 · 10^5` parcels that is about `2 · 10^5 · 18 ≈ 3.6 · 10^6` comparisons, against about `2 · 10^10` steps for the brute force.

**Space complexity:** O(n) for the weights.

Could we avoid the sort? Yes, with a hash map of counts: compute `T = sum / n`, then for every weight `x` check that `count[x] = count[T - x]` (and that `count[T / 2]` is even when `T` is even). That is O(n) expected time. It is a fine follow-up, but the sorted version is shorter and has no hashing traps.

Interesting observations:

- **Sorting turns a search into a position.** In sorted order the partner of the lightest is not "somewhere", it is at the far end.
- **The proof is an exchange argument.** If the lightest were paired with anything lighter than the heaviest, the heaviest would need a partner lighter than the lightest. Contradiction.
- **Level sums need light with heavy; small differences need neighbours.** Two different goals, two different pairings after the same sort.
- **A necessary condition is not an answer.** `sum % n == 0` filters, but Example 2 passes it and is still NO.

How we tested it:

- The brute force, which searches for each partner `T - x`, checked every small test.
- Shuffled YES tests catch a solution that forgets to sort.
- YES tests with different pair sums for neighbours catch neighbour pairing.
- Tests where 1 parcel goes up by 1 and another goes down by 1 keep `sum % n == 0` but break the pairing, which catches the total-only check.
- Tests with totals above `2^31 - 1` catch a 32-bit sum.
- Tests with `n = 10^5` check the speed, and tests with many repeated weights check that duplicates cause no trouble.

Common mistakes:

- Pairing neighbours after sorting.
- Pairing first with last without sorting.
- Checking only that the total divides by `n`.
- Adding two weights in an `int`.
- Running the loop to `2n` instead of `n`, which checks every pair twice (harmless) or, with a wrong index, reads out of range.

Related problems in this chapter: `gaps-in-ticket-series` (sorting makes missing numbers sit between neighbours), `widest-gap-between-posts` (here neighbours are exactly what we want), and `meeting-point-on-road` (sorting finds the middle element).

Interview follow-ups:

- **What if the parcels must be grouped in threes, all with the same sum?** The forced-pairing proof breaks, and the problem becomes much harder in general. Ask for constraints before promising a sort.
- **What if we only want to minimise the heaviest cart?** The same pairing, light with heavy, is optimal: it keeps every sum as level as possible. That is the classic "minimise the largest pair sum" greedy.
- **What if the weights arrive one by one and we must answer after each even count?** Keep a count map and the running sum; a pair `(x, T - x)` must balance in counts.
- **Can you do it in O(n)?** Yes, with the counting idea above, or with a counting sort when the weights are small.

**Revision card:** sort; `T = w[0] + w[2n - 1]`; check `w[i] + w[2n - 1 - i] == T` for `i < n`; YES T or NO; 64-bit sums; O(n log n).

**When a pairing must make sums equal, sort and let the lightest meet the heaviest: the exchange argument proves it is the only pairing worth checking.**
