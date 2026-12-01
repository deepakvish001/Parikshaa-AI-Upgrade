## Problem

**Given `n` snack prices `a[1..n]` in no order and a budget `X`, count the pairs of different menu items `i < j` whose prices add up to at most `X`.**

```
Input:
6 10
7 2 5 9 3 4

Output:
8
```

The pairs that fit in 10 rupees are 2+3, 2+4, 2+5, 2+7, 3+4, 3+5, 3+7 and 4+5. That is 8 pairs. The pair 3+7 costs exactly 10, and it counts, because the rule is "at most `X`".

## Understand The Problem

Let's not jump to code. Let's first pin down what we are counting, because a counting problem is easy to get almost right.

We count **pairs of menu items**, not pairs of prices and not orders of buying. Three words in the statement decide the answer:

- **`i < j`.** A pair is counted once. Snack 1 with snack 2 is the same pair as snack 2 with snack 1. If you count both orders, your answer is exactly double.
- **Different items.** `i` and `j` are different positions, so a snack cannot be paired with itself. A snack of price 4 does not make the pair "4 + 4" on its own. But 2 different snacks that both cost 4 do make a pair.
- **At most `X`.** The test is `a[i] + a[j] ≤ X`. A pair that costs exactly `X` fits. Kabir can spend his last rupee.

And 1 word decides the method: the prices are **not sorted**. The menu is in any order.

The shape of the solution, before we know it:

```
read n, X, a -> count pairs i < j with a[i] + a[j] <= X -> print the count
```

That is the whole contract. We do not print the pairs, only how many there are. This matters: the number of pairs can be huge, but we never have to list them.

> **Note:** In an interview, ask "is a pair ordered, and can an item pair with itself?" before writing any loop. Those 2 answers change the count by a factor of 2 or by `n`, and they are the most common reason a counting solution fails on the very first test.

### Questions about the input

- How many snacks? **From 1 to 2 · 10^5.** With 1 snack there is no pair at all.
- Is the list sorted? **No.** Any order.
- Can 2 prices be equal? **Yes.** Equal prices are still different items.
- How big is a price? **From 1 to 10^9.** Never 0, never negative.
- How big is the budget? **From 1 to 2 · 10^9.** So the sum of 2 prices, at most 2 · 10^9, never passes `X`'s range. In C++ and Java, 2 · 10^9 still fits in an `int` (its limit is about 2.147 · 10^9), but only just. We use 64-bit anyway.

### Questions about the output

- How big can the count get? **Up to `n · (n - 1) / 2`.** For `n = 2 · 10^5` that is 19,999,900,000, about **2 · 10^10**. An `int` stops at 2,147,483,647. So the count must be `long long` in C++ and `long` in Java.
- Is there always an answer? **Yes.** If no pair fits, the answer is 0. It is a number, never "none".
- Can several outputs be right? **No.** It is a count.

Short questions, but each one changes the code: the type of the count, the comparison `≤`, and the rule `i < j`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, X = 10`, prices `7 2 5 9 3 4` → `8`.

**Why this example?** It is unsorted, it has a pair that costs exactly `X` (3 + 7), it has prices that fit with many others (2) and a price that fits with nobody (9). It is small enough to check every pair by hand: 6 items make 15 pairs.

**Example 2:** `n = 5, X = 8`, prices `4 4 4 4 4` → `10`.

**Why this example?** Every price is the same, and every pair costs exactly 8. It catches 3 mistakes at once. With `<` instead of `≤`, the answer becomes 0. If a snack may pair with itself, the answer becomes 15. If both orders are counted, it becomes 20. Only the correct rule gives 10.

**Example 3:** `n = 3, X = 5`, prices `3 6 4` → `0`.

**Why this example?** No pair fits at all, not even the 2 cheapest snacks. The answer 0 must still be printed.

Let's start from index 0 on Example 1 and check every pair in the menu order, `7 2 5 9 3 4`:

- `7 + 2 = 9`, fits. `7 + 5 = 12`, no. `7 + 9 = 16`, no. `7 + 3 = 10`, fits. `7 + 4 = 11`, no. That is 2.
- `2 + 5 = 7`, fits. `2 + 9 = 11`, no. `2 + 3 = 5`, fits. `2 + 4 = 6`, fits. That is 3 more, 5 in all.
- `5 + 9 = 14`, no. `5 + 3 = 8`, fits. `5 + 4 = 9`, fits. 7 in all.
- `9 + 3 = 12`, no. `9 + 4 = 13`, no. Still 7.
- `3 + 4 = 7`, fits. **8 in all.**

That is the brute force in words: for every `i`, look at every `j` after it.

Observations:

- **We must count, not find.** Even if we knew a fast way to find 1 good pair, the answer can be 2 · 10^10, so we cannot visit good pairs one by one either. We need a way to count many pairs in 1 step.
- **The order of the menu does not matter.** The answer depends only on the multiset of prices. Shuffling the menu gives the same count. So we are free to **sort**.
- **In a sorted list, "fits" is monotone.** If `a[l] + a[r] ≤ X` and `a[k] ≤ a[r]`, then `a[l] + a[k] ≤ X` too. A cheaper partner never breaks the budget.

The third observation is the key. It turns "check every partner" into "find the last partner that fits".

### Brute force

The plain way tries every pair.

```
count = 0
for i = 1 to n:
    for j = i + 1 to n:
        if a[i] + a[j] <= X: count = count + 1
print count
```

It is clearly correct: `j` starts at `i + 1`, so every pair is seen once, and no item is paired with itself.

How slow is it? It checks `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about **2 · 10^10 checks**. A computer does roughly 10^8 to 10^9 simple steps per second, so this needs 10 seconds or more, and the limit is 1 second. We measured it on our largest test: the C++ double loop takes more than 11 seconds. On small tests it is a fine checker, and it is our `brute.py`.

> **Note:** A double loop over pairs is fine up to about `n = 10^4` (5 · 10^7 pairs). At `n = 2 · 10^5` it is 400 times more work than at `n = 10^4`, because the cost grows with `n^2`. Always plug the largest `n` into your formula before you write the loops.

### Optimal

Sort the prices first. For Example 1 the sorted list is `2 3 4 5 7 9`.

Now put 2 fingers on it: `l` on the cheapest price, index 0, and `r` on the costliest, index `n - 1`. Look at `a[l] + a[r]`. There are only 2 cases.

**Case 1: `a[l] + a[r] ≤ X`.** The cheapest snack fits with the costliest one left. Then it also fits with every price between them, because those are all cheaper than `a[r]`. So `a[l]` makes a good pair with each of the indices `l + 1, l + 2, ..., r`. That is **`r - l` pairs in 1 step**. We add them, and we are done with `a[l]`: every partner it could have is counted. Move `l` right.

**Case 2: `a[l] + a[r] > X`.** The costliest snack does not fit even with the cheapest one left. Every other price left is at least `a[l]`, so `a[r]` fits with nobody. It can never be in a good pair. Throw it away: move `r` left.

Either way, 1 item is settled and leaves the game. When `l` meets `r`, only 1 item is left, and 1 item makes no pair. We stop.

Let's walk Example 1 on the sorted list `2 3 4 5 7 9` (indices 0 to 5) with `X = 10`:

- `l = 0, r = 5`: `2 + 9 = 11 > 10`. The 9 fits with nobody. `r = 4`.
- `l = 0, r = 4`: `2 + 7 = 9 ≤ 10`. The 2 fits with 3, 4, 5 and 7: `r - l = 4` pairs. count = 4. `l = 1`.
- `l = 1, r = 4`: `3 + 7 = 10 ≤ 10`. Exactly the budget, so it fits. The 3 fits with 4, 5 and 7: 3 pairs. count = 7. `l = 2`.
- `l = 2, r = 4`: `4 + 7 = 11 > 10`. The 7 fits with nobody left (the 2 and the 3 are already settled). `r = 3`.
- `l = 2, r = 3`: `4 + 5 = 9 ≤ 10`. 1 pair. count = 8. `l = 3`.
- `l = 3 = r`: stop.

We print 8, the same as the hand count over all 15 pairs.

**Why is no pair skipped, and none counted twice?** Every pair `(p, q)` with `p < q` in the sorted list is decided at the moment one of its 2 ends leaves the game. Suppose `l` reaches `p` first, while `r` is still at some index `≥ q`. Then, in Case 1, the pair is among the `r - l` pairs we add, because `q` is between `l + 1` and `r`. If instead `r` moves left past `q` while `l` is at most `p`, then `a[l] + a[q] > X` with `a[l] ≤ a[p]`, so `a[p] + a[q] > X` too: the pair does not fit, and skipping it is right. A pair is added only when its left end leaves through Case 1, and a left end leaves only once, so nothing is counted twice.

Now the tempting wrong turns.

The first is to keep going while `l <= r` and add `r - l + 1`. It feels natural to "include the end". On Example 1 it adds 5 instead of 4 at the first fit. **But this gives the wrong answer!** Those extra pairs are each snack with itself: `l` pairs with `l`. On Example 2, the 5 snacks of price 4 give 15 instead of 10. The lesson: in a pair count `i < j`, the partner of `l` starts at `l + 1`, so the count of partners up to `r` is `r - l`, and the loop stops when `l` meets `r`.

The second is `<` instead of `≤`. The statement says "at most `X`". With `<`, Example 1 loses the pair 3 + 7 = 10, the walk drops the 7 too early, and the program prints 7 instead of 8. Example 2 prints 0. When the budget is a limit you may reach, the comparison must be `≤`.

The third is the type of the count. With `int count`, the code passes every small test. On 2 · 10^5 snacks where almost every pair fits, the count reaches about 2 · 10^10 and an `int` wraps around to a wrong, sometimes negative, number. Java does not warn you; it silently wraps. The fix is `long long` / `long`. Note that `r - l` itself is an `int` and is always below `n`, so adding it to a `long` is safe.

The fourth is forgetting to sort. Two pointers on the unsorted menu `7 2 5 9 3 4` moves fingers by a rule that only makes sense when cheaper is to the left. It prints a number, often a believable one, but it is wrong. The chapter's lesson applies: two pointers needs an order to reason with.

> **Note:** A counting step like "add `r - l`" is only correct when you can say exactly which pairs it stands for. Write them out once: here, `l` with `l + 1`, `l + 2`, ..., `r`. If you cannot list them, the formula is probably off by 1.

**C++: sort, then move 2 fingers inward.**

```cpp
sort(a.begin(), a.end());
int l = 0, r = n - 1;
long long count = 0;
while (l < r) {
    if (a[l] + a[r] <= x) {
        count += r - l;  // a[l] fits with every index l + 1 .. r
        l++;
    } else {
        r--;             // a[r] fits with nobody left
    }
}
cout << count << "\n";
```

The vector holds `long long`, so `a[l] + a[r]` is computed in 64 bits. With `int` prices it would still fit (at most 2 · 10^9), but there is no reason to live that close to the edge.

**Java: the same on a `long[]`.**

```java
Arrays.sort(a);
int l = 0, r = n - 1;
long count = 0;
while (l < r) {
    if (a[l] + a[r] <= x) {
        count += r - l;  // a[l] fits with every index l + 1 .. r
        l++;
    } else {
        r--;             // a[r] fits with nobody left
    }
}
System.out.println(count);
```

`Arrays.sort` on a primitive array is fast for normal data. We read the prices with the `In` reader, because 2 · 10^5 numbers through `Scanner` are slow.

## Writing The Solution

This is a blank-file problem: you write the input reading too. Sanity checks first:

- Do you read `n` and `X` from the first line and `n` prices from the second?
- Do you sort before moving any pointer?
- Is the loop `while (l < r)`, so that a snack never pairs with itself?
- Is the test `a[l] + a[r] <= X`, with `≤`?
- In Case 1, do you add `r - l` and move `l`, and in Case 2 move `r`?
- Is the count 64-bit?
- Does `n = 1` print 0? The loop does not run, so yes.

[[code-tabs]]

All 5 programs sort the prices, then run the same 2-case loop. C++, Java and C keep the count in 64 bits. C sorts with `qsort` and a comparator that returns `(u > v) - (u < v)`, which never overflows. JavaScript stores the prices in a `Float64Array`, whose `sort()` compares numbers; a plain array's `sort()` would compare them as text and put 10 before 9. JavaScript numbers are exact up to 2^53, so a count of 2 · 10^10 is safe.

## Testing / Reflection

Let's run the code on Example 1 and watch each step settle 1 snack.

[[visual:snack-pairs-dry-run]]

After sorting, the 9 is dropped first. Then the 2 picks up 4 pairs at once, the 3 picks up 3, the 7 is dropped, and the 4 picks up the last pair with 5. The count ends at 8.

**Time complexity:** O(n log n). Sorting is O(n log n). The loop moves `l` right or `r` left on every step, and they start `n - 1` apart, so it runs at most `n - 1` times: O(n). For `n = 2 · 10^5` that is a few million steps, against 2 · 10^10 for the brute force.

**Space complexity:** O(n) for the prices. The pointers and the count are O(1).

Interesting observations:

- **Sorting is allowed because the answer ignores order.** The count depends only on which prices exist, not where they stand on the menu.
- **1 comparison settles 1 item.** In Case 1 the cheap end is finished; in Case 2 the costly end is useless. That is why the loop is linear.
- **Counting is not listing.** Adding `r - l` counts many pairs without visiting them. The answer can be 2 · 10^10 while the loop runs only 2 · 10^5 times.
- **The 3 rules of the statement map to 3 details of the code.** `i < j` is `l < r` and `r - l`; "at most" is `≤`; "up to 2 · 10^10" is a 64-bit count.

How we tested it:

- The brute force, trying every pair, checked every small test.
- Tests where many pairs cost exactly `X` (all prices equal, prices built in pairs `v` and `X - v`) catch `<`.
- Tests with many equal prices catch `l <= r` and `r - l + 1`.
- Tests with 2 · 10^5 snacks where every pair fits push the count to 19,999,900,000 and catch an `int` count.
- Tests with 2 · 10^5 snacks make the double loop do about 2 · 10^10 checks, far over the limit.
- Tests with 1 snack, no fitting pair, and prices sorted forward or backward check the ends.

Common mistakes:

- Forgetting to sort.
- Adding `r - l + 1`, or looping while `l <= r`.
- Comparing with `<`.
- Keeping the count in an `int`.
- Moving the wrong pointer: moving `r` after a fit throws away a price that may still fit with the next `l`. Each case must throw away the item that is truly finished.
- Counting both orders and forgetting to halve.

Related problems in this chapter: `closest-pair-to-target` (the same 2 fingers, but looking for the sum nearest to a target), `count-triplets-below` (fix 1 item, then count pairs exactly like here), and `count-pairs-in-range-sum` (pairs whose sum lies between 2 bounds: 2 counts like this one, subtracted).

Interview follow-ups:

- **What if you must count pairs with sum exactly `X`?** Count pairs with sum `≤ X`, then subtract the pairs with sum `≤ X - 1`. The same function, called twice.
- **What if pairs with sum between `L` and `R` are wanted?** Count `≤ R` minus count `≤ L - 1`.
- **What if prices can be negative?** Nothing changes. Sorting and the 2 cases only need the order, not the sign.
- **What if you cannot sort, because the list must stay as it is?** Copy it first, or sort indices. The count does not depend on the order, so working on a sorted copy is fine.
- **What if the budget changes for many questions?** Sort once. Each question is then a fresh O(n) scan, or, with binary search for each `l`, O(n log n) per question.
- **Can binary search replace the second pointer?** Yes: for each `l`, binary search the last `r` with `a[r] ≤ X - a[l]` and `r > l`. That is O(n log n) too. Two pointers is simpler and does the scan in O(n).

**Revision card:** sort; `l = 0`, `r = n - 1`; while `l < r`: if `a[l] + a[r] ≤ X`, `count += r - l`, `l++`; else `r--`. O(n log n), 64-bit count.

**When the order of the input does not matter, sort it, and let 2 fingers from the ends settle 1 item per step: a fit counts a whole block of partners at once.**
