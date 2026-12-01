## Problem

**A shop has a result for each of `n` days: a profit (positive), a loss (negative) or 0. Count the stretches of 1 or more consecutive days whose results add up to exactly `k`.**

```
Input:
6 5
2 3 -1 1 5 -5

Output:
5
```

5 stretches add up to 5: days 1 to 2 (2 + 3), days 1 to 4 (2 + 3 − 1 + 1), days 3 to 5 (−1 + 1 + 5), day 5 alone, and days 1 to 6, where all 6 days together give 5. Notice that 3 of the 5 start on day 1, and that 2 of them hold a loss. Both facts will matter.

## Understand The Problem

Let's not jump to code. First let's be sure what is counted.

Break the statement into parts:

- **A stretch is consecutive days**, from some day `l` to some day `r` with `l ≤ r`. A stretch of 1 day is allowed.
- **Its total is `a_l + ... + a_r`.** We need the total to be exactly `k`.
- **We count stretches, not totals.** 2 stretches with the same total but a different start or end are 2 different stretches.
- **Days can be negative.** A loss makes the total go down. So a longer stretch does not always have a bigger total.
- **`k` can be negative or 0 too.**

So the answer is the number of pairs `(l, r)` with `l ≤ r` and the total equal to `k`.

The shape of the solution, before we know it:

```
read n, k and the days -> walk the days once with a running total -> count, using a map, how many earlier totals fit -> print the count
```

> **Note:** "Consecutive" is the key word. If we could pick any days, not just a block, this would be a much harder problem. Because the days form a block, the total of days `l` to `r` can be written as a difference of 2 running totals. That is the idea this editorial builds.

### Questions about the input

- How many days? **From 1 to 10^5.** There are `n(n + 1) / 2` stretches, about 5 · 10^9. We cannot look at each one. We need something close to O(n).
- How big is a day? **From −10^9 to 10^9.** Each day fits in a 32-bit `int`, but the total of many days does not. The total of all days can reach 10^5 · 10^9 = 10^14. That needs 64 bits: `long long` in C++, `long` in Java.
- How big is `k`? **From −10^14 to 10^14**, so it is 64-bit as well.
- How big can the answer get? If every day is 0 and `k = 0`, every stretch counts: `n(n + 1) / 2`, which is 5000050000 for `n = 10^5`. That is bigger than 2^31 − 1 = 2147483647. **The answer needs 64 bits too.**

### Questions about the output

- What do we print? **1 integer**, the count.
- Can it be 0? **Yes**, when no stretch adds up to `k`.
- Is it unique? **Yes**, it is a count.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand first.

**Example 1:** days `2 3 -1 1 5 -5`, `k = 5` → `5`.

**Why this example?** It has a loss in the middle (−1) and a loss at the end (−5). The stretch "days 1 to 6" only works because the last day takes the total back down from 10 to 5. A method that assumes totals only grow would miss it. Also, 3 of the 5 stretches start on day 1, which will test how our method handles a stretch with nothing before it.

**Example 2:** days `0 0 0 0`, `k = 0` → `10`.

**Why this example?** Every stretch counts. It shows that the answer can be much bigger than `n`, and that many stretches can share the same start or the same end. For `n = 10^5` the same input gives 5000050000, which does not fit in an `int`.

**Example 3:** days `1000000000 1000000000 1000000000`, `k = 3000000000` → `1`.

**Why this example?** Each day fits in an `int`, but the total of all 3 does not. A running total kept in an `int` would go past 2147483647, wrap around to a negative number, and the program would print 0.

### Brute force

The direct way: for every start `l`, walk `r` from `l` to the end and keep a running total. Each time the total equals `k`, count 1.

```
count = 0
for l in 1 .. n:
    total = 0
    for r in l .. n:
        total += a[r]
        if total == k: count += 1
print count
```

Why is it correct? It visits every pair `(l, r)` with `l ≤ r` exactly once. For each pair, `total` is exactly `a_l + ... + a_r`, because it starts at 0 for each `l` and adds the days 1 by 1. So it counts exactly the stretches we want.

How fast is it? The inner loop runs `n + (n − 1) + ... + 1 = n(n + 1) / 2` times. For `n = 10^5` that is about 5 · 10^9 additions. Even in C++ that takes several seconds. We keep this method to check small tests.

### Optimal

**Step 1: prefix sums.** This idea is the base of the whole solution, so let's build it slowly.

Define `P[0] = 0`, and for each day `r`, `P[r]` = the total of days 1 to `r`. We can fill it with 1 addition per day:

```
P[0] = 0
P[r] = P[r - 1] + a[r]     for r = 1 .. n
```

`P[r]` is called a **prefix sum**: the sum of the first `r` days. `P[0]` is the sum of no days at all, which is 0. Here is Example 1:

```
day r :   0   1   2   3   4   5   6
a[r]  :       2   3  -1   1   5  -5
P[r]  :   0   2   5   4   5  10   5
```

Now the important fact. The total of days `l` to `r` is the total of days 1 to `r`, minus the total of days 1 to `l − 1`:

```
a[l] + a[l+1] + ... + a[r]  =  P[r] - P[l - 1]
```

Why? `P[r]` is `a[1] + ... + a[l−1] + a[l] + ... + a[r]`. `P[l − 1]` is `a[1] + ... + a[l−1]`. Subtract, and the first part cancels. What is left is exactly the stretch. Check it on Example 1: days 3 to 5 should give −1 + 1 + 5 = 5. And `P[5] − P[2] = 10 − 5 = 5`. Correct.

This is where `P[0]` earns its place. For a stretch that starts on day 1, `l − 1 = 0`, and the formula needs `P[0]`. Days 1 to 2 give `P[2] − P[0] = 5 − 0 = 5`. Without `P[0]` we could not write the stretches that start on day 1 at all.

**Step 2: turn stretches into pairs.** A stretch `l..r` adds up to `k` exactly when:

```
P[r] - P[l - 1] = k      which is the same as      P[l - 1] = P[r] - k
```

Write `j = l − 1`. Then `j` goes from 0 to `r − 1`. So:

> the number of stretches that **end** at day `r` = the number of indices `j` with `0 ≤ j < r` and `P[j] = P[r] − k`.

We have turned "count stretches" into "for each `r`, count the earlier prefix sums equal to a given value". That is a counting question about values, and counting values is exactly what a hash map is good at.

**Step 3: a count map, filled as we go.** Walk `r` from 1 to `n`. Keep a map `seen` from a prefix sum to how many times it has appeared among `P[0], P[1], ..., P[r − 1]`. At day `r`:

1. Compute `P[r]` from the previous one.
2. **Look:** add `seen[P[r] − k]` to the answer (0 if it is not there). These are all stretches that end at `r`.
3. **Add:** increase `seen[P[r]]` by 1, so later days can use it.

And before the first day, `seen` must already hold `P[0] = 0` once. That is the line `seen[0] = 1`. We never store the whole array `P`, only the current value `pre`:

```
seen = {0: 1}        # P[0] = 0 has appeared once
pre = 0, ans = 0
for each day x:
    pre += x                        # now pre = P[r]
    ans += seen.get(pre - k, 0)     # stretches that end today
    seen[pre] = seen.get(pre, 0) + 1
print ans
```

Let's run it on Example 1, `k = 5`:

- Start: `seen = {0: 1}`.
- Day 1, `x = 2`: `pre = 2`. Look for `2 − 5 = −3`: not there. `ans = 0`. Add 2: `seen = {0: 1, 2: 1}`.
- Day 2, `x = 3`: `pre = 5`. Look for `0`: there once. `ans = 1` (days 1 to 2). Add 5.
- Day 3, `x = −1`: `pre = 4`. Look for `−1`: not there. Add 4.
- Day 4, `x = 1`: `pre = 5`. Look for `0`: once. `ans = 2` (days 1 to 4). Add 5: now `seen[5] = 2`.
- Day 5, `x = 5`: `pre = 10`. Look for `5`: twice. `ans = 4` (days 3 to 5 and day 5 alone). Add 10.
- Day 6, `x = −5`: `pre = 5`. Look for `0`: once. `ans = 5` (days 1 to 6). Add 5.

We print 5. Correct. On day 5 the map answered "2 earlier prefix sums equal 5" in 1 lookup. Those are `P[2]` and `P[4]`, and they give the stretches 3..5 and 5..5.

Now Example 2, `0 0 0 0` with `k = 0`, where the counts in the map really grow. Every prefix sum is 0, and we look for `0 − 0 = 0` each day:

- Day 1: `pre = 0`. The map holds 0 once (the empty prefix). `ans = 1`. Then `seen[0] = 2`.
- Day 2: `pre = 0`. The map holds 0 twice. `ans = 1 + 2 = 3`. Then `seen[0] = 3`.
- Day 3: `ans = 3 + 3 = 6`. Then `seen[0] = 4`.
- Day 4: `ans = 6 + 4 = 10`. Then `seen[0] = 5`.

On day `r` the lookup returns `r`: the stretch can start on any of the days 1 to `r`. The answer is `1 + 2 + 3 + 4 = 10`. This is why the map must store **counts**, not just "seen or not seen". A set would say "yes, 0 was seen" and add 1 each day, for a total of 4.

You may have met this counting idea before, with plain values: to count pairs `i < j` with `a_i + a_j = t`, walk `j` and add the number of earlier values equal to `t − a_j`. Here the "values" are prefix sums and the pair rule is a difference, `P[r] − P[j] = k`, but the walk is the same: look up the partner among the earlier ones, then add yourself.

**Why is it correct?** We prove an invariant: when we reach day `r`, before the look, `seen[v]` is the number of indices `j` in `0..r−1` with `P[j] = v`, for every value `v`.

- Before day 1, the only index is `j = 0`, with `P[0] = 0`. The map is `{0: 1}`. True.
- At day `r`, the look reads `seen[P[r] − k]`, which by the invariant is the number of `j < r` with `P[j] = P[r] − k`. That is exactly the number of stretches ending at `r`. Then the add puts `P[r]` in, so the invariant holds for day `r + 1`.

Every stretch ends at exactly 1 day `r`, so summing over all `r` counts every stretch exactly once.

> **Note:** The order "look, then add" matters. If we add `P[r]` first and then look, then with `k = 0` the look finds `P[r]` itself and counts the "stretch" from `r + 1` to `r`, which is empty. On Example 2 that order prints 14 instead of 10. Looking first means only indices `j < r` are counted.

**How fast is it?** 1 pass, with 1 lookup and 1 update per day. Each is O(1) on average for a hash map, so the whole thing is O(n) on average: about 2 · 10^5 map operations for `n = 10^5`, against 5 · 10^9 additions for the brute force. The map holds at most `n + 1` keys, so the space is O(n).

Why "on average"? A hash map puts keys into buckets by their hash. Inputs made on purpose to put many keys into 1 bucket can slow it down. A later chapter covers such anti-hash inputs and custom hash functions. Our tests are ordinary data.

**Types.** `pre` can be up to 10^14 in size, so it is `long long` or `long`. `pre − k` is at most about 2 · 10^14 in size, still far inside 64 bits. The answer can be 5000050000, so it is `long long` or `long` too. A count stored in the map is at most `n + 1`, so it fits in an `int`, but the answer that adds them up does not.

**C++: `unordered_map<long long, long long>` and `find`.**

```cpp
unordered_map<long long, long long> seen;
seen.reserve(2 * n + 2);
seen[0] = 1;
long long pre = 0, ans = 0;
// for each day x:
pre += x;
auto it = seen.find(pre - k);
if (it != seen.end()) ans += it->second;
seen[pre]++;
```

We read with `find`. Writing `ans += seen[pre - k];` would also give the right number, because a missing key reads as 0. But it **inserts** that missing key with the value 0. Over `n` days it could add up to `n` useless keys and double the size of the map. `seen[pre]++` is fine, because we do want that key to exist. `reserve` makes room in advance so the map does not rehash again and again.

**Java: `HashMap<Long, Integer>`, `getOrDefault` and `merge`.**

```java
HashMap<Long, Integer> seen = new HashMap<>(4 * n + 4);
seen.put(0L, 1);
long pre = 0, ans = 0;
// for each day x:
pre += x;
ans += seen.getOrDefault(pre - k, 0);
seen.merge(pre, 1, Integer::sum);
```

`getOrDefault(pre − k, 0)` reads without inserting and never gives `null`. `merge(pre, 1, Integer::sum)` means "put 1 if `pre` is new, else add 1 to its count". It is the short way to write a counter in Java.

The keys are `Long` objects and the counts are `Integer` objects. That is **boxing**: each `long` is wrapped in an object, and each lookup with `pre − k` makes a new `Long`. It costs memory and time, roughly 50 to 80 bytes per entry. For 10^5 entries that is only a few megabytes and well under a second, so a `HashMap<Long, Integer>` is fine at these sizes. For 10^7 entries you would want a hand-written table of primitive `long` keys. Note `0L`. For a `HashMap<Long, Integer>`, `seen.put(0, 1)` does not even compile. But a lookup such as `seen.getOrDefault(0, 0)` does compile, because `get` and `getOrDefault` accept any `Object`. Java boxes the 0 as an `Integer`, which is never equal to a `Long` key, so the lookup silently finds nothing. Keep every key a `long`.

**Python: a `dict`.** `seen.get(pre - k, 0)` is the safe read. Python integers never overflow, so 64 bits is not a concern there.

**JavaScript: a `Map` with `Number` keys.** The largest values here are about 2 · 10^14 for a key and about 5 · 10^9 for the answer. Both are far below 2^53 ≈ 9 · 10^15, where a JavaScript `Number` stops being exact for whole numbers. So plain numbers are exact and no `BigInt` is needed.

**C: no hash map.** The C reference stores all `n + 1` prefix sums, sorts them by (value, index), and for each `r` counts the entries equal to `P[r] − k` with an index below `r` by 2 binary searches. That is O(n log n), still fast.

### The tempting wrong turns

**Wrong turn 1: forget `seen[0] = 1`.** It looks natural to start with an empty map, since "nothing has been seen yet".

**But this gives the wrong answer!** Every stretch that starts on day 1 needs `P[0] = 0`. On Example 1 the empty-map version misses days 1 to 2, days 1 to 4 and days 1 to 6, and prints 2 instead of 5. On Example 2 it prints 6 instead of 10. The 0 in the map is not a trick. It is the prefix sum of no days, and the formula needs it.

**Wrong turn 2: a sliding window.** For a problem like "count stretches with total `k`" many people reach for 2 pointers: grow the window on the right, and while the total is bigger than `k`, drop days from the left. That works when every day is a profit. Then a bigger window always has a bigger total, so once the total is too big, the left day can never be part of a good stretch that ends later.

With losses, that reasoning breaks. On Example 1 the window grows to days 1 to 5 with total 10, which is too big, so it drops days 1 and 2. But days 1 to 6 have total 5, because day 6 is a loss of 5. The window has already thrown day 1 away and never sees that stretch. It also misses day 5 alone. It prints 3 instead of 5. On Example 2, `0 0 0 0` with `k = 0`, it counts only 1 stretch per end and prints 4 instead of 10.

**Wrong turn 3: the running total in an `int`.** Each day fits in an `int`, so `int pre` feels safe. It is not. On Example 3 the totals are 1000000000, then 2000000000, then 3000000000, which is past 2147483647. In practice the value wraps around to −1294967296. In C++ signed overflow is undefined behaviour, and in Java it wraps silently. Either way the lookup for `pre − k` asks for the wrong value, and the program prints 0 instead of 1. Our tests have long runs of big profits, so the total passes 2^31 many times.

**Wrong turn 4: the brute force on the full input.** It is correct, but 5 · 10^9 steps do not fit in 1 second. The tests with 10^5 days catch it with TLE.

> **Note:** Before you reach for 2 pointers on a "sum of a stretch" problem, check the signs. If every value is positive, the window is fine. If values can be negative or 0, use prefix sums with a map.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Does the map start with the total 0 counted once?
- Is the order "look for `pre − k`, then add `pre`"?
- Are `pre`, `k` and the answer 64-bit (`long long`, `long`)?
- In C++, is the map read with `find`, so missing keys are not inserted?
- In Java, is the 0 key a `Long` (`0L`), and is the map read with `getOrDefault`?
- Are negative numbers read correctly? The fast readers must handle the minus sign.

[[code-tabs]]

The C++ and Java code match line by line: read `n` and `k`, start the map with 0, then 1 loop that adds the day, looks, and adds the total. Both use fast readers that handle the minus sign. Python and JavaScript are the same loop with a `dict` and a `Map`. C sorts the prefix sums instead of hashing them.

> **Note:** The count map never needs its keys in any order, so it does not matter that `unordered_map` and `HashMap` have no defined iteration order. A sorted `map` or `TreeMap` would also work, but it costs O(log n) per step instead of O(1) on average.

## Testing / Reflection

Let's run the code on the days `1 2 -2 3` with `k = 3`. Watch the map grow, and see the lookup on day 4 find 2 stretches at once.

[[visual:prefix-count-dry-run]]

The running totals are 1, 3, 1 and 4. On day 2 the total is 3, and `3 − 3 = 0` is in the map once: the stretch days 1 to 2. On day 3 the total is 1 again, so the map now holds the total 1 twice. On day 4 the total is 4, and `4 − 3 = 1` is in the map twice: the stretches days 2 to 4 (2 − 2 + 3) and day 4 alone. The answer is 3.

**Time complexity:** O(n) on average. 1 pass over the days, with 1 map lookup and 1 map update per day, each O(1) on average. For `n = 10^5` that is about 2 · 10^5 map operations. The brute force needs about 5 · 10^9 additions.

**Space complexity:** O(n) for the map, which holds at most `n + 1` different totals.

Interesting observations:

- **A stretch is a difference of 2 prefixes.** Once you see `sum(l..r) = P[r] − P[l − 1]`, a question about stretches becomes a question about pairs of numbers.
- **Pairs with a given difference are a map problem.** Counting `j < r` with `P[j] = P[r] − k` is the same as counting earlier values that pair with the current one, which you have done before for pairs with a given sum.
- **The empty prefix is real.** `P[0] = 0` is not a special case to patch in. It is the total of 0 days, and the formula needs it.
- **Signs decide the method.** With only positive days a window works. With losses only prefix sums do.

How we tested it:

- The brute force, which adds up every stretch directly, checked every small test.
- Small tests with days from −3 to 3 have many equal prefix sums, so the counts in the map are often bigger than 1.
- All-zero tests with `k = 0` give the largest answer, 5000050000 for `n = 10^5`, which catches a 32-bit answer and the window method.
- "Wrap" tests have long runs of profits so the running total passes 2^31, and `k` is the total of a long stretch across that point. They catch an `int` running total.
- Tests with days near 10^9 catch an `int` total at once.
- "Wave" tests alternate profits and losses, so the window method misses most stretches.
- Every test where a stretch starts on day 1 catches a map that does not start with 0.
- The tests with 10^5 days catch the O(n^2) method with TLE.

Common mistakes:

- Starting the map empty instead of with `{0: 1}`.
- Adding the current total before looking it up.
- Keeping the running total or the answer in an `int`.
- Using a sliding window when days can be negative.
- In C++, reading with `seen[pre - k]` and filling the map with useless zeros.
- In Java, looking up an `int` in a map whose keys are `Long`.
- A fast reader that drops the minus sign.

Related problems in this chapter: `pair-sum-count` (count pairs of values with a given sum, the same map counting idea on plain values) and `longest-distinct-streak` (a window that does work, because its rule only ever moves forward).

Interview follow-ups:

- **What if you need the longest stretch with total `k`?** Store in the map the **first** index where each prefix sum appeared, not a count. At day `r`, if `P[r] − k` is in the map at index `j`, the stretch `j + 1..r` is a candidate. Never overwrite an index once stored.
- **What if you need stretches whose total is divisible by `m`?** Use `P[r] mod m` as the key, and count earlier prefixes with the same remainder. Watch out for negative remainders in C++ and Java: use `((P % m) + m) % m`.
- **What if every day is positive?** Then the sliding window is correct and needs no map at all, only O(1) extra space.
- **What if the days are in a grid and you want rectangles with total `k`?** Fix a pair of rows, squash the columns between them into 1 array of column totals, and run this method on that array.
- **What if someone builds the input to slow down your hash map?** That is the anti-hash topic of a later chapter: a custom hash with a random seed fixes it.

**Revision card:** prefix sums and a count map; `seen = {0: 1}`; for each day, `pre += x`, then `ans += seen.get(pre − k, 0)`, then `seen[pre] += 1`; look before add; `pre` and `ans` in 64 bits; a window fails with negatives; O(n) on average.

**Turn every stretch into a difference of 2 prefix sums, let a count map remember the earlier ones, and never forget the 0 you start with.**
