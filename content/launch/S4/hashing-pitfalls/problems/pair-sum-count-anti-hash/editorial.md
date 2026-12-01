## Problem

**Given `n` card codes `a[1..n]` (each from 0 to `10^12`) and a lucky number `k`, count the pairs `i < j` with `a[i] + a[j] = k`. Some hidden tests are built so that a plain C++ hash map becomes very slow.**

```
Input:
6 10
3 7 5 5 7 2

Output:
3
```

The card with 3 pairs with both cards with 7, the 2 cards with 5 pair with each other, and the card with 2 has no partner 8. That is `2 + 1 = 3` pairs.

## Understand The Problem

**This is the same counting idea you already know.** S3 `pair-sum-count` counted ledger entries that add up to `K`, and S4 `matching-jersey-pairs` in the hashing patterns chapter used the same "look first, then add" loop for equal pairs. If that loop is clear, the algorithm here takes 5 lines. **The twist is the tests.** They were built against 1 specific, very common piece of code, a plain `std::unordered_map<long long, int>`, and they make it run for 10 to 30 seconds against a 1 second limit. This problem is about seeing that coming and writing a map the tests cannot break.

The shape of the program:

```
read n, k and the codes -> for each card: add the count of earlier partners, then record the card -> print the total
```

### Questions about the input

- How many cards? **From 1 to 2 · 10^5.**
- How big is a code? **From 0 to 10^12.** That is past `2^31 - 1`, so codes need 64 bits.
- How big is `k`? **From 0 to 2 · 10^12,** so that 2 codes of `10^12` can add up to it.
- Can 2 cards show the same code? **Yes,** and they are still 2 different cards.
- Can a code be larger than `k`? **Yes.** Its partner `k - a[i]` is then negative, and no card has a negative code, so it simply has no partner.

### Questions about the output

- What exactly is counted? **Pairs of positions `i < j`,** not pairs of values. 3 cards with 5 and `k = 10` give 3 pairs.
- Can a card pair with itself? **No.** A single card with `k / 2` is not a pair.
- How big can the answer be? If every card shows `k / 2`, every pair counts: `n (n - 1) / 2`. For `n = 2 · 10^5` that is **19999900000**, past `2^31 - 1`. The answer needs `long long` in C++ and `long` in Java.
- What if nothing pairs? **Print 0.**

> **Note:** The values need 64 bits **and** the answer needs 64 bits, for 2 different reasons. The values are large because the codes are large; the answer is large because there are many pairs, even when every code is tiny. A test with 2 · 10^5 cards that all show 7 overflows an `int` counter without a single large number in the input.

## Coming Up With The Solution

Let's count a few by hand.

**Example 1:** `k = 10`, codes `3 7 5 5 7 2` → `3`.

**Why this example?** It has a value pair (3 with 7) where one side repeats, so 1 card pairs with 2; an equal pair (5 with 5), which is the case `x = k / 2`; and a card with no partner. Every part of the counting rule shows up once.

**Example 2:** `k = 0`, codes `0 0 0 0` → `6`.

**Why this example?** Every card is `k / 2`. Any 2 of the 4 cards win, `4 · 3 / 2 = 6`. This is the case that grows like `n^2 / 2` and overflows an `int` at full size. It also checks `k = 0`.

**Example 3:** `k = 10^12`, codes `500000000000 999999999999 1 500000000000 1000000000000` → `2`.

**Why this example?** The codes are past `2^31 - 1`. The 2 halves pair, 999999999999 pairs with 1, and the card with `10^12` would need a 0, which is not there.

**Example 4:** `k = 5`, codes `10 7 3 2` → `1`.

**Why this example?** The cards with 10 and 7 look for partners `-5` and `-2`. A map lookup of a negative key is fine; it just finds nothing. Only 3 with 2 pairs.

Let's do Example 1 from the first card, keeping a notebook `cnt` of codes already seen:

- Card 1, code 3: partner `10 - 3 = 7`. No 7 seen yet, pairs = 0. Record 3: `cnt[3] = 1`.
- Card 2, code 7: partner 3. 1 card with 3 seen, pairs = 1. Record 7.
- Card 3, code 5: partner 5. No 5 seen yet, pairs = 1. Record 5: `cnt[5] = 1`.
- Card 4, code 5: partner 5. 1 card with 5 seen, pairs = 2. Record 5: `cnt[5] = 2`.
- Card 5, code 7: partner 3. 1 card with 3 seen, pairs = 3. Record 7: `cnt[7] = 2`.
- Card 6, code 2: partner 8. None seen, pairs = 3.

Observations:

- **Each pair is counted exactly once, at its right card `j`.** When card `j` looks, the map holds exactly the cards `i < j`. So pair `(i, j)` is counted when `j` is processed, never at `i`, never twice.
- **Look before you add.** Because card `j` is added after its own lookup, it never finds itself. That handles the `k / 2` case for free: the first 5 finds nothing, the second finds 1.
- **Only 1 partner value per card.** For card `j` the partner must be exactly `k - a[j]`. 1 lookup per card.

**A wrong turn first.** "Count every code, then for each code `x` multiply `cnt[x] · cnt[k - x]`, and halve the total because every pair is seen from both sides." On Example 1: the 3 and the 7 give `1 · 2 + 2 · 1 = 4`, halved 2, correct so far. But the 5 gives `cnt[5] · cnt[5] = 4`, which halves to 2, and the true number is 1. In all `(2 + 2 + 4) / 2 = 4`. **But this gives the wrong answer!** The answer is 3. For `x = k / 2`, `cnt[x] · cnt[x]` pairs each card with itself and counts each real pair twice; the right number is `cnt[x] · (cnt[x] - 1) / 2`. **Lesson: when the 2 sides of a pair can be the same value, handle that case on its own, or use the one-pass loop that never meets it.**

**The second wrong turn, the one this chapter is about.** The one-pass loop with a plain `unordered_map<long long, int>` is correct. On the anti tests of this problem it runs for 9.5 to more than 30 seconds. **Lesson: the algorithm can be right and the data structure can still lose to the tests.**

### Brute force

Try every pair:

```
ans = 0
for i in 0 .. n-1:
    for j in i+1 .. n-1:
        if a[i] + a[j] == k: ans += 1
```

It is clearly correct and needs no map at all. It does `n (n - 1) / 2` checks: for `n = 2 · 10^5`, about `2 · 10^10`. Our C++ version of it takes 13.3 seconds on the largest random test against a 1 second limit.

### Optimal

The algorithm is the loop from the hand run:

```
for each card x:
    ans += cnt[k - x]     (0 if missing)
    cnt[x] += 1
```

O(n) map operations. The whole difficulty is that "map operation" must really be O(1).

**Why the plain map loses here.** In gcc's libstdc++, `std::hash<long long>` returns the number itself, and an `unordered_map` with `B` buckets puts key `x` into bucket `x mod B`. `B` is a prime from a fixed list. We printed it on the judge's g++ (13.3, `-O2 -std=c++17`) while inserting keys: it goes `..., 20753, 42043, 85229, 172933, ...`. So when the map holds between 42044 and 85229 different codes, it has exactly **85229** buckets.

Now the trick of this problem. The tests make **every code a multiple of 85229, and `k` a multiple of 85229 as well.** Then:

- every code `x` is `0 mod 85229`, so every insert goes to bucket 0;
- every partner `k - x` is also `0 mod 85229`, so every lookup also goes to bucket 0.

Bucket 0 becomes 1 linked list with tens of thousands of nodes. An insert of a new code walks all of it to check the code is new. A lookup walks it until it finds the partner, or to the very end if the partner is missing. For each node it passes, libstdc++ computes `node key mod 85229` again to see whether the bucket has ended, which is a 64-bit division.

If only the codes were multiples and `k` were not, the lookups would go to another, empty bucket and be fast; the inserts alone would still be slow. Making `k - x` collide too doubles the damage. 2 of our anti tests go further: they choose `k` so that **no partner exists at all**. The answer is 0, the plain map finds nothing, and every single lookup walks the entire chain before giving up.

**How many steps is that?** Take anti-2. While the map grows to 42043 codes, its buckets are smaller primes and the codes spread, so that part is cheap. At code 42044 the table switches to 85229 buckets and every code so far falls into bucket 0. From then on, each of the remaining 34000 or so new codes does 2 full walks: the lookup of its missing partner and the insert. The chain grows from 42044 to 76000 nodes, so that is about `2 · (76000^2 - 42044^2) / 2 ≈ 4 · 10^9` node visits, each with a 64-bit division. Add the lookups of the 2000 repeated cards, and the time goes past 30 seconds.

Measured on our judge (1 second limit):

| test | cards | different codes | partners exist? | plain `unordered_map` | splitmix64 map |
|---|---|---|---|---|---|
| anti-1 | 78000 | 76000 | yes, 27790 pairs | 28.4 s | 19 ms |
| anti-2 | 78000 | 76000 | no, 0 pairs | more than 30 s | 24 ms |
| anti-3 | 60000 | 55000 | yes, 13840 pairs | 9.5 s | 16 ms |
| anti-4 | 70000 | 70000 | no, 0 pairs | 24.4 s | 19 ms |

Even the O(n^2) brute force finishes anti-1 in 1.7 seconds: the attacked map is **slower than trying every pair**, because each step of the chain walk costs a division and a cache miss, while the brute force walks a plain array.

> **Note:** 85229 is the prime that hurts for 42044 to 85229 keys with gcc 13's libstdc++ on our judge. It is a fact about that library, not a promise about every judge. For bigger inputs the next primes of the same list (172933, 351061, ...) play the same role, and other libraries use other schemes. Never let the tests choose your buckets.

**The fix in C++: a hash the tests cannot predict.** Mix the key with splitmix64 and add an offset read from the clock when the program starts:

```cpp
struct SplitMixHash {
    static unsigned long long mix(unsigned long long x) {
        x += 0x9e3779b97f4a7c15ULL;
        x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
        x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
        return x ^ (x >> 31);
    }
    size_t operator()(unsigned long long x) const {
        static const unsigned long long OFFSET =
            chrono::steady_clock::now().time_since_epoch().count();
        return mix(x + OFFSET);
    }
};

unordered_map<long long, int, SplitMixHash> cnt;
cnt.reserve(n);
long long ans = 0;
for (int i = 0; i < n; i++) {
    long long x = a[i];
    auto it = cnt.find(k - x);
    ans += (it == cnt.end() ? 0 : it->second);
    cnt[x] += 1;
}
```

**Why splitmix64 works.** Each round multiplies by a large odd constant and folds the high bits back down with `x ^ (x >> 30)`. A change in any input bit flips about half of the output bits. So `85229 · c` and `85229 · (c + 1)`, which differ in a regular way, come out with no visible pattern, and `mix(x) mod B` is spread evenly for any prime `B`. After mixing, multiples of 85229 look like random 64-bit numbers, so they spread over all the buckets.

**Why the offset goes inside the mix.** splitmix64 is public. With enough patience, someone could search for codes whose `mix(x) mod 85229` is equal and build a new anti test against it. Adding a value **after** mixing would not help: `mix(x) + C` and `mix(y) + C` collide exactly when `mix(x)` and `mix(y)` do. Adding the offset **before** mixing changes which codes collide on every run, and the offset comes from the clock, which the test cannot know. `reserve(n)` only saves rehashing; alone it is **not** a defence, because it just picks another known prime from the same list.

Notice `cnt.find(k - x)`, not `cnt[k - x]`. `operator[]` inserts a 0 for every missing key. With the plain map on anti-2, that would add 76000 more zero entries to bucket 0, all of them multiples of 85229; even with a good hash, it doubles the size of the map for nothing.

**The other fix in C++: no hashing.** Sort the codes and walk 2 pointers from both ends. If `a[i] + a[j] < k`, move `i` right; if it is larger, move `j` left. When it equals `k`, count the run of equal codes at each end, add `run_i · run_j`, and skip both runs. If `a[i] == a[j]` when the sum matches, every card from `i` to `j` shows `k / 2`, so add `m (m - 1) / 2` for those `m` cards and stop. This is O(n log n) for the sort and cannot be attacked. Our C solution does exactly this.

On Example 1 the sorted codes are `2 3 5 5 7 7` and `k = 10`. Start with `i` at 2 and `j` at the last 7: `2 + 7 = 9 < 10`, move `i`. Now `3 + 7 = 10`: the run at the left is 1 card (the 3), the run at the right is 2 cards (both 7s), so add `1 · 2 = 2` and skip both runs. Now `i` and `j` are on the 2 cards with 5: `5 + 5 = 10` and `a[i] == a[j]`, so the `m = 2` cards between them give `2 · 1 / 2 = 1` pair. Stop. The total is 3, the same as the hash map.

**Java.** `HashMap<Long, Integer>` survives these tests: its table size is a power of 2 and it mixes the hash with `h ^ (h >>> 16)`, so multiples of an odd prime spread out, and since Java 8 a bucket with more than 8 entries becomes a red-black tree. Our Java solution finishes the anti tests in about 0.15 seconds. Java's price is **boxing**: each `long` key becomes a `Long` object, and each lookup with `k - x` boxes a new `Long` too.

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n);
long ans = 0;
for (int i = 0; i < n; i++) {
    long x = a[i];
    ans += cnt.getOrDefault(k - x, 0);
    cnt.merge(x, 1, Integer::sum);
}
```

`ans` is `long`. If it were `int`, `ans += cnt.getOrDefault(...)` would compile and wrap silently: on 2 · 10^5 cards that all show 7, the Java `int` version prints a negative number instead of 19999900000.

**Python and JavaScript.** A Python `dict` hashes an integer to `x mod (2^61 - 1)` and probes a power-of-2 table using the high bits too, so these keys spread well: about 55 ms on the anti tests. A JavaScript `Map` with Number keys is also fast here (about 80 ms). JavaScript numbers are doubles, which hold every whole number up to `2^53` exactly; codes up to `10^12`, `k` up to `2 · 10^12` and an answer up to `2 · 10^10` all fit, so plain Numbers are safe in this problem.

**What "expected O(n)" means here.** A hash map's O(1) per operation is an average over how keys land in buckets. With a good, unpredictable hash, that average holds for **any** input, because the randomness is in the program, not in the input. With a fixed, known hash, the average only holds for inputs that were not chosen against it. That is the whole difference between the reference and the plain map: the same algorithm, the same O(n) on paper, and a factor of more than 1000 on these tests.

**Complexity boxes.** The brute force is O(n^2). Sorting with 2 pointers is O(n log n). A hash map with a good hash is O(n) expected. The attacked plain map is O(n^2) in practice, and slower than the brute force by a constant.

## Writing The Solution

Sanity checks:

- Are `k`, the codes and `ans` all 64-bit?
- Is the lookup done **before** the card is added, so a card never pairs with itself?
- Is the lookup a `find` / `getOrDefault` / `get`, not an `operator[]` that inserts?
- Does the C++ map have a custom hash (or is there no hash at all)?
- Is a negative partner `k - x` harmless? In a map it just is not found; in an array version it would be an out-of-bounds index, which is one more reason to use a map.
- Is the input read fast? Up to 2 · 10^5 numbers come in.

**How to check your own map for this weakness.** Print `bucket_count()` while inserting `1, 2, 3, ...` to get the prime list of your compiler. Then generate codes that are multiples of the prime for your size, and a `k` that is a multiple too, and time your program. This is how the anti tests here were built; the comment at the top of `gen.py` records the primes and the times.

**Test it against the brute force too.** The anti tests check speed; correctness needs a different test. A small script that makes random inputs with up to 10 cards and codes from 0 to 5, runs your solution and the brute force, and stops at the first difference finds the self-pair bug and the "add before look" bug within a few tries, because small codes make `x = k / 2` very common. It will not find the `int` overflow, since small inputs have small answers; that needs a test with many equal cards on purpose, which is why the hidden tests have 2 of them.

**Seeing it coming in a contest.** 3 questions: is the key an integer with the default hash; is the code C++ on gcc; can someone read my code and build tests against it, as in a hacking round? If yes, add the 10 lines of `SplitMixHash`. It costs nothing in speed: on normal tests the reference is as fast as the plain map.

[[code-tabs]]

The references match the plan: C++ with the splitmix64 map, Java with `HashMap<Long, Integer>`, Python with a `dict`, JavaScript with a `Map`, and C with sorting and 2 pointers. Every one prints the same count on every test and finishes the anti tests in well under 0.2 seconds.

## Testing / Reflection

Let's run the code on Sample 1 and watch each card look for its partner, then join the map.

[[visual:lucky-pairs-dry-run]]

The pairs appear at cards 2, 4 and 5: the 7 finds the 3, the second 5 finds the first 5, and the second 7 finds the 3. The answer is 3.

**Time complexity:** O(n) expected with a good hash, because every card does 1 lookup and 1 insert in a map whose keys spread. The sort and 2 pointers version is O(n log n). The plain `unordered_map` on the anti tests is O(n^2) in practice.

**Space complexity:** O(d) for the map with `d ≤ n` different codes, and O(n) for the input.

Interesting observations:

- **The attack aims at the lookups too.** A collision attack is strongest when the keys you insert and the keys you look up both land in the bad bucket. In a pair-sum loop, the test controls both through `k`.
- **A miss is the worst case for a chained bucket.** A found key stops the walk early; a missing key walks the whole chain. Tests with answer 0 hurt the most.
- **The answer overflows without large values.** Many small equal codes are enough to pass `2^31 - 1`.
- **`k / 2` is the special case of every pair-sum problem.** Look-then-add handles it without any `if`.
- **The brute force can beat an attacked map.** Hashing is a bet on spread keys; when the bet fails, a plain array scan wins.

How we tested it:

- The brute force checked every small test.
- Cards with `k / 2` (Sample 2, `3 3 3 3 3`, a single 4 with `k = 8`) catch self pairs and the halved full count.
- Codes larger than `k` check negative partners.
- 2 · 10^5 cards with 7 and `k = 14`, and 2 · 10^5 zeros with `k = 0`, give 19999900000 pairs and catch an `int` counter.
- 4 anti tests of 60000 to 78000 multiples of 85229, with `k` a multiple too, 2 of them with no partner at all, catch the plain `unordered_map` (9.5 s to more than 30 s).
- 2 · 10^5 random short codes catch the O(n^2) pair loop (13.3 s).

Common mistakes:

- A plain `unordered_map<long long, int>` on a problem with hostile tests.
- `cnt[k - x]` with `operator[]` in C++, which inserts every missing partner.
- Adding the card before looking it up, which pairs `k / 2` cards with themselves.
- Counting `cnt[x] · cnt[k - x]` and halving, which breaks at `x = k / 2`.
- An `int` answer.

Interview follow-ups:

- **What if the question asked for pairs with a difference of `k`?** The partner is `x - k` or `x + k`; look up both, with the same care for `k = 0`.
- **What if the codes were all below 10^6?** Then an array of counts would replace the map entirely: no hash, no attack. Partners outside the range are simply skipped.
- **What if you had to list the pairs, not count them?** The output itself could hold 2 · 10^10 pairs, so the question would need a limit; counting is what makes O(n) possible.
- **What about 3 cards adding up to `k`?** For each middle card, count pairs on its left and right; or sort and use 2 pointers for each first card, O(n^2). The same anti-hash care applies to any map you use.
- **What if codes and `k` went up to 10^18?** `k - x` still fits in 64 bits, since both are below `2^63`, but `a[i] + a[j]` in the brute force or the 2 pointers could reach `2 · 10^18`, which is still below `2^63 - 1`, about `9.2 · 10^18`. Past that you would compare `a[i]` with `k - a[j]` instead of adding, so nothing overflows.
- **Is `std::map` a safe choice?** Yes: O(log n) per operation, always. It is slower than a good hash map by a constant, but nothing in the input can make it worse.

**Revision card:** look up `k - x`, then add `x`; 64-bit answer; `find`, not `operator[]`; in C++ a splitmix64 hash with a clock offset, or sort and 2 pointers; Java, Python and JavaScript maps are safe here.

**The right algorithm with a predictable hash is still a slow program: when the tests choose both the keys and the lookups, make the bucket of a key your secret.**
