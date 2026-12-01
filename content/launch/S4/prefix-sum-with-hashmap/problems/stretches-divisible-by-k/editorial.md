## Problem

**Given `n` daily changes `a[1..n]` (some negative) and a truck size `k`, count the stretches of days in a row whose total is a multiple of `k`. A total of 0, or a negative multiple like `-2k`, also counts.**

```
Input:
6 3
-2 5 -4 3 1 -6

Output:
7
```

The 7 truck-exact stretches are: days 1 to 2 (total 3), days 1 to 5 (total 3), days 1 to 6 (total -3), days 3 to 5 (total 0), days 3 to 6 (total -6), day 4 alone (total 3) and day 6 alone (total -6). Every other stretch leaves some bags that do not fill a truck.

## Understand The Problem

Let's not jump to code. Let's first pin down what "a multiple of `k`" means here, because negative numbers make it less obvious than it looks.

A **stretch** is days `l` to `r` with `l ≤ r`, and its total is `a[l] + ... + a[r]`. The stretch counts if the total equals `k · t` for some whole number `t`. With `k = 3`, the totals 3, 6, 0, -3 and -6 all count. The totals 1, -2 and 5 do not.

Two things surprise people:

- **0 counts.** `0 = 3 · 0`. A stretch where the bags in exactly cancel the bags out is truck-exact: no truck moves, and nothing is left over.
- **Negative totals count.** `-6 = 3 · (-2)`: 2 full trucks went out. The sign does not matter, only whether a remainder is left.

It helps to fix one meaning of "remainder" for negative numbers now, because the whole solution will lean on it. In maths, the remainder of `x` by `k` is the number `m` with `0 ≤ m ≤ k - 1` such that `x - m` is a multiple of `k`. So the remainder of 7 by 3 is 1 (`7 = 3 · 2 + 1`), the remainder of -7 by 3 is 2 (`-7 = 3 · (-3) + 2`), and the remainder of -6 by 3 is 0. A total is truck-exact exactly when its remainder is 0. Think of it as bags left on the platform after loading or unloading whole trucks: never a negative number of bags.

How many stretches are there at all? A stretch is fixed by its pair `(l, r)` with `l ≤ r`. There are `n` choices with `l = r`, `n - 1` with `r = l + 1`, and so on, so **`n(n + 1) / 2` stretches**. For `n = 2 · 10^5` that is about **2 · 10^10**. The answer can be that big, for example when every value is 0. That is far above 2^31 - 1, about 2.1 · 10^9.

The shape of the solution, before we know it:

```
read n, k, a -> for every stretch (l, r): is total(l..r) a multiple of k? -> count the yes answers -> print the count
```

> **Note:** Whenever the output is "how many stretches", compute the largest possible count first: `n(n + 1) / 2`. If it can pass 2^31 - 1, the counter must be 64-bit, even if every single total is small.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is one change? **From -10^9 to 10^9.** Negative, zero and positive.
- How big is `k`? **From 1 to 10^9.** Never 0, so `% k` is always safe. But `k` is too big to make an array of size `k`.
- How big can a prefix total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size,** positive or negative. It needs 64 bits.

### Questions about the output

- Is there always an answer? **Yes,** a count. It can be 0.
- How big can it be? **Up to `n(n + 1) / 2`, about 2 · 10^10.** 64-bit again.
- Is the count unique? **Yes.**

Short questions, but they already decide three things in the code: a 64-bit prefix, a 64-bit counter, and a map instead of an array of size `k`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6, k = 3`, changes `-2 5 -4 3 1 -6` → `7`.

**Why this example?** It mixes positive and negative values, and the running total crosses 0 several times. It has stretches with total 3, 0, -3 and -6, so every kind of multiple shows up.

**Example 2:** `n = 4, k = 1`, changes `7 -3 0 2` → `10`.

**Why this example?** Every whole number is a multiple of 1, so the answer is the number of all stretches, `4 · 5 / 2 = 10`. It is the largest possible answer for its size, and a good check that we really count every stretch once.

**Example 3:** `n = 4, k = 10`, changes `0 5 -5 7` → `3`.

**Why this example?** `k` is larger than every single value, so a stretch counts only when its total is 0. It shows that 0 is a multiple: day 1 alone, days 2 to 3, and days 1 to 3.

Let's start from index 0 on Example 3 and list every stretch, grouped by its start:

- `l = 1`: totals `0`, `0 + 5 = 5`, `5 - 5 = 0`, `0 + 7 = 7`. Multiples of 10: 0 and 0. **2 so far.**
- `l = 2`: totals `5`, `5 - 5 = 0`, `0 + 7 = 7`. One more 0. **3 so far.**
- `l = 3`: totals `-5`, `-5 + 7 = 2`. None.
- `l = 4`: total `7`. None.

The count is 3. Note how we did it: for each start we kept a running total as the end moved right. That is already the brute force.

Observations:

- **We cannot skip stretches by size.** With negative values, a long stretch can have a smaller total than a short one. There is no "too big, stop" rule, so a sliding window does not apply.
- **A stretch total is a difference of prefixes.** With `pre[0] = 0` and `pre[i] = a[1] + ... + a[i]`, the total of `l..r` is `pre[r] - pre[l - 1]`.
- **"Divisible" only cares about remainders.** Adding or removing whole trucks does not change whether something is left over.
- **The answer is a count of pairs,** so it can be about `n^2 / 2`. We need a way to count pairs without listing them.

### Brute force

Try every start, extend the end with a running total, and test the remainder.

```
ans = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + a[r]
        if total % k == 0: ans = ans + 1
print ans
```

It is correct: every stretch `(l, r)` is visited exactly once, and `total % k == 0` is true exactly for multiples of `k`, also for negative totals, because `-6 % 3` is 0 in every language.

How slow is it? It visits all `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is about **2 · 10^10** additions and remainders. A remainder is one of the slower operations a CPU does, and 2 · 10^10 of anything takes tens of seconds. The limit is 1 second. On small tests it is our checker, `brute.py`.

Would a prefix array help the brute force? It turns each stretch total into one subtraction, `pre[r] - pre[l - 1]`, instead of a running sum. But the brute force already pays only O(1) per stretch with its running total. The cost is not in computing a total, it is in the **number of stretches**, about 2 · 10^10. Any method that looks at stretches one by one is stuck at that number. To go faster we must count many stretches with a single operation. That is the real goal of the next step: find a way to say "these 5 stretches all work" without visiting them.

It also helps to see which pairs we are counting. Every stretch is a pair of prefix positions `(l - 1, r)` with `l - 1 < r`, chosen from the `n + 1` positions `0..n`. So the brute force is really "check all pairs of prefix positions". Pair counting has a standard speed-up: if the condition on a pair can be written as "key of the first = key of the second", then we can group by key and count each group at once.

### Optimal

The waste is that we test every pair `(l, r)` one by one, when the answer only needs to know how many pairs work. Let's turn the condition into something about single prefixes.

The total of `l..r` is `pre[r] - pre[l - 1]`. When is a difference a multiple of `k`?

Write each prefix as "full trucks plus a remainder": `pre[i] = k · q_i + m_i`, where `m_i` is between 0 and `k - 1`. Then

```
pre[r] - pre[l - 1] = k · (q_r - q_(l-1)) + (m_r - m_(l-1))
```

The first part is always a multiple of `k`. The second part, `m_r - m_(l-1)`, lies strictly between `-k` and `k`. The only multiple of `k` in that range is 0. So:

**`pre[r] - pre[l - 1]` is a multiple of `k` exactly when `pre[r]` and `pre[l - 1]` have the same remainder.**

That is the whole trick. The question "how many stretches are truck-exact?" becomes "how many pairs of prefixes `pre[d]`, `pre[r]` with `d < r` share a remainder?" Here `d = l - 1` runs over `0..n - 1`, so `pre[0] = 0` takes part like any other prefix.

Counting equal pairs is a classic map job. Walk `r` from 1 to `n`. Keep a map `cnt` from remainder to **how many earlier prefixes** (`pre[0..r - 1]`) have it. When we reach `r` with remainder `m`, every earlier prefix with remainder `m` makes one truck-exact stretch ending at `r`. So we add `cnt[m]` to the answer, and then do `cnt[m] = cnt[m] + 1` so that `pre[r]` is counted for the days after it.

The map starts as **`{0: 1}`**: before any day, the prefix `pre[0] = 0` exists, with remainder 0. It stands for stretches that start on day 1.

Let's walk Example 1 with `k = 3`. The map starts as `{0: 1}` and `ans = 0`.

- Day 1: `pre = -2`, remainder 1. `cnt[1] = 0`, `ans = 0`. Now `cnt[1] = 1`.
- Day 2: `pre = 3`, remainder 0. `cnt[0] = 1` (the starting prefix), `ans = 1`: days 1 to 2. Now `cnt[0] = 2`.
- Day 3: `pre = -1`, remainder 2. `cnt[2] = 0`, `ans = 1`. Now `cnt[2] = 1`.
- Day 4: `pre = 2`, remainder 2. `cnt[2] = 1`, `ans = 2`: day 4 alone, from `pre[3] = -1` to `pre[4] = 2`. Now `cnt[2] = 2`.
- Day 5: `pre = 3`, remainder 0. `cnt[0] = 2`, `ans = 4`: days 1 to 5 and days 3 to 5. Now `cnt[0] = 3`.
- Day 6: `pre = -3`, remainder 0. `cnt[0] = 3`, `ans = 7`: days 1 to 6, days 3 to 6 and day 6 alone. Now `cnt[0] = 4`.

The answer is 7, the same 7 stretches as in the list at the top. Each stretch was counted exactly once, at its last day.

Let's also run Example 3 the same way, with `k = 10`. The prefixes are `0, 5, 0, 7` after the starting 0, and their remainders are the same numbers, because every prefix is between 0 and 9.

- Day 1: remainder 0, `cnt[0] = 1`, `ans = 1` (day 1 alone). Now `cnt[0] = 2`.
- Day 2: remainder 5, `cnt[5] = 0`, `ans = 1`. Now `cnt[5] = 1`.
- Day 3: remainder 0, `cnt[0] = 2`, `ans = 3` (days 1 to 3 and days 2 to 3). Now `cnt[0] = 3`.
- Day 4: remainder 7, `cnt[7] = 0`, `ans = 3`.

The answer is 3, as by hand. And Example 2, with `k = 1`, is the extreme case: every remainder is 0, so the days add `1, 2, 3, 4` and the answer is `10 = 4 · 5 / 2`. In general, if all `n + 1` prefixes share one remainder, the loop adds `1 + 2 + ... + n`, which is exactly the number of all stretches. That is a nice check that the loop counts every stretch once and only once.

A second check works on any input: after day `r`, the values in `cnt` add up to `r + 1`, because every prefix `pre[0..r]` sits in exactly one box. If your map's values do not add up like that, a prefix was dropped or counted twice.

Look at days 3 and 4. The prefixes are -1 and 2. Their difference is 3, a full truck, and indeed day 4 alone has total 3. They share the remainder 2 only if we compute the remainder of -1 correctly: `-1 = 3 · (-1) + 2`, so the remainder is 2.

**This is the trap of this problem.** In C++, Java, C and JavaScript, `-1 % 3` is **-1**, not 2. These languages round the quotient toward 0, so the remainder takes the sign of the left number. Python rounds toward minus infinity, so `-1 % 3` is 2 there. If we use the raw `pre % k` as the key in C++, then -1 lands in box -1 and 2 lands in box 2. Two prefixes that differ by exactly one truck are in different boxes, and the stretch between them is never counted. On Example 1 the raw remainders are `0, -2, 0, -1, 2, 0, 0`, which gives 6 instead of 7. **This gives the wrong answer!** And it is a silent bug: it passes every test where all prefixes have the same sign. We chose Example 1 on purpose with prefixes on both sides of 0; a sample with only positive values would have hidden the bug.

The fix is to shift the remainder into `0..k - 1`:

```
rem = ((pre % k) + k) % k
```

`pre % k` is between `-(k - 1)` and `k - 1`. Adding `k` makes it between 1 and `2k - 1`, never negative. The last `% k` brings it back into `0..k - 1`. In Java, `Math.floorMod(pre, k)` does the same in one call.

> **Note:** In C++, Java, C and JavaScript the sign of `a % k` follows `a`. Any time the left side can be negative and you use the remainder as a key, an index or a comparison, write `((a % k) + k) % k` or `Math.floorMod`. Python's `%` is already non-negative for `k > 0`.

Now the other wrong turns.

The second wrong turn is to forget the starting entry and begin with an empty map. Then `pre[0] = 0` is never counted, and every stretch that starts on day 1 is lost. On Example 1 that removes days 1 to 2, 1 to 5 and 1 to 6, and the program prints 4. The lesson: `pre[0]` is a real prefix. Every "count stretches with a prefix map" loop starts with `{0: 1}`.

The third wrong turn is an `int` counter. Example 2 is tiny, but the same idea with `n = 2 · 10^5` and `k = 1` counts all 20,000,100,000 stretches. An `int` wraps around after 2,147,483,647 and prints garbage, often a negative number. The prefix in our map can be kept small as a remainder, but the answer cannot.

A fourth idea is tempting because `k` looks like an array size: "make `cnt` an array of length `k`". With `k` up to 10^9, that array would need 4 GB or more. The map holds only the remainders that really occur, at most `n + 1` of them.

**Why is it correct?** When we reach day `r`, `cnt[m]` is the number of `d` in `0..r - 1` with `pre[d] ≡ m (mod k)`. By the remainder argument, those are exactly the starts `l = d + 1` for which `l..r` is truck-exact. So adding `cnt[m]` counts exactly the truck-exact stretches that end on day `r`. Every stretch has exactly one last day, so summing over `r = 1..n` counts each stretch exactly once.

**C++: 64-bit prefix and count, a shifted remainder as the key.**

```cpp
unordered_map<long long, long long> cnt;
cnt[0] = 1;
long long pre = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long long rem = ((pre % k) + k) % k;
    long long c = cnt[rem];
    ans += c;
    cnt[rem] = c + 1;
}
cout << ans << "\n";
```

`cnt[rem]` with a missing key inserts 0 and returns it, which is exactly the count we want for a new remainder. `pre` itself stays below 2 · 10^14 in size, so we can keep the real prefix and take its remainder each day.

**Java: `HashMap<Long, Integer>` and `Math.floorMod`.**

```java
HashMap<Long, Integer> cnt = new HashMap<>();
cnt.put(0L, 1);
long pre = 0, ans = 0;
for (int i = 1; i <= n; i++) {
    pre += a[i];
    long rem = Math.floorMod(pre, k);
    int c = cnt.getOrDefault(rem, 0);
    ans += c;
    cnt.put(rem, c + 1);
}
System.out.println(ans);
```

The map's value can stay an `Integer`, because one remainder is seen at most `n + 1` times. Only `ans` must be `long`. The key is a `Long`, so the start entry is `0L`.

There is also a way without any map: compute all `n + 1` remainders, **sort** them, and every group of `c` equal remainders gives `c(c - 1) / 2` pairs. That is O(n log n), fast enough here, and it is what our C solution does, because C has no built-in hash map. The map version is O(n) and counts the stretches as it goes, which is what we need when the question changes slightly, for example "count only stretches of at least 2 days".

## Writing The Solution

If the remainder argument is clear, this part is short. Sanity checks first:

- Is the prefix 64-bit?
- Is the remainder shifted into `0..k - 1` in C++, Java, C and JavaScript?
- Does the map start with `{0: 1}`?
- Is the count of the current remainder added before it is increased?
- Is the answer 64-bit?
- Is there no array of size `k`?

[[code-tabs]]

The Python, C++, Java and JavaScript programs walk the days once with a map from remainder to count. JavaScript numbers are exact up to 2^53, about 9 · 10^15, and both the prefix (2 · 10^14) and the answer (about 2 · 10^10) are well below that. The C program sorts the `n + 1` remainders and counts equal groups. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the counts grow.

[[visual:truck-dry-run]]

The remainders of the prefixes are 1, 0, 2, 2, 0, 0, after the starting 0. Each day adds the number of earlier prefixes in the same box: 0, 1, 0, 1, 2 and 3. The total is 7.

**Time complexity:** O(n) on average. Each day does one addition, one remainder, one map lookup and one map update. For `n = 2 · 10^5` that is about 10^6 simple steps, against 2 · 10^10 for the brute force. The sorting version is O(n log n), about 4 · 10^6 steps.

**Space complexity:** O(n) for the map, which holds at most `n + 1` different remainders, whatever `k` is.

Interesting observations:

- **Divisibility of a difference is equality of remainders.** `x - y` is a multiple of `k` exactly when `x mod k = y mod k`. That turns a pair condition into a key.
- **Counting stretches becomes counting equal pairs,** and a running map counts equal pairs in one pass: add the count, then increase it.
- **The sign of `%` is a language rule, not math.** Python and math agree on a non-negative remainder; C++, Java, C and JavaScript do not.
- **A map beats an array when the key range is huge but few keys appear.** `k` can be 10^9, the map holds at most `n + 1` keys.
- **`{0: 1}` is the empty prefix,** the same starting entry as in every other counting problem of this chapter.

How we tested it:

- The brute force, testing every stretch, checked every small test.
- Tests with prefixes on both sides of 0 catch a raw negative remainder. The sample does it too.
- Tests where a whole prefix is a multiple of `k` catch an empty starting map.
- All-zero tests and tests where every value is a multiple of `k` push the answer to about 2 · 10^10 and catch an `int` counter.
- `k = 10^9` with values near 10^9 checks the limits, and `k = 1` checks that every stretch counts.
- Tests with `n = 2 · 10^5` make the brute force take more than 20 seconds.

One hidden edge test is worth walking by hand, because it was built for the remainder trap: `k = 4` and the changes `-1 -1 -1 5 1`. The prefixes are `0, -1, -2, -3, 2, 3`. The true remainders are `0, 3, 2, 1, 2, 3`: the boxes 3 and 2 each hold two prefixes, so the answer is 2 (days 2 to 5 with total 4, and days 3 to 4 with total 4). The raw C++ remainders are `0, -1, -2, -3, 2, 3`, all different, so the buggy program prints 0. Both stretches cross from a negative prefix to a positive one, which is exactly where the raw `%` splits a box in two.

Common mistakes:

- Using `pre % k` as the key without making it non-negative.
- Starting with an empty map.
- Counting the answer in an `int`.
- Increasing `cnt[m]` before adding it, which counts the empty stretch `r + 1..r` every day.
- Trying to allocate an array of size `k`.
- Keeping the prefix in an `int`, so that its remainder is computed from a wrapped value.

Related problems in this chapter: `longest-divisible-stretch` (the same remainders, but the longest stretch instead of the count), `equal-odd-even-stretches` (count pairs of equal prefixes after a +1/-1 transform), and `xor-target-stretches` (the same counting loop with XOR instead of sums).

Interview follow-ups:

- **What if `k` is small, say at most 10^5?** Then an array of size `k` works instead of the map, and it is faster.
- **What if you need stretches whose total leaves remainder `t`, not 0?** Look up the remainder `(m - t) mod k` instead of `m`: `pre[r] - pre[l - 1] ≡ t` means `pre[l - 1] ≡ pre[r] - t`.
- **What if the stretch must be at least 2 days long?** Add `pre[r - 2]`'s remainder to the map only when you reach day `r`, so the map holds `pre[0..r - 2]`.
- **What if values are huge, so the prefix itself overflows 64 bits?** Keep only the remainder: `rem = (rem + a[i] mod k) mod k`, which never grows beyond `2k`.
- **What if there are many questions, each with a different `k`?** Each question needs its own pass, because the remainders depend on `k`.

**Revision card:** `cnt = {0: 1}`; each day `pre += a[i]`, `m = ((pre % k) + k) % k`, `ans += cnt[m]`, `cnt[m]++`. O(n), 64-bit prefix and answer. Same remainder ⇔ difference divisible by `k`.

**A difference is divisible by `k` exactly when the two numbers share a remainder: so counting divisible stretches is counting equal remainders of prefixes, as long as every remainder is made non-negative first.**
