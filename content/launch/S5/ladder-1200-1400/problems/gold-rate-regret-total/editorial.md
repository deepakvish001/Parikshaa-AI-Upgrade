## Problem

**`n` gold prices are given in the order of the days. For every pair of days `i < j` with `p[i] > p[j]`, the pair regrets `p[i] - p[j]` rupees. Print the sum of all these regrets.**

```text
Input          Output
5              14
5 3 8 2 6
```

The pairs that regret are `5` and `3` (2), `5` and `2` (3), `3` and `2` (1), `8` and `2` (6), and `8` and `6` (2). Every other pair is a rise or a tie and adds nothing. `2 + 3 + 1 + 6 + 2 = 14`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This is a ladder problem: the topic is hidden on purpose. Before reading on, ask yourself which S5 tool the clue points to. The clue here is "every pair `i < j` with `p[i] > p[j]`". That phrase is the signature of an **inversion**, and inversions are counted with **merge sort**.

Let's break the statement into its **key parts**:

- The days come in a fixed **order**. A pair is always "earlier day, later day".
- A pair counts only if the **earlier** price is **strictly higher**. Equal prices add nothing.
- A counted pair adds the **difference** `p[i] - p[j]`, not just 1. This is the twist on a plain inversion count.
- We want the **sum** over all pairs.
- Up to `100000` days, prices up to `10^6`. The sum can reach about `2.5 · 10^15`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long totalRegret(vector<long long> p);  // sum of p[i] - p[j] over pairs i < j with p[i] > p[j]
```

### Questions about the input

- Can `n` be 1? **Yes.** There is no pair, so the answer is 0.
- Can prices repeat? **Yes.** A tie adds `0`, whichever way you look at it.
- Are the prices sorted? **No.** They are in the order of the days, which is the whole point.
- Can a price be 0 or negative? **No.** Every price is from 1 to `10^6`.

### Questions about the output

- One number? **Yes**, the total.
- Does it fit in 32 bits? **No.** Take `50000` days at `10^6` followed by `50000` days at 1. Every one of the `50000 · 50000 = 2.5 · 10^9` cross pairs regrets almost `10^6`. That is about `2.5 · 10^15`.
- Can the answer be 0? **Yes**, when the prices never go down.

### Questions about the speed

- How many pairs are there? About `n^2 / 2`, which is `5 · 10^9` for `n = 100000`. **Too many** to check one by one in 1 second.
- Is the clue familiar? **Yes.** "Pairs `i < j` with `a[i] > a[j]`" is the inversion count from the merge sort chapter. We need the same tool, with a sum instead of a count.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
p = 5 3 8 2 6   ->  14
```

**Why this example?** It is the first sample. It has rises (`3` then `8`), falls (`8` then `2`), and a pair far apart (`5` on day 0 and `2` on day 3). Listing the pairs by hand is still easy, so we can check any idea against it.

```text
p = 4 4 1 7 7 2   ->  20
```

**Why this example?** It is the second sample, and it is full of ties. The two `4`s give no regret to each other, and neither do the two `7`s. The `1` before the `2` is a rise, so it adds nothing either. A tie adds `0` whichever way it is handled, so ties cannot break the sum by themselves. They can still expose a merge step that loses track of which left values are waiting, so this sample is a good check for that part of the code.

```text
p = 6 5 4 3 2 1   ->  35
```

**Why this example?** Every pair regrets. The 15 pairs give `1 · 5 + 2 · 4 + 3 · 3 + 4 · 2 + 5 · 1 = 35` (5 pairs with a gap of 1, 4 pairs with a gap of 2, and so on). Falling prices are the worst case for the slow idea, because no pair can be skipped.

### Which tool, and why

The clue is a pair condition on positions and values at the same time: `i < j` **and** `p[i] > p[j]`. One sort would forget the positions; one scan would forget the values. **Merge sort** keeps both: it splits by position, and it merges by value. While it merges two halves, every left value is earlier than every right value, so for the pairs across the halves the position part is already true, and only the value part is left. That is exactly the shape of this problem. Counting pairs this way is the "merge sort counting" tool of S5; here we add up differences instead of 1s.

### Brute force

The direct idea is two loops:

```text
total = 0
for i in 0 .. n - 1:
    for j in i + 1 .. n - 1:
        if p[i] > p[j]:
            total += p[i] - p[j]
```

It is clearly right: it looks at every pair once. It is also clearly too slow: `5 · 10^9` pairs for `n = 100000`. A tight C++ loop does a few times `10^9` simple steps per second at best, so it needs several seconds. Our anti tests are built so it gets TLE. It is still our `brute.py`, because on small inputs it is the easiest thing to trust.

### Optimal

**Step 1: split the pairs.** Cut the days in the middle, at `m = n / 2`. Every pair `i < j` is one of three kinds:

- both days in the left half;
- both days in the right half;
- `i` in the left half and `j` in the right half (a **cross pair**).

The total regret is the sum over the three kinds. The first two are the same problem on a smaller list, so recursion handles them. Only the cross pairs need new work.

**Step 2: sorting the halves does not change the cross pairs.** For a cross pair, `i` is always in the left half and `j` in the right half, whatever order the days have **inside** each half. So if we sort the left half and sort the right half, the set of cross pairs is the same: still every left value with every right value. The regret of a cross pair depends only on its two values. So the cross regret is a property of the two **multisets** of values, not of their order inside the halves.

This is the key fact of the whole method. It lets the recursive call return its half **sorted**, as merge sort does, and the cross step works on two sorted lists.

**Step 3: cross regret of two sorted lists.** Let `L` and `R` be the sorted halves. We need

```text
cross = sum over l in L, r in R, l > r, of (l - r)
```

Fix one right value `r`. The left values bigger than `r` form a **suffix** of `L`, because `L` is sorted. If that suffix has `c` values with sum `s`, then `r` contributes

```text
(l1 - r) + (l2 - r) + ... + (lc - r) = s - c · r
```

So for each `r` we need only two numbers: how many left values are bigger, and their sum.

**Step 4: get `c` and `s` for free during the merge.** In the merge, we move the smaller front value to the output, again and again. When a right value `r` is moved, every left value still waiting is `> r` (if one were `<= r`, it would have gone first). And every left value already moved was `<= r`. So at that moment:

- `c` = the number of left values still waiting = `nl - i`;
- `s` = the sum of the left values still waiting.

We start `s` as the sum of all of `L`, and subtract each left value when it leaves. Then each right value adds `s - c · r` in O(1).

Here is the merge for `L = 3 5` and `R = 2 6 8`, the last merge of the first sample:

```text
start: waiting left = 3 5, s = 8
r = 2: 3 > 2 waits, so c = 2, s = 8  -> add 8 - 2 * 2 = 4   (5 - 2 and 3 - 2)
       move 3 (3 <= 6): s = 5
r = 6: 5 <= 6 leaves too: s = 0, c = 0 -> add 0
r = 8: c = 0 -> add 0
cross regret = 4
```

Together with the regrets inside the halves (`5 3` gives 2, and `8 2 6` gives 8), the total is `2 + 8 + 4 = 14`. That matches.

**Step 5: ties.** When `L[i] == r`, which one goes first? Our code moves the left value first (`left[i] <= r`). Then `r` sees only strictly bigger left values, which is the rule of the statement. If we moved the right value first, `r` would also count the equal left values, each with a regret of `r - r = 0`. The sum does not change. That is a nice property of this problem: ties are harmless for the **sum**. They are not harmless if you also print the number of regret pairs, as one follow-up below asks.

### Why the recursion is correct

Think of `sortCount(a)` as a promise: "give me a list, and I return it sorted, together with the total regret of the pairs inside it". The base case is a list of 0 or 1 days: already sorted, no pair, regret 0. For a longer list, we trust the promise on both halves (the leap of faith from S5), we add the cross regret from Step 4, and we return the merged list. Every pair is counted exactly once, at the one level where its two days are split into different halves. Each pair has such a level, because two different days are separated as soon as a cut falls between them.

### A merge with ties, step by step

The second sample has ties, so let's run its top merge too. The left half `4 4 1` sorts to `1 4 4`; the right half `7 7 2` sorts to `2 7 7`. Inside the left half, the two `4`s regret 3 each against the `1`: 6. Inside the right half, each `7` regrets 5 against the `2`: 10. Now the cross step:

```text
start: waiting left = 1 4 4, s = 9
r = 2: 1 <= 2 leaves first, s = 8; 4 > 2 waits
       c = 2, s = 8 -> add 8 - 2 * 2 = 4   (4 - 2 and 4 - 2)
r = 7: 4 and 4 leave, s = 0, c = 0 -> add 0
r = 7: c = 0 -> add 0
cross regret = 4
```

The total is `6 + 10 + 4 = 20`, the expected answer. Notice that the left `1` left before `r = 2` was handled: the `1` and the `2` are a rise (day 2 before day 5), not a regret. If the code had forgotten `s -= 1` when the `1` left, it would have added `9 - 2 · 2 = 5` for `r = 2` instead of 4, and the final answer would be too big.

### Wrong turns

**Wrong turn 1: subtract from the whole left sum.** A tempting shortcut is `cross += sum(L) - c · r`. It uses the right count but the wrong sum: the left values that already left are `<= r`, and they enter with a regret of `l - r <= 0`, which pulls the answer down. On the first sample the top merge would add `8 - 2 · 2 = 4` for `r = 2` (right), but `8 - 0 · 6 = 8` for `r = 6` (wrong: the `3` and `5` are below 6). The lesson: the sum must follow the same "still waiting" set as the count.

**Wrong turn 2: `int` for the product.** In C++, `(mid - i) * r` with two `int`s is computed in `int`, even if you add it to a `long long`. With 50000 waiting values and `r` near `10^6`, the product is `5 · 10^10`, far above `2^31 - 1`. Signed overflow is undefined behaviour in C++, so the result can be anything. Cast first: `(long long)(mid - i) * r`.

**Wrong turn 3: an `int` total.** The total itself can be `2.5 · 10^15`. In Java an `int` total wraps round to a wrong number without any error.

**Wrong turn 4: sort the whole list first.** Sorting all the prices loses the order of the days, and the order decides which pairs count. Merge sort works because it sorts only **inside** halves, and the halves keep the left-before-right order.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a left value move out when it is `<= r`? Yes, so `r` sees only strictly bigger values.
- Is `s` reduced every time a left value moves out? Yes, so `s` is always the sum of the waiting values.
- Is `c = nl - i` (or `mid - i`)? Yes.
- Is the product `c · r` computed in 64 bits? Yes, with a cast.
- Is the total 64-bit? Yes.
- Does `n = 1` return 0? Yes, the base case.

A few notes on the languages:

- **C++**: one `vector<long long>` and one buffer `tmp`, merged in place. The recursion is about 17 levels deep.
- **Java**: `long[]` arrays and a `long` total. `(long) (mid - i) * r` forces the product into 64 bits.
- **Python**: integers never overflow. The recursive version returns the sorted list and the regret as a pair, and runs `100000` prices well under a second.
- **C**: `long long` and `%lld`, a `malloc`ed buffer.
- **JavaScript**: the answer is at most about `2.5 · 10^15`, just under `2^53`, but the safe habit is to add each merge step to a `BigInt`. Each single step stays far below `2^53`, so the numbers inside the merge are exact.

[[code-tabs]]

The code is a plain merge sort. Only two lines are new: `ls -= left[i]` when a left value leaves, and `tot += ls - (nl - i) * r` when a right value leaves.

## Testing / Reflection

Let's watch the code on the first sample. The recursion goes down to single days, and on the way back each merge adds the regret of its cross pairs.

[[visual:gold-regret-dry-run]]

### What is the time complexity?

Each level of the recursion merges lists with `n` values in total, doing O(1) work per value: one compare, one move, and at most one addition. There are about `log2 n`, so 17, levels. The **time complexity** is O(n log n): about `1.7 · 10^6` value moves for `n = 100000`. The brute force does `5 · 10^9` pair checks, about 3000 times more.

### What is the space complexity?

O(n) for the buffer (or for the new lists in Python), plus O(log n) for the recursion stack.

### Hand run of the whole first sample

Let's follow every call on `5 3 8 2 6`:

```text
sortCount(5 3 8 2 6)
  sortCount(5 3)
    sortCount(5) -> (5), 0
    sortCount(3) -> (3), 0
    merge: r = 3, waiting 5, c = 1, s = 5 -> add 5 - 3 = 2
    -> (3 5), 2
  sortCount(8 2 6)
    sortCount(8) -> (8), 0
    sortCount(2 6)
      r = 6: 2 leaves first, c = 0 -> add 0
      -> (2 6), 0
    merge (8) with (2 6):
      r = 2: c = 1, s = 8 -> add 6
      r = 6: c = 1, s = 8 -> add 2
    -> (2 6 8), 8
  merge (3 5) with (2 6 8):
    r = 2: c = 2, s = 8 -> add 4
    3 and 5 leave, s = 0
    r = 6: add 0;  r = 8: add 0
  -> (2 3 5 6 8), 2 + 8 + 4 = 14
```

Every regret pair appears once: `5,3` in the first small merge, `8,2` and `8,6` in the middle merge, and `5,2` and `3,2` in the top merge. That is all five pairs from the statement.

### Reading the code once more

Three things in the code are easy to get almost right.

The **order of the two moves** inside the merge loop matters. The `while` loop first moves every left value that is `<= r`, and only then is `r` handled. So at the moment `r` adds its regret, the waiting left values are exactly the ones bigger than `r`. If you handled `r` first and then moved left values, the waiting set would be wrong by the values equal to or smaller than `r`.

The **leftover left values** after the loop (`out.extend(left[i:])`) add no regret. They are bigger than every right value, but each of those pairs was already counted when its right value left: at that moment the left value was waiting. Adding anything for them again would count those pairs twice.

The **base case** returns the list itself and 0. In Python this is `a`, a new list made by slicing, so changing it later cannot hurt the caller. In C++, Java and C the merge works inside one array with a buffer, and the base case simply does nothing.

### Why the slow idea is really slow

It is worth counting once, so the decision is not a guess. With `n = 100000` the pair loop runs `n · (n - 1) / 2`, about `5 · 10^9`, inner steps. Each step is a compare, and for half of them a subtraction and an addition. On our judge a C++ loop like this takes about 3 seconds; Java and Python are slower still. The merge sort does about `n · log2 n`, about `1.7 · 10^6`, moves, each a few simple steps. That is the difference between a few milliseconds and several seconds.

### Interesting observations

- The answer is the inversion count **weighted** by the size of each drop. If you replace every price by its rank (1 for the smallest, and so on), you get a different number, because the gaps change. The real prices matter.
- The total can also be written as `sum over i of p[i] · (later smaller days) - sum over j of p[j] · (earlier bigger days)`. The merge computes exactly these two kinds of counts, mixed together.
- The answer does not change if you add the same amount to every price, because every difference stays the same. So a test with prices near `10^6` and a test with the same shape near 1 give the same total. This is a quick way to build a test whose answer you already know.
- The answer doubles if you double every price. Together with the point above, the answer depends only on the gaps between prices and on their order.
- Reversing the list does not give the same answer. Reversed, every regret becomes a rise and every rise becomes a regret.
- A Fenwick tree (BIT) over the price values also works in O(n log n). Walk the days from left to right; for day `j`, ask the tree how many earlier prices are above `p[j]` and what they sum to. That needs a tree of counts and a tree of sums. Merge sort needs no extra structure, which is why S5 teaches it first.

### Quick checks on any answer

Before you trust a printed number, a few checks catch most bugs in seconds.

- **Never negative.** Every counted pair adds a positive amount. A negative answer means a wrong sum (wrong turn 1) or an overflow.
- **Zero for rising lists.** If the prices never go down, the answer must be 0. A code that prints anything else counts rises.
- **The falling formula.** For the list `n, n - 1, ..., 1`, a gap of `g` appears `n - g` times, so the answer is the sum of `g · (n - g)` for `g = 1 .. n - 1`. For `n = 6` that is 35, as above. For `n = 100` it is 166650.
- **An upper bound.** No pair regrets more than `max(p) - min(p)`, and there are at most `n · (n - 1) / 2` pairs. If your answer is bigger than their product, something counts twice.
- **Shuffling inside a half.** If you shuffle the first half among itself, the cross part must stay the same. This is Step 2 as a test.

### How our anti tests are built

- **Falling prices, `n = 100000`**: every pair regrets, about `5 · 10^9` of them, so the pair loop gets TLE.
- **Two halves**: `50000` prices near `10^6`, then `50000` prices near 1. The answer is about `2.5 · 10^15`, which breaks an `int` total. It also has huge counts of waiting values, which breaks an `int` product `c · r`.
- **Random prices** with large `n`: a mix of everything, and many products `c · r` above `2^31`.
- **Rising prices**: the answer is 0, and a code that miscounts waiting values shows up at once.

### How to test your own code

Write the brute force first; it is 6 lines. Then compare it with your merge sort on a few thousand random lists of length 1 to 10, with prices from 1 to 5, so that ties are everywhere. If both agree, test one big falling list, `n = 100000`, for speed, and one "two halves" list for overflow. The expected answer of the two-halves list is easy to bound by hand: about `2.5 · 10^9` pairs times almost `10^6`.

### Common mistakes

Most of these come from the merge step, not from the recursion.

- Checking all pairs: right, but too slow.
- Subtracting from the sum of the whole left half instead of the waiting part.
- Forgetting `ls -= left[i]` when a left value leaves.
- An `int` total, or an `int` product `count × price`.
- Sorting the whole list once, which loses the order of the days.
- Counting pairs (adding 1) instead of adding the difference.

### Edge cases our tests check

One day, two days falling and rising, all prices equal, rising and falling lists, a zigzag with ties, one deep dip at the end, a fall right after the first day, many ties around falls, the biggest single regret `10^6 - 1`, and totals near `2.5 · 10^15`.

### Where this shows up for real

Any "how much did the order cost us" question is a weighted inversion sum. A teacher who lines up students by roll number can ask: "for every taller student standing in front of a shorter one, by how many centimetres is the shorter one hidden?" A shop that sold stock in a bad order can ask how much money was lost to every later, cheaper sale. A ranking that disagrees with a second ranking can be measured by the total of the score gaps of the pairs it orders the wrong way.

### Interview follow-ups

- "Also print how many pairs regret." Add `c` (the waiting count) for every right value. Now the ties matter: with `left[i] <= r` moving first, equal values are not counted, which is what the statement wants.
- "Each day `j` wants its own regret: the sum over earlier days `i` with `p[i] > p[j]`." Carry the original index with each value through the merge, and add `s - c · r` to that index instead of to one total.
- "Only pairs at most `d` days apart." The halves trick fails, because the distance now matters. A sliding window with a BIT over values works.
- "Prices are updated online, and the total must be printed after each update." Merge sort is offline. A BIT or a balanced tree over values, with care for the order, is the next tool.
- "Count pairs where the drop is more than `k`." That is the `gap-above-k-pairs` problem in the merge sort chapter: two pointers inside the merge.

**Reflection: the clue "pairs `i < j` with `p[i] > p[j]`" always points to merge sort. Splitting by position and merging by value makes every cross pair look the same, and a running sum of the waiting left values turns each one into `s - c · r`.**
