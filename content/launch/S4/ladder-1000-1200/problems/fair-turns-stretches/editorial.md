## Problem

**Sacks `w[1..n]` are loaded in turns: Ramu takes the odd places 1, 3, 5, ..., Shamu the even places 2, 4, 6, .... Count the stretches of consecutive sacks `l..r` in which Ramu's sacks and Shamu's sacks weigh the same in total.**

```
Input:
6
2 3 1 4 6 2

Output:
4
```

The fair stretches are:

- sacks 1 to 3: Ramu has sacks 1 and 3, `2 + 1 = 3`; Shamu has sack 2, `3`.
- sacks 4 to 6: Ramu has sack 5, `6`; Shamu has sacks 4 and 6, `4 + 2 = 6`.
- sacks 1 to 6: Ramu `2 + 1 + 6 = 9`, Shamu `3 + 4 + 2 = 9`.
- sacks 2 to 5: Ramu has sacks 3 and 5, `1 + 6 = 7`; Shamu has sacks 2 and 4, `3 + 4 = 7`.

That is 4.

## Understand The Problem

Let's not jump to code. Let's first pin down who owns which sack inside a stretch, because that is where the problem hides its trick.

Ownership depends on the **place in the whole line**, not on the place inside the stretch. Sack 3 is Ramu's whether the stretch starts at sack 1 or at sack 3 or at sack 2. So in the stretch `2..5` the first sack, sack 2, is Shamu's, and in the stretch `3..5` the first sack, sack 3, is Ramu's. A stretch does not "restart" the turns.

A stretch is **any** `l ≤ r`. With `n` sacks there are `n · (n + 1) / 2` stretches. For `n = 2 · 10^5` that is about **2 · 10^10**.

A stretch is fair when Ramu's total in `l..r` equals Shamu's total in `l..r`. A few things follow:

- **A single sack is never fair.** It belongs to 1 brother, and its weight is at least 1, so the other brother has 0.
- **A fair stretch can have an odd length.** Sacks 1 to 3 in the example: Ramu has 2 sacks and Shamu 1, and they still balance, `2 + 1 = 3`. Fair is about kilos, not about the number of sacks.
- **The weights are positive,** but that does not make the problem monotone: making a stretch longer can make it fair, unfair, and fair again.

The shape of the solution, before we know it:

```
read w -> for every stretch l..r: Ramu's kilos == Shamu's kilos ? -> count -> print
```

### Questions about the input

- How many sacks? **From 1 to 2 · 10^5.**
- How heavy? **From 1 to 10^9 kg each.** No zero weights, no negative weights.
- How big can a total get? **Up to about `10^5 · 10^9 = 10^14`** for one brother. Even the difference, Ramu minus Shamu, can be that large. This needs a 64-bit type.

### Questions about the output

- How big can the answer be? When all sacks weigh the same, every even-length stretch is fair. That is about `n^2 / 4` stretches: for `n = 2 · 10^5`, about **10^10**. This also needs 64 bits.
- Can it be 0? **Yes,** for example when Shamu's sacks are always heavier than the Ramu sack before them.
- Do 2 stretches with the same weights count twice? **Yes.** A stretch is a pair `(l, r)`; different pairs are different stretches.

> **Note:** 2 numbers in this problem pass `2^31 - 1`: the running totals and the answer. Write both down before coding. The inputs fit in an `int`, which is exactly what makes the overflow easy to miss. This is the first of the 10 common mistakes of S4.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `2 3 1 4 6 2` → 4.

**Why this example?** It has a fair stretch of odd length (sacks 1 to 3), fair stretches that start at sack 1 and some that do not, and fair stretches that overlap. It is the main example of this editorial.

**Example 2:** `5 5 5 5` → 4.

**Why this example?** With equal weights, fair means "as many Ramu sacks as Shamu sacks", that is, even length. The 4 even-length stretches are 1 to 2, 2 to 3, 3 to 4 and 1 to 4. It also shows that a fair stretch can be made of 2 fair stretches side by side: 1 to 4 is 1 to 2 plus 3 to 4.

**Example 3:** `4 9 5 2 2` → 3.

**Why this example?** Sacks 1 to 3 are fair (`4 + 5 = 9`), sacks 4 to 5 are fair (`2 = 2`), and their union, 1 to 5, is fair too. 2 of the 3 fair stretches start at sack 1, which matters for a trap we will meet.

Let's start from index 0 on Example 1 and do it the plain way. For every first sack `l`, walk `r` to the right and keep 2 totals.

- `l = 1`: `r = 1`: R 2, S 0. `r = 2`: R 2, S 3. `r = 3`: R 3, S 3, **fair**. `r = 4`: R 3, S 7. `r = 5`: R 9, S 7. `r = 6`: R 9, S 9, **fair**.
- `l = 2`: `r = 2`: R 0, S 3. `r = 3`: R 1, S 3. `r = 4`: R 1, S 7. `r = 5`: R 7, S 7, **fair**. `r = 6`: R 7, S 9.
- `l = 3`: `r = 3`: R 1, S 0. `r = 4`: R 1, S 4. `r = 5`: R 7, S 4. `r = 6`: R 7, S 6.
- `l = 4`: `r = 4`: R 0, S 4. `r = 5`: R 6, S 4. `r = 6`: R 6, S 6, **fair**.
- `l = 5`: R 6, then R 6 S 2. `l = 6`: S 2.

4 fair stretches, as expected.

Observations:

- **2 totals can be 1 number.** We only ever ask "is R equal to S?", which is "is `R - S` equal to 0?". Let's track `d = R - S`: plus the weight on Ramu's sacks, minus the weight on Shamu's.
- **With signs, a fair stretch is a stretch whose signed total is 0.** In Example 1 the signed weights are `+2 -3 +1 -4 +6 -2`, and the 4 fair stretches are exactly the stretches that add up to 0: `+2 -3 +1`, `-4 +6 -2`, the whole line, and `-3 +1 -4 +6`.
- **"A stretch adds up to 0" is a range sum question.** And range sums are differences of prefix sums.

### Brute force

The hand run above, as code:

```
ans = 0
for l = 1 to n:
    d = 0
    for r = l to n:
        d = d + (w[r] if r is odd else -w[r])
        if d == 0: ans = ans + 1
print ans
```

This is clearly correct: it visits every stretch once, and `d` is exactly Ramu's total minus Shamu's total for that stretch.

How slow is it? The inner loop runs `n - l + 1` times, so in all `n · (n + 1) / 2` times. For `n = 2 · 10^5` that is about **2 · 10^10** steps. A fast C++ loop does around 10^9 simple steps per second, so this takes 10 to 20 seconds against a limit of 1 second. Our tests measure it: on the biggest tests the C++ version of this loop runs more than 10 seconds. On small tests it is the checker, our `brute.py`.

> **Note:** When a brute force checks every stretch and the check is "some total equals 0" (or "equals k"), the next question is always: can a prefix sum turn each stretch into a difference of 2 numbers? If yes, "equals" becomes "2 prefix values are equal", and that is a counting job for a map.

### Optimal

Let's give every sack a sign. Ramu's sacks count plus, Shamu's minus:

```
s[i] = +w[i]  if i is odd   (Ramu's sack)
s[i] = -w[i]  if i is even  (Shamu's sack)
```

Now define the **balance** after `i` sacks, the prefix sum of the signed weights:

```
bal[0] = 0
bal[i] = bal[i - 1] + s[i]
```

`bal[i]` is "Ramu's kilos minus Shamu's kilos, over sacks 1 to `i`". The signed total of a stretch `l..r` is a range sum, so it is a difference of 2 prefix sums:

```
s[l] + s[l + 1] + ... + s[r] = bal[r] - bal[l - 1]
```

The stretch is fair when this is 0. So:

**The stretch `l..r` is fair exactly when `bal[r] = bal[l - 1]`.**

That is the whole trick. Counting fair stretches is the same as counting pairs of positions `p < q` in `0..n` with `bal[p] = bal[q]` (take `p = l - 1` and `q = r`). Each such pair is 1 fair stretch, and each fair stretch is 1 such pair.

Notice what happened to the ownership rule. Inside a stretch, sacks still belong to the brother of their place in the whole line, and the signs `s[i]` already carry that. Nothing restarts. That is why the prefix sums of the **whole line** work for every stretch.

Let's compute the balances for Example 1. Signed weights `+2 -3 +1 -4 +6 -2`:

```
i:       0   1   2   3   4   5   6
bal[i]:  0   2  -1   0  -4   2   0
```

Now find equal values. The value 0 is at positions 0, 3 and 6. The value 2 is at positions 1 and 5. Every other value appears once.

- 0 at positions 0 and 3: stretch 1 to 3.
- 0 at positions 0 and 6: stretch 1 to 6.
- 0 at positions 3 and 6: stretch 4 to 6.
- 2 at positions 1 and 5: stretch 2 to 5.

4 pairs, the same 4 fair stretches we found by hand. A value seen `g` times gives `g · (g - 1) / 2` pairs: 0 gives 3, 2 gives 1.

How do we count equal pairs in 1 pass? Walk `i = 1, 2, ..., n`. When we compute `bal[i]`, every earlier position with the same balance makes a fair stretch ending at sack `i`. So we add how many times this balance was seen before, then record it once more:

```
seen = map with {0: 1}          (bal[0] = 0, seen once)
bal = 0; ans = 0
for i = 1 to n:
    bal = bal + (w[i] if i is odd else -w[i])
    ans = ans + seen[bal]       (0 if never seen)
    seen[bal] = seen[bal] + 1
print ans
```

Let's walk Example 1 with the map:

- start: `seen = {0: 1}`, ans 0.
- `i = 1`, `+2`: bal 2. Seen 0 times. ans 0. `seen = {0: 1, 2: 1}`.
- `i = 2`, `-3`: bal -1. Seen 0 times. ans 0. `seen[-1] = 1`.
- `i = 3`, `+1`: bal 0. Seen **1** time (position 0). ans 1. `seen[0] = 2`.
- `i = 4`, `-4`: bal -4. Seen 0 times. ans 1.
- `i = 5`, `+6`: bal 2. Seen **1** time (position 1). ans 2. `seen[2] = 2`.
- `i = 6`, `-2`: bal 0. Seen **2** times (positions 0 and 3). ans 4. `seen[0] = 3`.

We print 4.

**Why does the map start with `{0: 1}`?** Because `bal[0] = 0` is a real position: it stands for "before sack 1". A fair stretch that starts at sack 1 is the pair `(0, r)`. In Example 1, 2 of the 4 fair stretches start at sack 1. In Example 3 it is 2 of 3. Without the starting entry, every one of them is lost.

Let's also check Example 3, `4 9 5 2 2`, signed `+4 -9 +5 -2 +2`: balances `0 4 -5 0 -2 0`. The value 0 is at positions 0, 3 and 5: 3 pairs, stretches 1 to 3, 1 to 5 and 4 to 5. Everything else appears once. The answer 3 matches.

**Why is it correct?** Every fair stretch `l..r` gives the pair `(l - 1, r)` with equal balances, and every pair `p < q` with equal balances gives the fair stretch `p + 1..q`. The walk counts each pair exactly once: when it reaches `q`, the map holds how many `p < q` have the same balance, including `p = 0` through the starting entry. So `ans` is the number of fair stretches.

Now the tempting wrong turns.

The first is to forget `seen[0] = 1`. The map then starts empty, and the code looks just as tidy. On Example 1 it finds only the pair of 2s and the pair of positions 3 and 6, and prints 2. **But this gives the wrong answer!** The pairs with position 0, the stretches from sack 1, are gone. The lesson, the same as in every "prefix sum + map" count: the empty prefix is a prefix. Put `bal[0]` into the map before the loop.

The second wrong turn comes from Example 2. With equal weights, fair means even length, and someone generalises: "a fair stretch must give both brothers the same number of sacks". So they only pair positions of the same parity (both even or both odd), which means even-length stretches. On `1 2 1` it misses the whole stretch: Ramu has 2 sacks, Shamu 1, and `1 + 1 = 2`. The statement even says it plainly: a stretch can have an odd number of sacks. The lesson: do not let 1 friendly example decide a rule; test the rule on a case where the weights differ.

The third wrong turn is the type of `bal`. Each weight fits in an `int`, so `int bal` looks fine. But Ramu's sacks can all be near 10^9 and Shamu's near 1. Then `bal` grows by about 10^9 every 2 sacks and passes `2^31 - 1` after 5 sacks. In Java and in practice in C++, it wraps around. Wrapping is not just "a wrong number": 2 different balances that differ by exactly `2^32` become **equal** after wrapping, and the map then counts a fair stretch that is not fair at all. Our edge test is built for that: its balances are 0 and then, after 9 sacks, exactly `4294967296 = 2^32`. The right answer is 0; a 32-bit balance says 1.

The fourth wrong turn is the slow one: the brute force with a running balance, `O(n^2)`. It is correct and pleasant to write, and on `n = 2 · 10^5` it needs about 2 · 10^10 steps.

A fifth idea people try is a moving window with 2 pointers: grow the stretch to the right while Ramu is ahead, shrink it from the left while Shamu is ahead. That works for "a stretch of positive numbers with total exactly `k`", because there adding a sack always makes the total bigger. Here it fails. The signed weights are positive on odd places and negative on even places, so adding a sack can push the balance either way, and removing one can too. In Example 1 the stretch 2 to 5 is fair, but on the way from sack 2 the balance goes -3, -2, -6, 0: a window that shrinks whenever it is "behind" would have given up at -3. The lesson: windows need a total that only moves one way as the window grows. Once signs mix, use prefix sums and a map.

There is also a way without a hash map: compute all `n + 1` balances, **sort** them, and count each run of `g` equal values as `g · (g - 1) / 2`. That is `O(n log n)` and uses no hashing, so no hash can be attacked. Our C program does this.

**C++: the balance in `long long` and a `map`.**

```cpp
map<long long, long long> seen;
seen[0] = 1;
long long bal = 0;
long long ans = 0;
for (int i = 1; i <= n; i++) {
    long long x;
    cin >> x;
    bal += (i % 2 == 1) ? x : -x;
    auto it = seen.find(bal);
    long long before = (it == seen.end()) ? 0 : it->second;
    ans += before;
    seen[bal] = before + 1;
}
cout << ans << "\n";
```

We use `map`, a balanced tree, on purpose. The weights are given by the test, so the balances are chosen by the test too. With `unordered_map` and its default hash, a test can be built so that all balances fall into a few buckets, and every lookup becomes slow. That is the "unordered_map anti-hash" trap from the hashing pitfalls chapter. `map` is `O(log n)` per step whatever the values are. If you want `unordered_map`, give it a random custom hash.

We read with `find` and write once. `seen[bal]` on a missing key would also return 0 (and insert it), which is harmless here because we insert it right after anyway; the `map[key]` side effect only hurts when you read keys you never meant to store.

**Java: the same with `long` and a `HashMap<Long, Integer>`.**

```java
HashMap<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1);
long bal = 0;
long ans = 0;
for (int i = 1; i <= n; i++) {
    long x = in.nextLong();
    bal += (i % 2 == 1) ? x : -x;
    int before = seen.getOrDefault(bal, 0);
    ans += before;
    seen.put(bal, before + 1);
}
System.out.println(ans);
```

Note `seen.put(0L, 1)` with an `L`: `put(0, 1)` would box an `Integer` 0 as the key, and an `Integer` key never equals a `Long` key, so the lookup `getOrDefault(bal, 0)` with `bal` a `long` would never find it. Java's `HashMap` turns long collision chains into trees, so it stays `O(log n)` per step even on bad keys. The count of one balance fits in an `int` (at most `n + 1`), but `ans` must be a `long`.

## Writing The Solution

If the balance idea is clear, the code is a short loop. Sanity checks first:

- Do odd places add and even places subtract, using the place in the whole line?
- Is `bal[0] = 0` in the map with count 1 before the loop?
- Is the count read **before** the current balance is recorded?
- Are `bal` and `ans` 64-bit?
- In Java, is the starting key `0L`, a `Long`?
- Is the map safe against chosen values (a tree map, sorting, or a randomised hash)?

[[code-tabs]]

The Python, C++, Java and JavaScript programs walk once with a map from balance to count. The C program sorts the `n + 1` balances and counts runs. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so balances up to 10^14 and an answer of about 10^10 are safe. Python integers never overflow.

## Testing / Reflection

Let's run the code on Example 1 and watch the balance go up and down.

[[visual:balance-dry-run]]

The balance goes 0, 2, -1, 0, -4, 2, 0. Each time it lands on a value it has had before, the earlier visits each close a fair stretch: 1 at sack 3, 1 at sack 5, 2 at sack 6.

**Time complexity:** `O(n log n)` with a tree map or sorting, `O(n)` expected with a hash map. For `n = 2 · 10^5` that is about 2 · 10^5 map steps, a few million basic operations, against 2 · 10^10 for the brute force.

**Space complexity:** `O(n)` for the map or the sorted array.

Interesting observations:

- **2 totals compared for equality become 1 signed total compared with 0.** Give one side `+` and the other `-`.
- **"A stretch adds up to 0" is "2 prefix sums are equal".** `bal[r] - bal[l - 1] = 0`.
- **Counting equal pairs is 1 pass with a map:** read the count, add it, then record.
- **The empty prefix is a real position.** `seen[0] = 1` counts the stretches from the first sack.
- **Wrap-around can make different values equal.** An overflow in a key does not just give a wrong number; it creates false matches.
- **Fair is about kilos, not about sack counts,** so odd lengths are possible.

A quick sanity check on the largest answers: with `n` equal weights, the fair stretches are exactly the even-length ones. The balances alternate `0, w, 0, w, ...`, so the value 0 appears at the `n / 2 + 1` even positions and `w` at the `n / 2` odd positions (for even `n`). For `n = 10` that is 6 zeros and 5 copies of `w`: `6 · 5 / 2 + 5 · 4 / 2 = 15 + 10 = 25`, the expected output of our output_edge test. For `n = 2 · 10^5` the same formula gives `100001 · 100000 / 2 + 100000 · 99999 / 2 = 5000050000 + 4999950000 = 10000000000`, exactly 10^10, which is why the answer needs 64 bits. Our boundary test with 2 · 10^5 equal sacks checks this number.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- Samples and edge tests where fair stretches start at sack 1 catch a map without `seen[0] = 1`.
- Odd-length fair stretches, like `1 2 1` and the "odd" generator mode, catch the "even length only" idea.
- A test whose balance reaches exactly `2^32` catches a 32-bit balance in Java.
- Tests with all weights equal give about `n^2 / 4` fair stretches, more than 10^9, and catch a 32-bit answer.
- Tests with `n = 2 · 10^5` make the `O(n^2)` loop run more than 10 seconds, over 10 times its limit.

Common mistakes:

- Forgetting the starting entry `seen[0] = 1`, the classic slip of the S4 chapter on prefix sums with a hash map.
- Counting only even-length stretches.
- An `int` balance or an `int` answer: the overflow item of the 10 common mistakes of S4.
- Restarting the turns inside each stretch, as if the first sack of every stretch were Ramu's.
- `unordered_map` with the default hash on values the test can choose: the anti-hash item, from the hashing pitfalls chapter.
- In Java, `seen.put(0, 1)` with an `Integer` key next to `Long` lookups.

Related problems in this ladder: `same-slope-saplings` (count pairs of equal keys, where the key is built from 1 element), `one-off-plate-codes` (count pairs through keys built from strings), and `distinct-kite-counts` (another count-first problem with a twist on what may repeat).

Interview follow-ups:

- **What if the father wants the longest fair stretch instead of the count?** Store the **first** position of each balance; at position `r`, a balance first seen at `p` gives the length `r - p`. Keep the largest.
- **What if a stretch is fair when Ramu carries exactly `k` kg more than Shamu?** Then `bal[r] - bal[l - 1] = k`, so at `r` you look up `bal[r] - k` instead of `bal[r]`. That is the complement form of the same map.
- **What if there are 3 people in turns, and all 3 must carry the same total?** Use 2 balances, (person 1 minus person 2, person 2 minus person 3), and count equal pairs of the pair as a key, for example a `pair<long long, long long>` in a `map`.
- **What if the weights change between questions?** Then each question needs the balances again; with updates, a Fenwick tree keeps prefix sums, but counting equal prefix values under updates is much harder and needs offline tricks.
- **What if only the existence of a fair stretch matters?** Stop at the first balance that is already in a set, which is the same walk with a set instead of a map.

**Revision card:** odd places `+`, even places `-`; `bal[0] = 0`; stretch `l..r` fair ⇔ `bal[r] = bal[l - 1]`; walk with `seen = {0: 1}`, `ans += seen[bal]`, then `seen[bal]++`; 64-bit `bal` and `ans`; a tree map, sorting, or a random hash.

**When 2 sides of a stretch must balance, give them opposite signs: "equal totals" becomes "2 equal prefix sums", and counting those is one pass with a map that starts by remembering the empty prefix.**
