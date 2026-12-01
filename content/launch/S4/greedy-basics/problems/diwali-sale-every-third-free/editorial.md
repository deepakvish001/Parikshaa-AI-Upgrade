## Problem

**`n` items have prices `p[1..n]`. Split them into bills of at most 3 items; in a bill of exactly 3, the cheapest item is free. Print the least total to pay.**

```
Input:
7
300 150 500 200 450 100 250

Output:
1500
```

Dearest first, the prices are `500 450 300 250 200 150 100`. Bill them as `500 450 300`, `250 200 150` and `100`. The free items are 300 and 150, so Meena pays `1950 - 450 = 1500`.

## Understand The Problem

Let's not jump to code. The offer has 3 small rules, and each one matters.

- **Only a bill of exactly 3 items gives something free.** A bill of 1 or 2 items is paid in full.
- **The free item is the cheapest of its 3.** You cannot choose a dearer one to be free.
- **Meena chooses the bills.** Any item can go with any other items; the basket order does not matter.

So the total Meena pays is "the sum of all prices" minus "the sum of the free items". The sum of all prices is fixed. **Paying the least means making the free items worth the most.** That is the real question: which items can be free, and how dear can they be?

With `n` items there can be at most `n / 3` (rounded down) bills of 3, so at most that many free items. Using fewer bills of 3 never helps: a free item can only lower the total.

The shape of the solution, before we know it:

```
read p -> choose bills of 3 so the free items are as dear as possible -> print sum(p) - sum(free)
```

### Questions about the input

- How many items? **From 1 to 2 · 10^5.**
- How big is a price? **From 1 to 10^9 rupees.**
- Can prices repeat? **Yes.** If 2 items of a bill of 3 share the lowest price, exactly 1 is free; the total is the same either way.
- How big can the total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14`.** That needs `long long` in C++ and `long` in Java. Just 3 items of 10^9 already make 2 · 10^9 to pay, more than an `int` holds.

### Questions about the output

- Is there always an answer? **Yes.** Every split gives a total; we print the least.
- Can several splits give the least total? **Yes,** for example when prices tie. But we print only the total, which is 1 number.
- With 1 or 2 items? **Nothing is free;** print the sum.

> **Note:** "Minimise what you pay" here is the same as "maximise what you get free", because the sum of all prices does not depend on your choices. Rewriting the goal like this often makes the greedy choice easier to see.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `300 150 500 200 450 100 250` → `1500`.

**Why this example?** The prices are mixed up in the basket, and `n = 7` leaves 1 item alone after 2 bills of 3. Sorting and grouping is easy to check by hand.

**Example 2:** `10 20 30 40` → `80`.

**Why this example?** There is room for just 1 bill of 3. The question is which 3 items go into it. The tempting answer, the 3 cheapest, is wrong here.

**Example 3:** `999 1` → `1000`.

**Why this example?** No bill of 3 is possible. A solution that frees something anyway, or that reads past the end of the list, shows itself here.

Let's start with Example 2 and try every choice of the 1 bill of 3 by hand:

- Bill `10 20 30`, and `40` alone: 10 is free. Pay 90.
- Bill `10 20 40`, and `30` alone: 10 is free. Pay 90.
- Bill `10 30 40`, and `20` alone: 10 is free. Pay 90.
- Bill `20 30 40`, and `10` alone: 20 is free. Pay 80.

The best is 80: put the **3 dearest** items together and leave the cheapest alone. As soon as the 10 is in the bill, it is the free one, and 10 is the worst free item we could get.

Observations:

- **The free item of a bill is its cheapest.** So a cheap item in a bill of 3 "spends" the free slot on itself.
- **To make a free item dear, its 2 bill-mates must be at least as dear.** A free 300 needs 2 items of at least 300 next to it.
- **The dearest item can never be free** (unless it ties): nothing is dearer to sit next to it.
- **A leftover of 1 or 2 items is paid in full,** so it should be the cheapest items, the ones least worth freeing.

### The tempting wrong greedy

The lesson said: before trusting a greedy, look for a counter-example. A very natural greedy is **"sort cheapest first and make bills of 3 from the cheap end"**: `10 20 30`, then `40 ...`. It feels fair, and when `n` is a multiple of 3 it even gives the right answer.

**But on Example 2 it pays 90, and the right answer is 80!** With 4 items, the cheap-end grouping puts 10, 20 and 30 together, so 10 is free and 40 is left alone, paid in full. The leftover should have been the cheapest item, 10, not the dearest. That is the counter-example: `10 20 30 40`. The lesson: when groups do not divide evenly, **which end you start from decides who is left over**, and you want the leftovers to be cheap.

2 other tempting ideas fail too:

- **Bills of 3 in basket order** (no sorting). On `100 1 1 100 100 1` the bills are `100 1 1` and `100 100 1`: the free items are 1 and 1, so Meena pays 301. Sorted, the bills are `100 100 100` and `1 1 1`: 100 and 1 are free, so she pays 202.
- **"Every third item" counted from the wrong place.** Sorting dearest first and freeing positions 1, 4, 7, ... (that is `i % 3 == 0` in 0-based code) frees the dearest item of each group, which the offer never allows.

### Brute force

The plain way tries every way to split the items into bills. A neat way to list all splits: take the first item not yet billed; it goes into a bill alone, or with 1 other unbilled item, or with 2 others. Try all of these, and do the same for the rest.

```
best(set S of unbilled items):
    if S is empty: return 0
    i = the first item in S
    res = p[i] + best(S without i)                       // bill of 1
    for each j in S, j != i:
        res = min(res, p[i] + p[j] + best(S without i, j))   // bill of 2
        for each k in S after j:
            res = min(res, p[i] + p[j] + p[k] - min(p[i], p[j], p[k]) + best(S without i, j, k))
    return res
```

Remember the answers for each set (a bitmask of the items), and this is our `brute.py`. It is clearly correct: it tries every split.

How slow is it? The number of splits grows faster than `2^n`. With memory of every set it is about `2^n` sets, each trying up to `n^2` bills of 3. For `n = 18` that is already a few million steps, and for `n = 2 · 10^5` it is hopeless: `2^200000` is a number with about 60000 digits. The brute force checks only tiny tests.

> **Note:** For a "split into groups" problem, an exhaustive search over bitmasks is a good checker even when it only works for 15 to 20 items. Small random tests catch almost every wrong greedy, as Example 2 shows: 4 items are enough.

### Optimal

The hand run suggests the greedy: **sort the prices dearest first, cut the list into groups of 3 from the top, and free the third item of every full group.** A last group of 1 or 2 items, the cheapest ones, is paid in full.

In 1-based positions of the sorted list, the free items are positions **3, 6, 9, ...**; in 0-based code, the indices `i` with `i % 3 == 2`.

Let's walk Example 1. Sorted dearest first: `500 450 300 250 200 150 100`.

- Index 0: 500, paid. Index 1: 450, paid. Index 2: 300, **free**.
- Index 3: 250, paid. Index 4: 200, paid. Index 5: 150, **free**.
- Index 6: 100, paid (it is alone in the last bill).

Paid: `500 + 450 + 250 + 200 + 100 = 1500`. That is the answer.

**Why is it correct? An exchange argument, made into a count.** Take any split at all, and list its free items from dearest to cheapest: `f1 ≥ f2 ≥ ... ≥ fm`. Look at the `k`-th one, `fk`. Each of `f1, ..., fk` is the cheapest of its own bill of 3, so each has 2 bill-mates that are at least as dear as it, and so at least as dear as `fk`. That makes `3k` different items, all at least as dear as `fk`. So in the sorted list, `fk` is at most the price at position `3k`: **`fk ≤ q[3k]`**, where `q` is the sorted list, dearest first. Adding up:

```
f1 + f2 + ... + fm  <=  q[3] + q[6] + ... + q[3m]  <=  q[3] + q[6] + ... (all full groups)
```

The greedy frees exactly `q[3], q[6], q[9], ...`, which is the largest possible value. **No split can free more, so no split can pay less.**

The same idea can be told as swaps, the way the lesson does it. Take a best split that is not the greedy one. Look at the dearest item `x` that is in a different place than in the greedy split. If some bill of 3 holds a cheaper item while a dearer item sits in a bill of 1 or 2, swap them: the dearer item joins the bill of 3, and its free item can only get dearer or stay the same. If 2 bills of 3 "cross", like `{500, 200, 150}` and `{450, 300, 250}`, swap the middle items so that the 3 dearest are together: `{500, 450, 300}` and `{250, 200, 150}`. The free items change from 150 and 250 to 300 and 150, and the total free goes from 400 to 450. Each swap never makes the free total smaller, and after enough swaps we reach the greedy split. So the greedy split is as good as the best.

Let's check the counting bound on Example 2, `40 30 20 10`. Only 1 bill of 3 is possible, so `m ≤ 1`, and `f1 ≤ q[3] = 20`. The greedy frees exactly 20. The cheap-end grouping freed 10, below the bound, which is why it paid more.

And on Example 1, `500 450 300 250 200 150 100`, there is room for 2 bills of 3, so `m ≤ 2`. The bound says the dearest free item is at most `q[3] = 300` and the second at most `q[6] = 150`, so no split frees more than 450. The greedy frees exactly 300 and 150. Try to beat it by hand: to free 450 you would need 2 items of at least 450 next to it, but only 500 is dearer. To free 250 in the second bill, you need 2 more items of at least 250 that are not already used, but 500, 450 and 300 sit in the first bill. Each attempt runs into the same count.

A small detail about ties: if the sorted list is `5 5 5 5`, the free item is the third 5. Any 5 could be called "the free one"; the total is the same, so the code never has to decide which.

The cost of the greedy is the sort, `O(n log n)`, plus 1 pass. Nothing in the pass needs more than 64 bits.

**C++: sort dearest first, free every third.**

```cpp
sort(p.begin(), p.end(), greater<long long>());
long long pay = 0;
for (int i = 0; i < n; i++) {
    if (i % 3 != 2) pay += p[i];
}
cout << pay << "\n";
```

`greater<long long>()` sorts from the largest down. `p` is a `vector<long long>`, so `pay` adds in 64 bits.

**Java: sort up, then read from the top.**

```java
Arrays.sort(p);
long pay = 0;
for (int i = 0; i < n; i++) {
    long price = p[n - 1 - i];
    if (i % 3 != 2) pay += price;
}
System.out.println(pay);
```

`Arrays.sort` on a `long[]` is a fast primitive sort, but it only sorts up. Instead of sorting objects with a reverse comparator, we read the array from the end: `p[n - 1 - i]` is the `i`-th dearest price.

## Writing The Solution

If the counting argument is clear, the code is short. Sanity checks first:

- Is the list sorted **dearest first** (or read from the top)?
- Is the free item `i % 3 == 2` in 0-based code, the third of each group?
- Is a last group of 1 or 2 items paid in full?
- Is the total 64-bit?
- With `n = 1` or `n = 2`, is the answer the plain sum?

[[code-tabs]]

All 5 programs sort the prices, walk them from the dearest, skip every third one and add the rest. C uses `qsort` with a dearest-first compare, and JavaScript sorts a `Float64Array`, which sorts by value (a plain array would sort as text). C, C++ and Java add in 64-bit integers; JavaScript numbers are exact up to 2^53, far above 2 · 10^14.

## Testing / Reflection

Let's run the code on Example 1 and watch the free items appear.

[[visual:diwali-bills-dry-run]]

After sorting, every third price, 300 and then 150, is free; the other 5 are paid, and the total is 1500.

**Time complexity:** O(n log n) for the sort, and O(n) for the pass. For `n = 2 · 10^5` that is a few million steps, well inside 1 second.

**Space complexity:** O(n) for the prices. The pass needs only the running total.

Interesting observations:

- **Paying the least is freeing the most.** The sum of all prices is fixed.
- **A free item needs 2 dearer friends.** That one fact gives the bound `fk ≤ q[3k]`.
- **Start the groups from the dear end.** The leftovers then are the cheapest items.
- **When `n` is a multiple of 3, both ends give the same answer.** That is why the cheap-end greedy passes many tests and still is wrong.

How we tested it:

- The bitmask brute force checked every small test, up to 18 items.
- Tests with `n % 3` equal to 1 or 2, like `10 20 30 40`, catch grouping from the cheap end.
- Tests with cheap and dear items mixed in the basket catch billing in basket order.
- Every test with 3 or more items catches freeing `i % 3 == 0`.
- Tests whose total passes 2^31 - 1 catch a 32-bit total.
- Tests with all prices equal check ties.

Common mistakes:

- Grouping from the cheapest end.
- Not sorting at all.
- Freeing the first item of each group instead of the third.
- Keeping the total in an `int`.
- Sorting a JavaScript array without a compare function, which sorts numbers as text.

Related problems in this chapter: `most-shows-one-hall` (the lesson's activity selection with an exchange argument), `tempo-load-most-units` (sort by value per box and take the best first), and `cheapest-pairing-of-rates` (sort one list up and the other down, proved with a swap).

Interview follow-ups:

- **What if the offer is "buy `k`, get the cheapest free"?** Sort dearest first and free positions `k, 2k, 3k, ...`. The same counting proof works with `k` in place of 3.
- **What if the bill of 3 gets the cheapest item at half price?** Same grouping: the saving is half of each freed price, and the same bound holds.
- **What if each bill must have exactly 3 items, and `n` is a multiple of 3?** The greedy split already has only full bills, so the answer is the same.
- **What if items have categories and a bill must be from 1 category?** Solve each category on its own with the same greedy and add the totals.
- **What if you must print the bills too?** Print the sorted list in groups of 3 from the top.

**Revision card:** sort dearest first; free positions 3, 6, 9, ... (`i % 3 == 2`); pay the rest; 64-bit. O(n log n). Proof: the `k`-th dearest free item has `3k` items at least as dear, so it is at most `q[3k]`, and the greedy frees exactly those.

**When a choice "spends" itself on the cheapest member of a group, put the dearest members together and leave the cheap ones over: check the leftover end on a case like `10 20 30 40` before you trust any grouping.**
