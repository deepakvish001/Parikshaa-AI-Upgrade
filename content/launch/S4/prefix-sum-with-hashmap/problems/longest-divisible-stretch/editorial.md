## Problem

**Given `n` daily cash differences `a[1..n]` (some negative) and a bundle size `k`, find the length of the longest stretch of days in a row whose total is a multiple of `k`. A total of 0 or a negative multiple also counts. Print 0 if no stretch works.**

```
Input:
7 4
-3 4 2 -1 5 -6 1

Output:
5
```

Days 2 to 6 give `4 + 2 - 1 + 5 - 6 = 4`, one bundle of 4 rupees. No stretch of 6 or 7 days has a total that is a multiple of 4: the 7 days give 2, days 1 to 6 give 1, and days 2 to 7 give 5. So the answer is 5.

## Understand The Problem

Let's not jump to code. Let's first pin down what we are measuring and what we are allowed to ignore.

A **stretch** is days `l` to `r` with `l ≤ r`. Its total is `a[l] + ... + a[r]`, and it can be **settled exactly** when that total is `k · t` for a whole number `t`. With `k = 4`, the totals 4, 8, 0, -4 and -12 all work; 1, -2 and 6 do not. We want the largest `r - l + 1` among the stretches that work.

The details that decide the output:

- **We print a length, not the days.** If two different stretches of length 5 both work, the answer is just 5. There is no tie rule to worry about.
- **0 is a multiple of `k`.** A stretch where the extra cash and the missing cash cancel out can be settled with 0 bundles.
- **Negative totals count.** If the box was short by 8 rupees over some days and `k = 4`, that is 2 bundles the other way.
- **The answer can be 0.** If no stretch of at least 1 day works, we print 0. That is not a stretch of length 0, it is "none".
- **The answer can be `n`.** If the total of all days is a multiple of `k`, the whole list wins.

One small but useful fact about lengths: the stretch from day `d + 1` to day `i` has `i - d` days. In the fast method we will meet the stretch through its two prefix indexes, `d = l - 1` and `i = r`, and then its length is simply `i - d`, with no `+ 1`. Keeping that straight now saves an off-by-one later.

It helps to fix the meaning of "remainder" for negative numbers before we use it. The remainder of `x` by `k` is the number `m` with `0 ≤ m ≤ k - 1` such that `x - m` is a multiple of `k`. So the remainder of -3 by 4 is 1, because `-3 = 4 · (-1) + 1`. A total can be settled exactly when its remainder is 0.

The shape of the solution, before we know it:

```
read n, k, a -> for every stretch (l, r): is total(l..r) a multiple of k? -> keep the largest r - l + 1 -> print it (0 if none)
```

> **Note:** "Longest" and "count" problems over stretches look alike, but they need different things from a map. A count needs how many times each key appeared. A longest needs where each key appeared first. Decide which one you need before writing the loop.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is one difference? **From -10^9 to 10^9.** Negative, zero and positive.
- How big is `k`? **From 1 to 10^9.** Never 0, so `% k` is safe. Too big for an array of size `k`.
- How big can a prefix total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size.** 64 bits.

### Questions about the output

- Is there always an answer? **Yes,** a length from 0 to `n`.
- Does it fit an `int`? **Yes,** it is at most 2 · 10^5. Only the prefix needs 64 bits.
- Is it unique? **Yes,** it is one number.

Short questions, and they already tell us: 64-bit prefix, a map instead of an array of size `k`, and an answer that starts at 0.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, k = 4`, differences `-3 4 2 -1 5 -6 1` → `5`.

**Why this example?** It has negative values, and the running total starts below 0 and then goes above it. The best stretch sits in the middle, so it neither starts on day 1 nor ends on day `n`.

**Example 2:** `n = 5, k = 3`, differences `1 2 3 -3 3` → `5`.

**Why this example?** The whole list adds up to 6, a multiple of 3, so the answer is `n`. The best stretch starts on day 1, which is a special case for the fast method.

**Example 3:** `n = 3, k = 5`, differences `1 1 1` → `0`.

**Why this example?** Every stretch totals 1, 2 or 3, so nothing works and the answer is 0. It checks that we do not print a fake length.

Let's start from index 0 on Example 1, and since we want the longest, let's try the longest stretches first:

- Length 7, days 1 to 7: `-3 + 4 + 2 - 1 + 5 - 6 + 1 = 2`. Remainder 2. No.
- Length 6, days 1 to 6: `2 - 1 = 1`. No. Days 2 to 7: `2 + 3 = 5`. Remainder 1. No.
- Length 5, days 1 to 5: `-3 + 4 + 2 - 1 + 5 = 7`. No. Days 2 to 6: `4 + 2 - 1 + 5 - 6 = 4`. **Yes.**

We stop at the first length that works: 5. That is a correct method, and it is quick when the answer is long. But if the answer is 0, it checks every stretch of every length before it can say so.

Observations:

- **Every stretch total is a difference of prefixes.** With `pre[0] = 0` and `pre[i] = a[1] + ... + a[i]`, the total of `l..r` is `pre[r] - pre[l - 1]`.
- **A sliding window does not apply.** With negative values, growing a stretch can lower its total, so there is no "shrink when too big" rule.
- **Only remainders matter.** Adding a whole bundle to a total does not change whether it can be settled.
- **The longest stretch for a fixed end has the earliest start that works.** If days `3..9` and `6..9` both work, `3..9` is longer.

### Brute force

Try every start, extend the end with a running total, and keep the longest length that works.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + a[r]
        if total % k == 0: best = max(best, r - l + 1)
print best
```

It is correct: every stretch is checked once. `total % k == 0` is right even for negative totals, because a remainder of 0 is 0 in every language.

How slow is it? It looks at all `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is about **2 · 10^10** additions and remainders, tens of seconds in C++, against a limit of 1 second. The "longest first" order from the hand run does not save it either: when the answer is small or 0, it still checks almost every stretch. On small tests the brute force is our checker, `brute.py`.

The cost is not in computing each total; the running total already makes that O(1). The cost is in the number of stretches. To go faster, we must decide about many starts at once.

Could the "longest first" order from the hand run be the better idea? It tries length `n`, then `n - 1`, and so on, and stops at the first length that has a working stretch. With prefix sums each stretch is one subtraction, so length `L` costs `n - L + 1` checks. If the answer is `n`, that is 1 check. But on Example 3, and on any input with answer 0, it tries every length down to 1 and checks all `n(n + 1) / 2` stretches. The worst case is unchanged, and our tests include large inputs whose answer is 0. A good order helps only when the input is kind. We need an idea whose cost does not depend on the answer.

### Optimal

Let's turn "the stretch works" into a statement about its two prefixes.

The total of `l..r` is `pre[r] - pre[l - 1]`. Write each prefix as full bundles plus a remainder: `pre[i] = k · q_i + m_i` with `0 ≤ m_i ≤ k - 1`. Then

```
pre[r] - pre[l - 1] = k · (q_r - q_(l-1)) + (m_r - m_(l-1))
```

The first part is a multiple of `k`. The second part lies strictly between `-k` and `k`, and the only multiple of `k` there is 0. So:

**The stretch `l..r` can be settled exactly when `pre[r]` and `pre[l - 1]` have the same remainder.**

Now fix the end `r`. Every start `l` with `pre[l - 1]` in the same remainder box as `pre[r]` works. The longest of those stretches uses the **smallest** such index `l - 1`. So for every remainder we only need one number: **the first prefix index where that remainder appeared.** Later appearances can never give a longer stretch for any future end, because the first one is always further to the left.

That gives the loop. Keep a map `first` from remainder to its first index. Walk `i = 1..n`:

- Compute `rem`, the remainder of `pre[i]`.
- If `rem` is not in the map, store `first[rem] = i`. This prefix may be the left side of a stretch later.
- If `rem` is already there, the stretch from day `first[rem] + 1` to day `i` works. Its length is `i - first[rem]`. Compare it with `best`, and **do not change `first[rem]`**.

The map starts as **`{0: 0}`**: the prefix `pre[0] = 0` belongs to index 0, before day 1, and has remainder 0. It is the left side of every stretch that starts on day 1.

Let's walk Example 1 with `k = 4`. The map starts as `{0: 0}` and `best = 0`.

- Day 1: `pre = -3`, remainder 1. New, store `first[1] = 1`.
- Day 2: `pre = 1`, remainder 1. Seen at index 1, length `2 - 1 = 1` (day 2 alone, total 4). `best = 1`.
- Day 3: `pre = 3`, remainder 3. New, store `first[3] = 3`.
- Day 4: `pre = 2`, remainder 2. New, store `first[2] = 4`.
- Day 5: `pre = 7`, remainder 3. Seen at index 3, length `5 - 3 = 2` (days 4 to 5, total 4). `best = 2`.
- Day 6: `pre = 1`, remainder 1. Seen at index 1, length `6 - 1 = 5` (days 2 to 6). `best = 5`.
- Day 7: `pre = 2`, remainder 2. Seen at index 4, length `7 - 4 = 3`. `best` stays 5.

We print 5. Look at day 6: remainder 1 was seen at index 1 and again at index 2. Because we kept index 1, the stretch is 5 days long. If the map had been updated to index 2, we would have found only 4 days.

Example 2 shows the starting entry at work. The prefixes of `1 2 3 -3 3` are `1, 3, 6, 3, 6`, with remainders by 3 of `1, 0, 0, 0, 0`. On day 2 the remainder 0 is found at index 0, length 2. On day 5 it is still index 0, length 5. Without `{0: 0}` the first 0 would be stored at index 2, and the best would be `5 - 2 = 3`.

Example 3 is the quiet case. The prefixes of `1 1 1` are `1, 2, 3`, and with `k = 5` their remainders are `1, 2, 3`. Each one is new when it appears, so each day only stores its index and the candidate is 0. `best` never leaves 0, and we print 0, exactly the "none" the statement asks for. Nothing special was needed: an answer of 0 is simply "no remainder ever repeated".

Now the tempting wrong turns.

The first is the remainder of a negative number. In Example 1 the first prefix is -3. In C++, Java, C and JavaScript, `-3 % 4` is **-3**, not 1. These languages round the quotient toward 0, so the remainder copies the sign of the left side. Python rounds down, and its `-3 % 4` is 1. With the raw `pre % k` as the key, the prefix -3 sits in box -3 and the prefix 1 sits in box 1. They differ by exactly one bundle, but the map never matches them. On Example 1 the program then finds only days 3 to 6 (box 1 first seen on day 2), length 4. **This gives the wrong answer!** The bug hides on every test where all prefixes have the same sign. The fix is to shift the remainder into `0..k - 1`:

```
rem = ((pre % k) + k) % k
```

In Java, `Math.floorMod(pre, k)` does the same.

> **Note:** If a prefix can be negative and you use `pre % k` as a key, an index or a comparison in C++, Java, C or JavaScript, write `((pre % k) + k) % k` or `Math.floorMod(pre, k)`. Check it on one negative number by hand: the remainder of -3 by 4 must come out as 1.

The second wrong turn is to update the map every time: `first[rem] = i` on every day. It is an easy slip, because in the counting version of this problem the map is updated every day. Here it turns "first index" into "last index", and `i - last[rem]` is the **shortest** matching stretch ending at `i`, not the longest. On Example 1 it also prints 4. The lesson: when we want the longest, the map is written once per key and only read after that.

The third wrong turn is to forget `{0: 0}`. On Example 1 it changes nothing, since the answer does not start on day 1. On Example 2 it prints 3 instead of 5. Every "longest stretch" problem with prefixes has a candidate that starts on day 1, and index 0 is the only way the map can see it.

A fourth idea fails for size: an array `first` of length `k`, filled with "not seen". With `k` up to 10^9 that is gigabytes. The map holds at most `n + 1` keys, whatever `k` is.

**Why is it correct?** For any end `i`, the stretches ending at `i` that work are exactly those whose left prefix index `d = l - 1` has the same remainder as `pre[i]`. Among them, the longest has the smallest `d`, and `first[rem]` is exactly the smallest index with that remainder among `0..i - 1`, since we store each remainder at its first appearance and never change it. So `i - first[rem]` is the longest stretch ending at `i`, and the maximum over all `i` is the longest stretch overall. If no remainder ever repeats, no stretch works, and `best` stays 0.

**C++: shifted remainder, `try_emplace` keeps the first index.**

```cpp
unordered_map<long long, int> first;
first[0] = 0;
long long pre = 0;
int best = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long long rem = ((pre % k) + k) % k;
    int j = first.try_emplace(rem, i).first->second;
    best = max(best, i - j);
}
cout << best << "\n";
```

`try_emplace(rem, i)` inserts `i` only if `rem` is new, and returns the stored entry either way. For a new remainder `j = i`, the candidate is 0 and changes nothing. For an old one `j` is its first index. This writes the "new or old" rule in one line, without a second lookup.

**Java: `Math.floorMod` and `putIfAbsent`.**

```java
HashMap<Long, Integer> first = new HashMap<>();
first.put(0L, 0);
long pre = 0;
int best = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long rem = Math.floorMod(pre, k);
    Integer old = first.putIfAbsent(rem, i);
    int j = (old == null) ? i : old;
    best = Math.max(best, i - j);
}
System.out.println(best);
```

`putIfAbsent` stores `i` only for a new key and returns the old value, or `null` when the key was new. The key is a `Long`, so the start entry is `0L`. `best` can be an `int`, because it is at most `n`.

There is also a way without a map, and our C solution uses it: make the pairs `(remainder, index)` for all `n + 1` prefixes, sort them by remainder and then by index, and in each group of equal remainders the longest stretch is the last index minus the first. That is O(n log n), and it shows the same idea from another angle: within one remainder box, only the leftmost and the rightmost prefix matter.

## Writing The Solution

If the remainder argument is clear, this part is short. Sanity checks first:

- Is the prefix 64-bit?
- Is the remainder shifted into `0..k - 1` outside Python?
- Does the map start with `{0: 0}`?
- Is a remainder stored only the first time it appears, never overwritten?
- Is the candidate `i - first[rem]`, the number of days from `first[rem] + 1` to `i`?
- Does `best` start at 0, so that "no stretch" prints 0?

[[code-tabs]]

The Python, C++, Java and JavaScript programs walk the days once with a map from remainder to first index. The C program sorts the pairs `(remainder, index)` and measures each group. In JavaScript the prefixes stay far below 2^53, so plain numbers are exact. Java reads the input with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch the map stay fixed while the best grows.

[[visual:exact-note-dry-run]]

The remainders of the prefixes are 1, 1, 3, 2, 3, 1, 2. Remainder 1 is stored at index 1 on day 1 and never moved. On day 6 it gives the stretch from day 2 to day 6, length 5.

**Time complexity:** O(n) on average. Each day does one addition, one remainder and one map operation. For `n = 2 · 10^5` that is under 10^6 simple steps, against 2 · 10^10 for the brute force. The sorting version is O(n log n).

**Space complexity:** O(n) for the map, at most `n + 1` keys.

Interesting observations:

- **Same remainder, divisible difference.** Two prefixes with equal remainders always bound a stretch whose total is a multiple of `k`.
- **The longest needs the first occurrence; the count needs all of them.** The same remainders answer both questions, with a different value in the map.
- **Write once, read many.** In "longest" problems the map entry for a key is set at its first appearance and only read after that.
- **The candidate for a new key is 0.** Treating a new remainder as "first index = `i`" makes the loop uniform and harmless.
- **`{0: 0}` is the empty prefix,** the left side of every stretch that starts on day 1.

How we tested it:

- The brute force, testing every stretch, checked every small test.
- Tests where the running total crosses 0, with a moderate `k`, catch a raw negative remainder. The first sample does it too.
- A test where remainder 0 repeats 6 times, and the first sample, catch a map that keeps the last index.
- Tests where the whole list is a multiple of `k` catch a missing `{0: 0}`; their answer is `n`.
- Tests with only positive values and a huge `k` have no repeated remainder, so the answer is 0.
- Tests with `n = 2 · 10^5` make the brute force run for more than 20 seconds.

One hidden edge test is good to walk by hand: `k = 4` and `-1 -1 -1 5 1`. The prefixes are `0, -1, -2, -3, 2, 3`, with true remainders `0, 3, 2, 1, 2, 3`. Remainder 3 appears at index 1 and again at index 5, so days 2 to 5 work, length 4 (`-1 - 1 + 5 + 1 = 4`). The raw C++ remainders `0, -1, -2, -3, 2, 3` are all different, so the buggy program prints 0.

A second edge test is aimed at the overwriting map: `k = 5` and `5 0 0 0 0 1`. The prefixes are `5, 5, 5, 5, 5, 6`, so remainder 0 appears at indexes 0, 1, 2, 3, 4 and 5. With the first index kept, day 5 measures `5 - 0 = 5`: days 1 to 5, total 5. A map that overwrites moves remainder 0 forward every day, so on every day it measures only 1, and it prints 1. Zeros after a hit are the classic way to make "first" and "last" far apart.

This problem and `stretches-divisible-by-k` read the same remainders, so one pass could answer both: keep the count of each remainder for the number of stretches, and its first index for the longest one. The two maps never disagree about the keys. They only store different facts about each key, and that is the whole difference between the two problems.

Common mistakes:

- Using a negative remainder as the key.
- Updating the map on every day, which keeps the last index.
- Forgetting `{0: 0}`.
- Measuring `i - first[rem] + 1`, which counts one day too many: the stretch starts at `first[rem] + 1`.
- Starting `best` at 1, or at `-1`, instead of 0.
- Trying to make an array of size `k`.

Related problems in this chapter: `stretches-divisible-by-k` (the same remainders, but count the stretches), `longest-zero-total-stretch` (the same first-occurrence map with the prefix itself as the key), and `longest-target-stretch-signed` (the first-occurrence map with a lookup of `pre - k`).

Interview follow-ups:

- **What if you must print the stretch itself, the earliest one on ties?** Keep `best_l` and `best_r`, and replace them only on a strictly longer candidate. Since `i` grows, the first stretch of the best length found is the one that ends first.
- **What if you want the shortest such stretch instead?** Keep the last index of each remainder, the opposite choice. That is exactly the "wrong" map from this problem, used on purpose.
- **What if `k` is small, say up to 10^5?** An array of size `k`, filled with -1, replaces the map and is faster.
- **What if you want the longest stretch whose total leaves remainder `t`?** Look up the first index of remainder `(rem - t) mod k` instead of `rem`.
- **What if the values are so large that the prefix overflows 64 bits?** Keep only the remainder: `rem = (rem + a[i] mod k) mod k`.

**Revision card:** `first = {0: 0}`; each day `pre += a[i]`, `rem = ((pre % k) + k) % k`; if `rem` is new store `first[rem] = i`, else `best = max(best, i - first[rem])`; never overwrite. O(n), 64-bit prefix.

**Two prefixes with the same remainder fence in a divisible stretch: to make it the longest, remember only where each remainder was seen first, and never let a later copy move it.**
