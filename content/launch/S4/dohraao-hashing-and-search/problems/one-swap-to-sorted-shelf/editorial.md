## Problem

**Given `n` prices `p[1..n]` on a shelf, decide whether exchanging the tins at exactly 2 places `i < j` puts the prices in non-decreasing order. Print `0 0` if they are already in order, the places `i j` if 1 exchange fixes them, and `-1` otherwise.**

```
Input:
6
10 50 30 40 20 60

Output:
2 5
```

In order, the prices would read `10 20 30 40 50 60`. The shelf has 50 at place 2, where 20 belongs, and 20 at place 5, where 50 belongs. Every other place already holds the right price. Exchanging the tins at places 2 and 5 fixes the whole shelf, so we print `2 5`.

## Understand The Problem

Let's not jump to code. Let's first make the words "in order" and "1 swap" exact.

**In order** means non-decreasing: `p[1] ≤ p[2] ≤ ... ≤ p[n]`. Equal prices may stand next to each other. So `20 20 30 40 40` is in order, and so is a shelf where every price is the same.

**A swap** picks 2 places `i < j` and exchanges the 2 tins. Nothing else moves. The prices stay the same set of numbers; only their places change.

There are 3 possible answers:

- The shelf is already in order: print `0 0`. We do not swap anything in this case, even though swapping 2 equal tins would also leave it in order.
- The shelf is out of order, and 1 swap fixes it: print the 2 places, the smaller first.
- The shelf is out of order, and no single swap fixes it: print `-1`.

Places are numbered from 1, as Ravi counts them. If your array is 0-based inside the code, add 1 when you print.

The shape of the program, before we know the method:

```
read p -> is it already in order? -> else: which 2 places would 1 swap have to touch? -> does that swap work? -> print
```

> **Note:** In a problem that asks "can 1 move reach the goal?", first describe the goal exactly. If the goal is a single, fixed arrangement, you can compare the input with it directly instead of trying moves.

### Questions about the input

- How many tins? **From 1 to 10^5.** With 1 tin the shelf is always in order.
- How big is a price? **From 1 to 10^9.** It fits in a 32-bit `int`, and we never add prices, so no overflow is possible.
- Can prices repeat? **Yes.** This is where most wrong solutions break, as we will see.
- Is the shelf almost sorted? **Not necessarily.** It can be any order at all.

### Questions about the output

- Is there always an output? **Yes:** `0 0`, a pair, or `-1`.
- Can 2 different pairs both work? **No, never, for a shelf that is out of order.** We prove it below. The statement still says which pair to print if there were several, but that case never happens.
- Is the pair printed as `i j` with `i < j`? **Yes,** the smaller place first.

Now we know the task. Let's look for the tool.

## Coming Up With The Solution

This is a checkpoint problem, so the statement does not name a technique. Let's collect the clues.

- **"in order"**, **"`p[1] ≤ p[2] ≤ ... ≤ p[n]`"**: the goal is a **sorted** row. Whenever a problem's goal is "sorted", ask: what does the sorted version look like, and can I just build it?
- **"exchanging the tins"**: a swap never changes **which** prices are on the shelf, only **where** they stand. So the fixed shelf, if it exists, holds the same prices as now, in non-decreasing order.
- **"1 swap"**: a swap changes exactly **2 places**. Every other place must already be right.
- **`n ≤ 10^5`**: trying all pairs is too many, as we will count.

Put the first 2 clues together. How many non-decreasing orders of a fixed set of prices exist? Exactly 1. If you write the prices from small to large, equal prices stand together and there is no choice anywhere: tins of equal price look the same in the price list. So **the fixed shelf can only be the sorted copy of `p`**. The clues point to: **sort a copy, then compare it with the shelf**.

Let's work out some cases by hand first.

**Example 1:** `10 50 30 40 20 60` → `2 5`.

**Why this example?** The 2 misplaced tins are far apart, at places 2 and 5. A solution that only tries exchanging neighbours misses it. And between them are tins that are already right.

**Example 2:** `20 20 30 40 40` → `0 0`.

**Why this example?** It is in order, but it has equal neighbours. A check that wants a strict increase, `p[i] < p[i + 1]`, would call it out of order. The statement allows equal prices side by side.

**Example 3:** `30 10 20 40 50` → `-1`.

**Why this example?** It is out of order, but the 3 smallest prices are rotated: 30 sits where 10 belongs, 10 where 20 belongs, 20 where 30 belongs. 1 swap fixes at most 2 of these 3 places, so the answer is `-1`.

Let's run Example 1 by hand, from index 0, place by place against the sorted copy `10 20 30 40 50 60`:

- Place 1: shelf 10, copy 10. Same.
- Place 2: shelf 50, copy 20. **Different.**
- Place 3: shelf 30, copy 30. Same.
- Place 4: shelf 40, copy 40. Same.
- Place 5: shelf 20, copy 50. **Different.**
- Place 6: shelf 60, copy 60. Same.

2 places differ: 2 and 5. Exchanging them puts 20 at place 2 and 50 at place 5, which is exactly the copy. Answer `2 5`.

Observations:

- **The goal is unique:** the sorted copy.
- **A swap touches exactly 2 places,** so after 1 swap the shelf can differ from its old self in at most 2 places.
- **Places that differ from the copy must all be inside the swap.** A place outside the swap keeps its tin, so it must already match.

### Brute force

The plain way tries every swap.

```
if p is in order: print 0 0, stop
for i = 1 to n:
    for j = i + 1 to n:
        exchange p[i] and p[j]
        if p is in order: print i j, stop
        exchange p[i] and p[j] back
print -1
```

It is correct by definition: it tries every possible swap, in the order of smallest `i` first and then smallest `j`, and it checks the whole shelf each time.

How slow is it? There are about `n^2 / 2` pairs, and each check walks `n - 1` neighbours. That is about `n^3 / 2` steps. For `n = 10^5` that is **5 · 10^14**, hopeless. Even without the check, just listing the `5 · 10^9` pairs is too slow. On tiny tests it is a good checker, and it is our `brute.py`.

### Optimal

Make the observations exact.

Let `s` be the sorted copy of `p`, and let `D` be the list of places where `p[k] ≠ s[k]`.

1. If `D` is empty, the shelf already equals `s`, so it is in order: print `0 0`.
2. Suppose 1 swap at places `i < j` fixes the shelf. The result must be `s`. Every place other than `i` and `j` keeps its tin, so it must already match `s`. That means **`D` is inside `{i, j}`**, so `D` has at most 2 places.
3. `D` cannot have exactly 1 place. `p` and `s` hold the same prices. If they matched everywhere except at place `k`, then `p[k]` and `s[k]` would both be "the price that is left over", so they would be equal. So `D` has 0, 2, or at least 3 places.
4. If `D` has exactly 2 places `i < j`, the swap at `i, j` always works. Outside `i` and `j` the shelf matches `s`, so the 2 prices `p[i], p[j]` are the same 2 prices as `s[i], s[j]`. Since `p[i] ≠ s[i]`, we get `p[i] = s[j]` and `p[j] = s[i]`. Exchanging them gives exactly `s`.
5. If `D` has 3 or more places, no swap can cover them all: print `-1`.

So the whole algorithm is: **sort a copy, collect the places that differ, and look at how many there are.** Step 2 also proves that the pair is unique: any working swap must contain both places of `D`, so it is exactly `D`.

Let's check the method on the other 2 examples before we trust it.

Example 3 is `30 10 20 40 50`, with the copy `10 20 30 40 50`. Place 1 has 30 against 10, place 2 has 10 against 20, place 3 has 20 against 30, and places 4 and 5 match. That is 3 differences, so the answer is `-1`. Notice that no clever choice of swap could help: whichever 2 places we exchange, at least 1 of the 3 wrong places is left untouched and still holds the wrong price.

Example 2 is `20 20 30 40 40`. Its sorted copy is the same row, so there are 0 differences and we print `0 0`. We never had to think about whether `20 20` counts as "in order"; the copy decided it for us.

Why a sorted copy and not, say, a hash map of counts? Counts tell us **which** prices are on the shelf, but this question is about **where** they stand. Both rows hold the same prices by definition, so their counts are always equal and tell us nothing. The sorted copy keeps the positions, and positions are exactly what a swap changes.

Now the wrong turns.

The first one is very natural. "A swap creates drops. Find the first place where the price drops, `p[k] > p[k + 1]`, take its left tin; find the last drop, take its right tin; swap those 2." On Example 1 it works: the drops are 50 > 30 and 40 > 20, so it swaps places 2 and 5. **But this gives the wrong answer!** Take `10 30 30 20`. The sorted copy is `10 20 30 30`, which differs at places 2 and 4, so the answer is `2 4`. The only drop is `30 > 20` between places 3 and 4. The drop method swaps places 3 and 4 and gets `10 30 20 30`, still out of order, and prints `-1`. The misplaced 30 was the **first** of 2 equal 30s, not the one next to the drop. The lesson: **with equal values, "the tin next to the drop" is not always the misplaced tin.** The sorted copy does not care about runs of equal values at all.

The second wrong turn is in the copy itself. In Java, `int[] s = p;` does **not** copy the array. It makes `s` a second name for the same array. `Arrays.sort(s)` then sorts the shelf too, every place matches, and the program prints `0 0` for every input. Write `int[] s = p.clone();`. In C++, `vector<int> s = p;` does make a copy, but `vector<int>& s = p;` would not. In Python, `s = sorted(p)` makes a new list, while `p.sort()` changes `p` itself.

The third wrong turn is thinking small: "1 swap fixes 1 drop, so I swap the 2 neighbours at the first drop and test." That handles `1 3 2 4 5`, but not Example 1, where the 2 tins are 3 places apart.

> **Note:** When equal values are allowed, test every idea on an input with a run of equal values next to the trouble spot, like `10 30 30 20`. Rules that look at neighbours, such as "the first drop", often pick the wrong member of the run.

**C++: a real copy, sort it, collect the differences.**

```cpp
vector<int> s = p;
sort(s.begin(), s.end());
vector<int> wrong;
for (int i = 0; i < n; i++) {
    if (p[i] != s[i]) wrong.push_back(i + 1);
}
if (wrong.empty()) cout << "0 0\n";
else if (wrong.size() == 2) cout << wrong[0] << " " << wrong[1] << "\n";
else cout << "-1\n";
```

`vector<int> s = p;` copies all `n` prices, so sorting `s` leaves `p` as it is. `wrong` keeps 1-based places, so it can be printed directly.

**Java: the same with `clone()`.**

```java
int[] s = p.clone();
Arrays.sort(s);
ArrayList<Integer> wrong = new ArrayList<>();
for (int i = 0; i < n; i++) {
    if (p[i] != s[i]) wrong.add(i + 1);
}
if (wrong.isEmpty()) System.out.println("0 0");
else if (wrong.size() == 2) System.out.println(wrong.get(0) + " " + wrong.get(1));
else System.out.println("-1");
```

`p.clone()` makes a new array with the same prices. `p[i] != s[i]` compares 2 `int` values, which is safe; only `Integer` objects need `.equals`.

## Writing The Solution

Sanity checks before you submit:

- Is the copy a real copy, so the shelf itself stays unsorted?
- Is the "in order" test non-strict, so equal neighbours are allowed? (Comparing with the sorted copy handles this for you.)
- Do you print `0 0` when nothing differs, not `-1` and not a pair?
- Do you print 1-based places, the smaller first?
- Do you print `-1` for 3 or more differences, and never for exactly 2?

[[code-tabs]]

All 5 programs sort a copy and count the places where it differs from the shelf. Python uses `sorted(p)`, C++ copies a `vector`, Java uses `clone()`, C copies into a second array before `qsort`, and JavaScript copies into an `Int32Array` whose `sort()` compares numbers, not text. Java reads with the `In` reader, since `10^5` numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the program on Example 1 and watch the shelf and the copy side by side.

[[visual:sorted-copy-dry-run]]

The copy is `10 20 30 40 50 60`. Walking the 6 places, only places 2 and 5 differ, so the count of differences ends at 2, and the program prints `2 5`.

**Time complexity:** O(n log n) for the sort, plus O(n) for the comparison. For `n = 10^5` that is about `1.7 · 10^6` comparisons, against `5 · 10^14` steps for the brute force.

**Space complexity:** O(n) for the sorted copy.

Interesting observations:

- **When the goal is "sorted", the goal is known in advance.** Build it and compare, instead of searching for moves.
- **A swap changes 2 places, so it can fix at most 2 differences.** Counting differences answers the question.
- **Exactly 1 difference is impossible,** because the shelf and the copy hold the same prices.
- **Exactly 2 differences always work.** No extra check is needed after the count.
- **Equal values break neighbour-based shortcuts,** and do not affect the sorted-copy method at all.

How we tested it:

- The brute force, which tries every swap, checked every small test.
- Shelves where the misplaced tin is the first of a run of equal prices catch "swap the ends of the first and last drop".
- Shelves where the 2 misplaced tins are far apart catch "only swap neighbours".
- Every test with a swap catches a sort that also sorts the shelf, since that always prints `0 0`.
- Sorted shelves with equal neighbours catch a strict "in order" check.
- Shelves with 2 separate swaps, a rotation of 3 tins, or a random order must print `-1`.
- Shelves of `10^5` tins check the speed.

Common mistakes:

- Sorting the shelf itself instead of a copy.
- Using the first and last drop when equal prices are around.
- Only trying neighbours.
- Calling equal neighbours "out of order".
- Printing 0-based places.
- Printing `-1` for a shelf that is already in order.

Related problems in this chapter: `least-frequent-badge` (sorting as a way to group equal values), `same-sweets-two-boxes` (comparing 2 lists value by value) and `trim-k-outliers` (sort first, then look at neighbours in the sorted order).

Interview follow-ups:

- **What if up to `k` swaps are allowed?** The question becomes "what is the fewest swaps to sort the shelf?" For distinct prices it is `n` minus the number of cycles of the permutation that takes each tin to its sorted place.
- **What if only neighbouring tins may be exchanged?** Then the fewest swaps is the number of inversions, the pairs `i < j` with `p[i] > p[j]`, which can be counted in O(n log n) with merge sort.
- **What if 1 reversal of a block is allowed instead of 1 swap?** Compare with the sorted copy again: the differing places must form 1 block, and reversing it must give the copy.
- **What if memory is tight and you cannot copy the array?** Find the first and last places that are out of order using the drops, then fix the endpoints by moving them outward over equal values; it can be done in O(n) with care, but the sorted copy is far easier to get right.
- **What if the shelf is sorted in decreasing order instead?** Sort the copy in decreasing order; the rest is the same.

**Revision card:** sort a real copy; `D` = places where shelf ≠ copy; `|D| = 0` → `0 0`, `|D| = 2` → the 2 places, else `-1`; O(n log n). Traps: aliasing instead of copying, and drop-based shortcuts with equal values.

**When the goal is a sorted row, build the sorted row first: then the question is only how far the input is from it.**
