## Problem

**Imran has `n` visitors at a science fair, and visitor `i` wears a badge with the school code `b_i`. Count the pairs of positions `i < j` for which `b_i = b_j`.**

```
Input:
6
4 2 4 9 4 2

Output:
4
```

Badge 4 is worn by 3 visitors: positions 1, 3 and 5. They form 3 pairs: (1, 3), (1, 5) and (3, 5). Badge 2 is worn by 2 visitors, positions 2 and 6, and they form 1 pair. Badge 9 is worn by 1 visitor, so it forms no pair. The answer is 3 + 1 = 4.

The obvious solution compares every visitor with every other visitor. It is correct, but for `n = 2·10^5` it makes about 2·10^10 comparisons. In this problem we replace those comparisons with a counting array, and we also look at what that array costs in memory. Time and memory together are what this chapter is about.

## Understand The Problem

Let's not jump to a solution. Let's read the problem slowly and ask questions first; it lowers the chance of a silly mistake.

> **Note:** In an interview, ask about the range of the values, not only about how many there are. Here the badge codes are at most 10^6. That one fact is what makes a simple array possible.

Break the statement into parts:

- **A pair means 2 different visitors.** A visitor is never paired with themself, and (3, 5) is the same pair as (5, 3). We count `i < j` only.
- **Same badge means equal numbers.** Two visitors with code 4 match. Codes 4 and 9 do not.
- **We count pairs, not schools.** If 3 visitors share a badge, that is 3 pairs, not 1.
- **One number to print.**

The shape of the solution, before we know it:

```
count = number of (i, j) with i < j and b[i] == b[j]
```

### Questions about the input

- How large can `n` be? **Up to 2·10^5.** So an O(n²) loop is in danger, as we will see.
- How large can a badge code be? **Between 1 and 10^6.** It fits in an `int`. It is also small enough to use as an array index.
- Can all visitors have the same badge? **Yes.** That is the case with the largest answer.
- Can all badges be different? **Yes.** Then the answer is 0.

### Questions about the size of the answer

The largest answer comes when all `n` visitors share one badge. Then every pair matches. The number of pairs of `n` things is `n(n − 1)/2`. For `n = 2·10^5` that is 200000 · 199999 / 2 = 19999900000, about 2·10^10.

A 32-bit `int` holds at most 2147483647, about 2.1·10^9. The answer can be about 10 times that. So the answer needs `long long` in C++ and `long` in Java. In Python there is nothing to worry about. In JavaScript a plain `Number` is exact up to 2^53, about 9·10^15, so 2·10^10 is safe.

## Coming Up With The Solution

Let's try a few examples by hand.

**Example 1:** `4 2 4 9 4 2` → 4.

**Why this example?** It is the sample. It has a badge worn 3 times, a badge worn 2 times and a badge worn once. These are the three cases that matter: a group of 3 gives 3 pairs, a group of 2 gives 1 pair, and a group of 1 gives nothing.

**Example 2:** `1000000 1 1000000 7 1000000` → 3.

**Why this example?** It uses the smallest code 1 and the largest code 10^6. If you build an array of size 10^6 instead of 10^6 + 1, the index 10^6 falls outside it. In C++ that is a silent memory error; in Java it is an exception.

**Example 3:** `11 22 33 44` → 0.

**Why this example?** All badges are different. Every group has size 1, and a group of size 1 must add 0. A formula that adds 1 for each group prints 4 here.

**Example 4:** `3 3 3 3 3` → 10.

**Why this example?** All 5 visitors share 1 badge. Then every pair matches, and there are 5 · 4 / 2 = 10 pairs. This is the shape of the largest answer.

**Example 5:** `5 5 5 8 8 8` → 6.

**Why this example?** Two groups of the same size. Each group of 3 gives 3 pairs, so the answer is 3 + 3 = 6. It shows that pairs inside different groups simply add up.

### Brute force

The direct way compares every pair:

```
count = 0
for i = 0 to n - 1:
    for j = i + 1 to n - 1:
        if b[i] == b[j]:
            count = count + 1
```

It is correct, and it is a good program to test against. But how many comparisons does it make? The inner line runs once per pair, so `n(n − 1)/2` times.

- For `n = 1000`: 499500 comparisons. Instant.
- For `n = 10^4`: about 5·10^7. About half a second.
- For `n = 2·10^5`: 19999900000, about 2·10^10. At about 10^8 simple steps per second, that is about 200 seconds.

The time limit is 1 second for C++. So this is a TLE, and making the comparison faster does not help. The problem is the number of comparisons, not their speed.

> **Note:** A quick test for a double loop: square the largest `n` and divide by 2. Here that is 2·10^10. Anything well above 10^8 will not pass in about 1 second. You can decide this from the constraints alone, before you write the loop.

### A better idea: sort first

If we sort the badges, equal badges end up next to each other. The sample becomes `2 2 4 4 4 9`. Now we can walk once from left to right and measure each run of equal values: a run of 2, a run of 3 and a run of 1. Each run of length `f` gives `f(f − 1)/2` pairs.

Sorting takes O(n log n). For `n = 2·10^5` that is about 2·10^5 · 18, roughly 3.6·10^6 steps. That passes easily. It is a real improvement from O(n²) to O(n log n), and it would also work if the codes were as large as 10^9.

Let's check it on Example 5, `5 5 5 8 8 8`. It is already sorted. The walk sees a run of three 5s and then a run of three 8s. Each run gives 3 · 2 / 2 = 3 pairs, so the answer is 6. The walk only compares each badge with the one just before it, so after sorting it needs only `n − 1` comparisons, not `n(n − 1)/2`.

But in this problem the codes are small, at most 10^6. So we can do even better, without sorting at all.

### Optimal

The idea is the same "classify, then count" idea. We do not care which visitor wears which badge. We only care how many visitors wear each badge.

**Step 1: count.** Make an array `f` of size 10^6 + 1, filled with 0. For each visitor with badge `x`, add 1 to `f[x]`. After one pass, `f[v]` is the number of visitors with badge `v`. This is called a frequency array.

For the sample `4 2 4 9 4 2`:

- `f[2]` = 2
- `f[4]` = 3
- `f[9]` = 1
- every other `f[v]` = 0

**Step 2: add up pairs inside each group.** A matching pair must have both visitors in the same group. And 2 visitors from the same group always match. So:

- Every matching pair belongs to exactly 1 group: the group of its badge.
- Inside a group of size `f`, every one of the `f(f − 1)/2` pairs matches.

So the answer is the sum of `f(f − 1)/2` over all badges `v`.

Why `f(f − 1)/2`? Each of the `f` visitors can be paired with the other `f − 1`. That gives `f(f − 1)` ordered pairs. Each unordered pair appears twice in that list, once as (x, y) and once as (y, x). So we divide by 2. The division is exact, because one of `f` and `f − 1` is even.

On the sample: badge 2 gives 2 · 1 / 2 = 1, badge 4 gives 3 · 2 / 2 = 3, and badge 9 gives 1 · 0 / 2 = 0. The answer is 1 + 3 + 0 = 4. It matches.

Let's do Example 2 as well, `1000000 1 1000000 7 1000000`. After the first pass `f[1]` = 1, `f[7]` = 1 and `f[1000000]` = 3. The first two add 0 each. The last one adds 3 · 2 / 2 = 3. The answer is 3. Here the second loop has to run all the way up to index 10^6, because that is where the only group lives.

Notice that a group of size 0 or 1 adds 0 by itself. So the loop can add `f(f − 1)/2` for every `v`, or it can skip the values with `f[v] < 2`. Both give the same answer. The references skip them, just so the dry run shows only the groups that matter.

**Attempt: add `f²` for each badge.**

**But this gives the wrong answer!** The square `f · f` counts ordered pairs (x, y), and it also counts each visitor with themself. For a group of 3 it adds 9 instead of 3. On the sample it prints 4 + 9 + 1 = 14 instead of 4. On all-different badges it prints `n` instead of 0.

A smaller version of the same mistake is `f(f + 1)/2`. That is the count of pairs `i ≤ j`, so each visitor is again paired with themself once. It adds 1 for every visitor, so it prints the answer plus `n`. On the sample that is 4 + 6 = 10.

> **Note:** For "pairs" always check the case of a group of size 1. One visitor alone forms no pair, so the term must be 0. `f(f − 1)/2` gives 0. `f²` gives 1 and `f(f + 1)/2` gives 1. That one check finds both mistakes.

**Attempt: keep the total in an `int`.**

**But this gives the wrong answer!** The values `f[v]` fit in an `int`: they are at most 2·10^5. The trouble is `f[v] * (f[v] - 1)`. If `f[v]` is an `int`, this product is computed in 32 bits. It first passes 2147483647 at `f = 46342`, where the true product is 2147534622. With one badge worn 46342 times, an `int` program printed −1073716337. With one badge worn 2·10^5 times, it printed 672547168 instead of 19999900000.

So write `1LL * f[v] * (f[v] - 1) / 2` in C++ and `(long) f[v] * (f[v] - 1) / 2` in Java, and keep the total in `long long` or `long`. The cast must be on the first factor. `(long long)(f[v] * (f[v] - 1))` casts after the overflow has already happened.

### How much memory?

The array has 10^6 + 1 entries. An `int` is 4 bytes, so that is about 4 MB. The memory limit is 256 MB, so this is small. In C++ make the array `static` or global: a local array of 4 MB on the stack can crash the program, because the stack is often only 1 to 8 MB. In Java `new int[1000001]` is on the heap, which is fine. In Python a list of 10^6 + 1 small numbers takes about 8 MB, also fine. In JavaScript an `Int32Array` takes 4 MB.

Compare this with the input. We store 10^6 + 1 counters even when `n` is 1. That is the price of the array: the memory depends on the range of the values, not on how many values there are. If the codes could be as large as 10^9, an array of 10^9 + 1 ints would need about 4 GB. Then you would sort, or use a hash map, which comes in a later chapter.

## Writing The Solution

If the two steps, count and add, are clear, this part is easy. Sanity checks first:

- Is the array size 10^6 + 1, so that index 10^6 is valid?
- Is the array `static` or global in C++ and C?
- Is each term `f(f − 1)/2`, not `f²` and not `f(f + 1)/2`?
- Is the product done in 64 bits: `1LL * f[v] * ...` in C++, `(long) f[v] * ...` in Java?
- Is the total `long long` / `long`?
- Is input fast? 2·10^5 numbers: in C++ use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. In Java use `StreamTokenizer` over a `BufferedReader`, never `Scanner`. `StreamTokenizer` stores numbers as `double`, which is exact here, since codes are at most 10^6.

[[code-tabs]]

The references also remember the largest badge `top` and stop the second loop there. It is not needed for speed: a loop of 10^6 steps is fast. It only keeps the loop short on small inputs.

## Testing / Reflection

Let's run the code on the sample `4 2 4 9 4 2` and watch the array and the total.

[[visual:badge-pairs-dry-run]]

The first loop raises `f[4]` to 1, then `f[2]` to 1, then `f[4]` to 2, `f[9]` to 1, `f[4]` to 3 and `f[2]` to 2. The second loop then visits the badges in order. At `v = 2` it adds 2 · 1 / 2 = 1. At `v = 4` it adds 3 · 2 / 2 = 3, so the total is 4. Badge 9 has `f[9]` = 1 and adds nothing. The program prints 4.

Now think about the largest test without the visual: 2·10^5 visitors, all with badge 7. The first loop runs 2·10^5 times and ends with `f[7]` = 200000. The second loop visits 7 badges and adds 200000 · 199999 / 2 = 19999900000 once. The brute force would have made 19999900000 comparisons to get the same number.

**Time complexity:** O(n + B), where B = 10^6 is the largest possible badge. The first loop is `n` steps. The second loop is at most 10^6 steps. Together that is at most about 1.2·10^6 steps.

**Space complexity:** O(B): the array of 10^6 + 1 ints, about 4 MB.

Interesting observations:

- **A small value range turns values into indexes.** Because codes are at most 10^6, the code itself tells us where to count. No search, no sorting.
- **Time can be bought with memory.** The brute force uses almost no extra memory and 2·10^10 steps. The frequency array uses 4 MB and about 10^6 steps. Here that trade is a very good deal.
- **The same formula keeps coming back.** `k(k − 1)/2` counted the even and odd pairs in `even-sum-pairs`; here it counts the pairs inside each badge group.

Common mistakes:

- A double loop over all pairs: TLE for `n = 2·10^5`.
- An `int` total or an `int` product: wraps once a badge repeats 46342 times.
- `f²` or `f(f + 1)/2`: both pair a visitor with themself.
- An array of size 10^6 instead of 10^6 + 1: index 10^6 is out of range.
- A 4 MB local array in C++: may overflow the stack.

Related problems in this chapter: `even-sum-pairs` (the same count with only 2 groups, even and odd) and `loop-shape-counter` (counting how many times a double loop runs, which is exactly `n(n − 1)/2` here).

Interview follow-ups:

- **Count the pairs with different badges.** All pairs minus matching pairs: `n(n − 1)/2` minus the answer. For the sample that is 15 − 4 = 11.
- **Can you do it in one pass?** Yes. Go through the visitors in order. Before you add 1 to `f[x]`, add the current `f[x]` to the answer: the new visitor forms a pair with each earlier visitor who has the same badge. A group of size `f` then adds 0 + 1 + 2 + ... + (f − 1), which is exactly `f(f − 1)/2`. This version also answers "how many pairs so far?" after every visitor.
- **Count the triples with the same badge.** Each group of size `f` gives `f(f − 1)(f − 2)/6` triples. For `f = 2·10^5` that is about 1.3·10^15, still fine in 64 bits, but the product `f(f − 1)(f − 2)` is about 8·10^15 before the division. That also fits, since 2^63 is about 9.2·10^18.
- **What if the codes go up to 10^9?** The array would need about 4 GB. Sort the codes and count runs in O(n log n), or use a hash map from code to count.

**Revision card:** pairs with equal values: count each value with a frequency array of size 10^6 + 1 (about 4 MB), then add `f(f − 1)/2` for each value, in 64 bits. O(n + 10^6) time. Never `f²` or `f(f + 1)/2`; never an `int` product (it wraps from `f = 46342`). The double loop is O(n²), about 2·10^10 steps at `n = 2·10^5`.

**When the values are small, let each value be its own index: one pass to count, one pass to add.**
