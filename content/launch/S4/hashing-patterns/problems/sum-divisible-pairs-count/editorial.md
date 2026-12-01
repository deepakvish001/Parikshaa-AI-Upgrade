## Problem

**Given `n` score changes `s[1..n]` (they can be negative) and a number `k`, count the pairs of positions `i < j` such that `s[i] + s[j]` is a multiple of `k`. 0 and negative multiples count. Print the count as a 64-bit number.**

```
Input:
7 4
3 5 -1 8 4 7 1

Output:
7
```

The pairs with a sum that `4` divides are: `3 + 5 = 8`, `3 + 1 = 4`, `5 + (-1) = 4`, `5 + 7 = 12`, `-1 + 1 = 0`, `8 + 4 = 12` and `7 + 1 = 8`. That is 7 pairs. For example `3 + (-1) = 2` does not count, and neither does `3 + 7 = 10`.

## Understand The Problem

Let's not jump to code. Let's first be sure what "a multiple of `k`" means here, because negative numbers make it tricky.

The story: at a Diwali fair in Pune, each of `n` players spins a wheel and gets a score change `s[i]`: positive if they won points, negative if they lost, 0 if the wheel stopped on a blank. The organisers give a prize to every **team of 2 players** whose total is a whole number of rounds of the wheel, that is a multiple of `k`. They want to know how many prizes to prepare.

Let's break the statement into the parts that matter:

- **A team is 2 different players**, positions `i < j`. A player is never a team with themself, and the team `(i, j)` is the same as `(j, i)`.
- **The condition is on the sum:** `s[i] + s[j]` must be divisible by `k`. That is, `s[i] + s[j] = k · t` for some whole number `t`.
- **`t` may be 0 or negative.** A total of 0 counts (0 = `k · 0`), and so does `-8` when `k = 4`.
- **Values can be negative, 0 or positive.** `k` is always positive.
- **We print 1 number,** the count of teams.

The shape of the solution, before we know it:

```
for each player j in order:
    how many earlier players make a good team with j?  -> add that to the answer
    then remember player j for the players after
print the answer
```

This is the "count first, then add" walk from the lesson. The whole question is what to remember about each player, so that "how many earlier players fit `j`" is 1 quick lookup.

> **Note:** When a condition mixes 2 elements, try to split it into "something about `i`" and "something about `j`" that must match. For a sum that must be divisible by `k`, the something is the **remainder** of each value. Once a condition splits that way, a hash map can count the matches.

### Questions about the input

- How many players? **From 1 to 2 · 10^5.**
- How big is `k`? **From 1 to 10^9.** With `k = 1` every sum is a multiple of `k`, so every pair counts.
- How big is a score change? **From -10^9 to 10^9.** Negative values are allowed, so we must be careful with `%`.
- Can values repeat? **Yes.** Many players can have the same value or the same remainder.

### Questions about the output

- Can the answer be 0? **Yes,** when no 2 players fit.
- How large can it get? **With `k = 1`, all `n · (n - 1) / 2` pairs count.** For `n = 2 · 10^5` that is 19999900000, about `2 · 10^10`, which does not fit in a 32-bit `int` (2147483647). The count **must be 64-bit**.
- Can the sum itself overflow? **`|s[i] + s[j]|` is at most 2 · 10^9,** which does not fit in a 32-bit `int` either, so if you ever add 2 values, do it in 64 bits.

Short questions with big effects: negative values change how we take remainders, `k` up to 10^9 rules out an array indexed by remainder, and the answer size forces 64 bits.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `k = 4`, values `3 5 -1 8 4 7 1` → 7.

**Why this example?** It has a negative value (`-1`), values that are multiples of `k` (`8` and `4`), and values whose remainders complement each other (`3` and `1`). It is the "typical" case with every kind of value in it, and with 7 values we can still list all 21 pairs by hand.

**Example 2:** `k = 1`, values `-5 0 7 2` → 6.

**Why this example?** Every integer is a multiple of 1, so all `4 · 3 / 2 = 6` pairs count. Every remainder is 0 here. A program that forgets that remainder 0 pairs with remainder 0 prints 0.

**Example 3:** `k = 6`, values `3 9 -3 15 6` → 6.

**Why this example?** The values `3, 9, -3, 15` all have remainder 3, which is exactly half of 6, so any 2 of them add up to a multiple of 6: that is `4 · 3 / 2 = 6` pairs. The value `6` has remainder 0 and has no partner, because it is the only one. Note that `-3` has remainder 3, not `-3`: `-3 = 6 · (-1) + 3`.

Let's start from index 0 on Example 1 and test every pair the plain way, `(s[i] + s[j]) % 4`:

- `i = 1` (3): with 5 → 8 yes, with -1 → 2 no, with 8 → 11 no, with 4 → 7 no, with 7 → 10 no, with 1 → 4 yes. 2 pairs.
- `i = 2` (5): with -1 → 4 yes, with 8 → 13 no, with 4 → 9 no, with 7 → 12 yes, with 1 → 6 no. 2 pairs.
- `i = 3` (-1): with 8 → 7 no, with 4 → 3 no, with 7 → 6 no, with 1 → 0 yes. 1 pair.
- `i = 4` (8): with 4 → 12 yes, with 7 → 15 no, with 1 → 9 no. 1 pair.
- `i = 5` (4): with 7 → 11 no, with 1 → 5 no. 0 pairs.
- `i = 6` (7): with 1 → 8 yes. 1 pair.

Total `2 + 2 + 1 + 1 + 0 + 1 = 7`. That is the brute force: 2 loops over all pairs.

Now look at the remainders instead of the values. Modulo 4, the values `3 5 -1 8 4 7 1` have remainders `3 1 3 0 0 3 1`. Look at the 7 good pairs again: they are always a remainder 3 with a remainder 1, or a remainder 0 with a remainder 0. Never anything else.

Observations:

- **Only the remainders matter.** `s[i] + s[j]` is divisible by `k` exactly when `(r_i + r_j)` is divisible by `k`, where `r` is the remainder in `0..k-1`. Adding a multiple of `k` to a value never changes whether a sum is divisible by `k`.
- **Remainders are between 0 and `k - 1`, so `r_i + r_j` is between 0 and `2k - 2`.** The only multiples of `k` in that range are 0 and `k`. So a good pair has **`r_i + r_j = 0`** (both 0) or **`r_i + r_j = k`**.
- **So every remainder `r` has exactly 1 partner remainder:** `k - r` when `r > 0`, and `0` when `r = 0`. Both cases are the single formula **`need = (k - r) % k`**.
- **The partner of a remainder can be itself:** `r = 0` always, and `r = k / 2` when `k` is even. Those players pair with players of their own remainder.
- **`k` can be 10^9,** so the remainders can be huge numbers; we need a map from remainder to count, not an array of size `k`.

Let's check the second observation on pairs from Example 1. `5 + 7 = 12`: the remainders 1 and 3 add up to 4, which is `k`. `8 + 4 = 12`: the remainders 0 and 0 add up to 0. And a pair that fails, `3 + (-1) = 2`: the remainders 3 and 3 add up to 6, which lies between `k` and `2k` but is not `k`, so it is not a multiple of 4.

This is the complement idea from the first problem of this chapter, moved from values to remainders. There, the partner of `w` was `T - w`; here the partner of remainder `r` is `(k - r) % k`.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if (s[i] + s[j]) % k == 0: pairs = pairs + 1
print pairs
```

Clearly correct: every pair is looked at once, and the test is the definition. Note that `(s[i] + s[j]) % k == 0` is correct even with negative sums in C++ and Java: `-8 % 4` is `0` there too. The trouble with negative `%` appears only when we use the remainder as a **key**, as we will see.

How slow is it? It always tests `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about **2 · 10^10 tests**, each with an addition and a division. A division is one of the slowest simple operations a processor does. Even at 10^9 operations per second this would take 20 seconds or more, and the limit for C++ is 1 second. Our tests with `n = 2 · 10^5` make this brute force run far past the limit, so it is a TLE. On small tests it is a perfect checker, and it is our `brute.py`.

> **Note:** When you estimate time, count the expensive operations separately. 2 · 10^10 additions would already be too slow; 2 · 10^10 divisions are worse, because a 64-bit division takes many times longer than an addition.

### Optimal

The observations give the plan. Walk the players in order, with a map `cnt[r]` = how many **earlier** players have remainder `r`. For player `j`:

```
r    = remainder of s[j], in 0..k-1
need = (k - r) % k                 // the partner remainder
pairs = pairs + cnt[need]          // every earlier player with that remainder is a good team
cnt[r] = cnt[r] + 1                // now player j is an earlier player for the rest
```

Count first, then add yourself: so no player pairs with themself, and every pair is counted once, at its later player. This matters exactly for the self-partner remainders 0 and `k / 2`: player `j` with `r = 0` looks for `need = 0`, and must not find itself.

Let's walk Example 1 with `k = 4`. Values `3 5 -1 8 4 7 1`.

- `j = 1`, value 3: `r = 3`, `need = 1`. `cnt[1] = 0`, pairs 0. Then `cnt = {3: 1}`.
- `j = 2`, value 5: `r = 1`, `need = 3`. `cnt[3] = 1`, pairs 1. Then `cnt = {3: 1, 1: 1}`.
- `j = 3`, value -1: `r = 3`, `need = 1`. `cnt[1] = 1`, pairs 2. Then `cnt = {3: 2, 1: 1}`.
- `j = 4`, value 8: `r = 0`, `need = 0`. `cnt[0] = 0`, pairs 2. Then `cnt[0] = 1`.
- `j = 5`, value 4: `r = 0`, `need = 0`. `cnt[0] = 1`, pairs 3. Then `cnt[0] = 2`.
- `j = 6`, value 7: `r = 3`, `need = 1`. `cnt[1] = 1`, pairs 4. Then `cnt[3] = 3`.
- `j = 7`, value 1: `r = 1`, `need = 3`. `cnt[3] = 3`, pairs 7. Then `cnt[1] = 2`.

We print 7, the same as the 21 tests by hand, with 7 map lookups.

Example 3 shows the half remainder. `k = 6`, values `3 9 -3 15 6`, remainders `3 3 3 3 0`. For `r = 3` the partner is `(6 - 3) % 6 = 3`, itself. The walk adds `0, 1, 2, 3` for the 4 threes, which is 6, and the 6 at the end (remainder 0) finds `cnt[0] = 0`. Total 6. Because we count before adding, the first 3 does not pair with itself.

**Why is it correct?** Take any pair `i < j`. Its sum is divisible by `k` exactly when `r_i = need_j`, by the observations above. When the walk reaches `j`, player `i` is already in `cnt[r_i]`, so the pair is added at step `j`, once. It is not added at step `i`, because `j` is not in the map yet. A player is never matched with themself, because `cnt` is read before it is increased. So the total is exactly the number of good pairs.

**Taking remainders of negative numbers.**

This is the trap of this problem. In C++ and Java, the `%` operator keeps the sign of the left side: **`-1 % 4` is `-1`**, not 3. Python is different: `-1 % 4` is 3. Mathematically, the remainder of -1 modulo 4 is 3, because `-1 = 4 · (-1) + 3`.

Why does it matter? Because we use the remainder as a map key. Look at Example 1 with the plain `r = s % k` in C++:

- The value `-1` gets `r = -1` and is stored under the key `-1`.
- Later the value `1` (remainder 1) looks for its partner remainder 3. It finds the 2 players stored under 3 (the values 3 and 7), but not the value `-1`, which sits under `-1`.
- So the pair `-1 + 1 = 0`, a perfectly good team, is lost. The program prints 6. **But this gives the wrong answer!** The correct answer is 7.

The fix is to move every remainder into `0..k-1`:

- C++: `r = ((s % k) + k) % k`. The first `%` gives a value in `-(k-1)..k-1`, adding `k` makes it positive, and the second `%` brings `k..2k-1` back down.
- Java: `r = Math.floorMod(s, k)`, which does exactly that.
- Python: `r = s % k` is already correct.
- JavaScript: like C++, `%` keeps the sign, so use `((s % k) + k) % k`.

The lesson: before you use a remainder as an index or a key, make sure it is in `0..k-1`. Check it on 1 negative value by hand.

> **Note:** `((s % k) + k) % k` is safe in 64 bits here, because `|s % k| < k ≤ 10^9`, so the sum is less than 2 · 10^9. If `k` could be close to the largest 64-bit value, the addition itself could overflow; then use a branch: `r = s % k; if (r < 0) r += k;`.

**The other tempting wrong turns.**

**The partner of 0.** Many people write the partner remainder as `k - r`. That is right for `r = 1..k-1`, but for `r = 0` it gives `k`, and no remainder is ever `k`. So 2 multiples of `k` are never paired. In Example 1 the team `8 + 4 = 12` is lost and the program prints 6; in Example 2, where every remainder is 0, it prints 0 instead of 6. The fix is `(k - r) % k`, or a special case for 0. The lesson: test the formula at both ends of the range, `r = 0` and `r = k - 1`.

**Add, then count.** If you increase `cnt[r]` before reading `cnt[need]`, a player whose remainder is its own partner (0, or `k / 2`) pairs with themself. On Example 3 that gives `1 + 2 + 3 + 4 + 1 = 11` instead of 6. This is the same mistake as in `matching-jersey-pairs`, and it has the same fix.

**An array of counts.** "Remainders are small numbers, so use `cnt[0..k-1]` as an array." That is the fastest choice when `k` is small, say up to 10^6. But `k` can be 10^9 here, and an array of 10^9 counts needs 4 GB, far over the 256 MB limit. The program crashes or is killed before it reads the input. The lesson from the lesson: an array when the keys are small and dense, a map when they can be large. Only at most `n` different remainders ever appear, so a map with at most 2 · 10^5 keys is enough.

**A 32-bit count.** With `k = 1` and `n = 2 · 10^5` the answer is 19999900000. An `int` wraps around. Use `long long` or `long` for the total. A single count `cnt[r]` is at most `n` and fits in an `int`, so only the total needs 64 bits.

**C++: remainders in `0..k-1`, a map, and a 64-bit total.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int j = 0; j < n; j++) {
    long long r = ((s[j] % k) + k) % k;
    long long need = (k - r) % k;
    auto it = cnt.find(need);
    if (it != cnt.end()) pairs += it->second;
    cnt[r]++;
}
cout << pairs << "\n";
```

`reserve(2 * n + 1)` makes room for all the keys before the walk, so the table is never rebuilt while it grows. We look up `need` with `find`, so a missing key does not create an empty entry.

**Java: the same with `Math.floorMod`.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int j = 0; j < n; j++) {
    long r = Math.floorMod(s[j], k);
    long need = (k - r) % k;
    pairs += cnt.getOrDefault(need, 0);
    cnt.merge(r, 1, Integer::sum);
}
System.out.println(pairs);
```

`Math.floorMod(s, k)` returns a value with the sign of `k`, so here always `0..k-1`. The key type is `Long`, and `r` and `need` are `long`, so the lookups match. With `n = 2 · 10^5` the `HashMap` does at most 4 · 10^5 operations, well inside the 2-second limit even with boxing.

There is also a way without hashing, used by our C program, because C has no map in its library: turn every value into its remainder, sort the remainders, and count. The remainder-0 run pairs inside itself. Then 2 pointers walk in from both ends of the rest: if the 2 remainders add up to less than `k`, the left one is too small for every remaining partner, so move it right; if more than `k`, move the right one left; if exactly `k`, multiply the 2 run lengths, or, if both ends are the same remainder `k / 2`, count the pairs inside that run. That is O(n log n), and it is a nice use of the two-pointers chapter, but the map is shorter and is the pattern we want here.

A third way counts from the frequencies, like Way 1 in `matching-jersey-pairs`. Let `f[r]` be the number of players with remainder `r`. Players with remainder 0 pair among themselves: `f[0] · (f[0] - 1) / 2`. If `k` is even, the same holds for remainder `k / 2`. Every other remainder `r` with `r < k - r` pairs with remainder `k - r`, giving `f[r] · f[k - r]` teams, and we take each such pair of remainders once by only looking at `r < k - r`. It is correct, but it has 3 cases where the count-first walk has none, and each case is a place for a bug.

## Writing The Solution

Sanity checks before you submit:

- Is every remainder in `0..k-1`, also for negative values?
- Is the partner remainder `(k - r) % k`, so that 0 pairs with 0?
- Do you read `cnt[need]` before you increase `cnt[r]`?
- Is the total 64-bit?
- Is `cnt` a map, not an array of size `k`?

[[code-tabs]]

All 5 programs take the remainder in `0..k-1` first. Python, C++, Java and JavaScript then do the count-first walk with a hash map. The C program sorts the remainders and counts with 2 pointers, as described above. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so both the remainders and the answer are safe.

## Testing / Reflection

Let's run the code on Example 1 and watch each player look up its partner remainder.

[[visual:remainder-dry-run]]

Each step shows the value, its remainder in `0..3`, the partner remainder, and how many earlier players have it. The value `-1` is stored under remainder 3, so the last value, 1, finds 3 partners: 3, -1 and 7.

**Time complexity:** O(n) on average. Each player costs 1 remainder, 1 lookup and 1 update. For `n = 2 · 10^5` that is about 4 · 10^5 map operations, against about 2 · 10^10 sums and divisions for the brute force. The sort-and-2-pointers version is O(n log n).

**Space complexity:** O(n) for the map: at most 1 key per distinct remainder, and at most `n` remainders appear, even when `k` is 10^9.

Interesting observations:

- **Divisibility of a sum depends only on remainders.** Replace every value by its remainder first.
- **Every remainder has exactly 1 partner, `(k - r) % k`.** That turns a pair condition into a lookup, like `T - x` for a fixed sum.
- **2 remainders are their own partners:** 0 always, and `k / 2` when `k` is even. Count-first handles them with no special case.
- **Negative `%` is a language detail that becomes a wrong answer** as soon as the remainder is a key.
- **The size of `k` decides array or map.** The number of distinct keys is at most `n`, whatever `k` is.

How we tested it:

- The brute force, testing every pair with the sum itself, checked every small test.
- Tests with negative values, and with values and their negatives mixed, catch a negative remainder used as a key.
- Tests where every value is a multiple of `k`, including `k = 1`, catch the partner `k - r` for `r = 0`.
- Tests where every value has remainder `k / 2` check the self-partner case and "add, then count".
- Tests with `k = 1` or all multiples of `k` and `n = 2 · 10^5` make the answer about 2 · 10^10 and catch a 32-bit counter.
- Tests with `k` up to 10^9 rule out an array of size `k`.
- Tests with `n = 2 · 10^5` make the C++ brute force, about 2 · 10^10 pair tests, run far past 1 second.

Common mistakes:

- Using `s % k` as the key in C++, Java or JavaScript, where it can be negative.
- Writing the partner as `k - r` and missing pairs of multiples of `k`.
- Increasing the count before reading it.
- An `int` total.
- An array of size `k` when `k` can be 10^9.
- Adding 2 values in a 32-bit `int` in a check: `10^9 + 10^9` already overflows.

Related problems in this chapter: `tiffin-pair-earliest` (the partner of `w` is `T - w`, the same lookup on values), `matching-jersey-pairs` (count-first on equal values), and `xor-partner-pairs` (the partner of `a` is `a XOR x`, the same walk with another partner rule).

Interview follow-ups:

- **What if the difference `s[i] - s[j]` must be a multiple of `k`?** Then the 2 remainders must be **equal**, so it becomes `matching-jersey-pairs` on the remainders.
- **What if `k` is small, say at most 10^5?** Use an array `cnt[0..k-1]` instead of a map. Same walk, faster in practice.
- **What if we need triples with a sum divisible by `k`?** With remainders, fix the last element `j` and count pairs `i1 < i2 < j` whose remainders add up to `(k - r_j) % k`. That needs counts of pairs by remainder, which is O(n · k) if `k` is small, or a different idea when it is not.
- **What if the question is about subarrays whose sum is divisible by `k`?** Then take prefix sums, and count pairs of prefixes with **equal** remainders. That is the same map, on prefix remainders, and a classic follow-up of this chapter's ideas.
- **What if values arrive as a stream and you must report the count after each one?** The walk already does that: print `pairs` after every step.

**Revision card:** `r = s mod k` in `0..k-1` (`((s % k) + k) % k` or `Math.floorMod`); `need = (k - r) % k`; `pairs += cnt[need]`, then `cnt[r]++`. Map, not array (k up to 10^9). 64-bit total. Traps: negative `%`, partner `k - r` for 0, add-before-count, int total, O(n^2) pairs.

**A sum is divisible by `k` when the remainders complete each other: reduce every value to a remainder in `0..k-1`, look up its partner, and count before you add.**
