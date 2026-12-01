## Problem

**A ledger has `n` entries `a_1, …, a_n` (money in is positive, money out is negative) and a target `K`. Count the pairs of positions `i < j` with `a_i + a_j = K`.**

```
Input:
6 0
500 -500 200 -500 0 0

Output:
3
```

With `K = 0` we look for entries that cancel. The entry 500 cancels each of the 2 entries of -500, which gives 2 pairs. The 2 zeros cancel each other, which gives 1 more pair. 200 has no partner. So the answer is 3.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** We count pairs of **positions**, not pairs of values. The value pair (500, -500) appears 2 times here, because there are 2 different entries of -500. Each one makes its own pair with 500.

Break the statement into parts:

- **A pair is 2 different positions `i` and `j` with `i < j`.** An entry cannot pair with itself, and (i, j) and (j, i) are the same pair, counted once.
- **The pair counts when `a_i + a_j = K`.**
- **Print how many such pairs there are.**

The shape of the solution:

```
entries + K -> for each entry, "how many earlier entries are its partner?" -> the sum of those counts
```

### Questions about the input

- How many entries? **1 to 10^5.** With 1 entry there is no pair, so the answer is 0.
- How big are the entries? **-10^9 to 10^9.** Each fits in an `int`.
- How big is `K`? **-2 · 10^9 to 2 · 10^9.** `K` itself fits in an `int`, which goes up to 2147483647, but only just.
- How big is the partner `K - a_j`? It can be as large as 2 · 10^9 + 10^9 = 3 · 10^9. **That does not fit in an `int`.** We compute it in 64 bits.

### Questions about the output

- One integer: the number of pairs. How big can it get? If all `n` entries are equal to `v` and `K = 2v`, every pair counts. That is n(n - 1) / 2 pairs. For `n = 10^5` this is 10^5 · 99999 / 2 = 4999950000. That is more than 2^31 - 1 = 2147483647. **The answer needs `long long` in C++ and `long` in Java.**

This problem is different from asking whether at least 1 such pair exists. A yes or no question can stop at the first pair. A counting question has to find every pair, and there can be billions of them, so we cannot even list them one by one.

## Coming Up With The Solution

Let's count some ledgers by hand. Each example is chosen to break one wrong idea.

**Example 1:** `K = 0`, entries 500 -500 200 -500 0 0 → `3`.

**Why this example?** It has a value that appears 2 times (-500), so the count depends on positions, not values. It also has 2 zeros, where an entry pairs with an entry of the **same** value.

**Example 2:** `K = 10`, entries 5 5 5 5 5 → `10`.

**Why this example?** Every entry is exactly `K / 2`. Any 2 of the 5 entries form a pair, so the answer is the number of ways to choose 2 out of 5: 5 · 4 / 2 = 10. This example catches programs that let an entry pair with itself, and programs that count only "is there a partner?" instead of "how many partners?".

**Example 3:** `K = -2000000000`, entries -1000000000 -1000000000 1000000000 -1000000000 → `3`.

**Why this example?** The values sit at the edges of the range. The 3 entries of -10^9 give 3 · 2 / 2 = 3 pairs. The entry 10^9 needs a partner of -2 · 10^9 - 10^9 = -3 · 10^9, a number that does not fit in 32 bits.

Let's also do one more by hand: `K = 3`, entries -1 4 4 -1 2. The value -1 needs 4, and 4 needs -1. Positions: -1 at 0 and 3, 4 at 1 and 2. The pairs with `i < j` are (0, 1), (0, 2), (1, 3) and (2, 3): 4 pairs. The entry 2 needs 1, and there is no 1. The answer is 4.

Observations:

- For a fixed `j`, its partners are exactly the earlier entries equal to `K - a_j`. We do not care **which** positions they are, only **how many** there are.
- "How many earlier entries equal some value `v`?" is a question a count map answers in O(1) on average: `count[v]`.
- If we only ever pair `j` with **earlier** entries, every pair is counted once (at its later position), and `j` never pairs with itself, because `j` is not earlier than `j`.

### Brute force

Try every pair of positions.

```
pairs = 0
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if a[i] + a[j] == K: pairs = pairs + 1
print pairs
```

This is obviously correct: it checks each pair `i < j` exactly 1 time. The inner loop starts at `i + 1`, so there is no `i == j` and no pair is counted 2 times.

How slow is it? It checks n(n - 1) / 2 pairs. For `n = 10^5` that is about 5 · 10^9 checks. Our Java version of this loop takes about 6 seconds on the largest tests. The limit for Java is 2 seconds. Even a very fast C++ machine is about 10^9 simple steps per second, so this idea cannot work at `n = 10^5`.

Note also that `a[i] + a[j]` can be 2 · 10^9 in size, or -2 · 10^9. That fits in an `int` (just), but with `long` values in the brute force we do not need to think about it.

### Optimal

Walk the entries once, from left to right. Keep a hash map `count` where `count[v]` is the number of entries **already passed** that equal `v`.

```
count = empty map          // value -> how many times seen so far
pairs = 0
for j = 0 .. n-1:
    x = a[j]
    pairs = pairs + count[K - x]    // every earlier partner of x
    count[x] = count[x] + 1         // now x is "earlier" for the entries after it
print pairs
```

**Why is this correct?** Take any pair `i < j` with `a_i + a_j = K`. When the loop is at `j`, position `i` was passed already, so `a_i` was added to the map. And `a_i = K - a_j`. So `count[K - a_j]` includes this `i`, and the pair is counted at step `j`. It is not counted at step `i`, because at step `i` position `j` was not passed yet. So each valid pair is counted exactly 1 time. In the other direction, `count[K - a_j]` only counts earlier positions whose value is the partner of `a_j`. Each of those is a valid pair with `j`. So nothing extra is counted. The total is exactly the answer.

**Why is the order of the 2 lines important?** We look up **before** we store. If we stored `x` first and then looked up `K - x`, an entry with `2x = K` would find itself. In example 2 that would add 1 extra at each of the 5 steps.

Let's trace example 2 (`K = 10`, entries 5 5 5 5 5). At every step `K - x = 5`.

| step `j` | `count[5]` before | pairs added | pairs total | `count[5]` after |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 2 |
| 2 | 2 | 2 | 3 | 3 |
| 3 | 3 | 3 | 6 | 4 |
| 4 | 4 | 4 | 10 | 5 |

The total is 0 + 1 + 2 + 3 + 4 = 10. In general, n equal entries give 0 + 1 + … + (n - 1) = n(n - 1) / 2, the same formula we found for the largest answer.

**Cost:** each step does 1 lookup and 1 update, both O(1) on average, so the whole walk is O(n). The map holds at most `n` keys, so the memory is O(n). In the worst case, many keys can land in the same slot of the hash table and each operation becomes O(n). That needs inputs built on purpose against the hash function. A later chapter shows how those inputs work and how to defend against them; on our tests the average case holds.

- **C++:** `unordered_map<long long, int> count;`. Compute `long long need = k - x;`, then `auto it = count.find(need); if (it != count.end()) pairs += it->second;`. Then `count[x]++`. Use `find` for the lookup: `count[need]` would insert every partner value we ask about, even ones that never appear, which doubles the size of the map for nothing. `pairs` is `long long`. Calling `count.reserve(2 * n)` first avoids repeated rehashing.
- **Java:** `HashMap<Long, Integer> count = new HashMap<>();`. `pairs += count.getOrDefault(need, 0);` then `count.merge(x, 1, Integer::sum);`. Here `need` and `x` are `long`, so they are boxed into `Long` keys. Do not mix `Integer` and `Long` keys: `count.get(5)` with an `int` argument boxes to `Integer`, and an `Integer` never equals a `Long`, so the lookup quietly returns `null`. `pairs` is a `long`. Each boxed key is an object of about 16 bytes plus the map entry, so 10^5 keys cost a few megabytes: fine here.

Now the tempting wrong turn. "Count all the entries first, then for each `i` add `count[K - a_i]`, and divide by 2, because every pair is seen from both ends." **But this gives the wrong answer!** Dividing by 2 fixes the double count, but it does not fix the self pairs. When `2 · a_i = K`, `count[K - a_i]` includes position `i` itself. In example 2 each of the 5 entries adds 5, the total is 25, and 25 / 2 = 12 in integer division. The right answer is 10. The extra 5 came from the 5 self pairs, and halving them gives the extra 2.

You could repair it: subtract the number of entries with `2 · a_i = K` before halving, giving (25 - 5) / 2 = 10. That works, but it is a patch on a patch. The one-pass method never creates the wrong pairs in the first place.

> **Note:** "Look up, then store" is the standard way to count pairs `i < j` with a map. Looking only at earlier entries removes both problems at once: no self pairs and no double counts.

The second wrong turn is the counter type. The method is right, but `pairs` is an `int`. On the test where all 10^5 entries are equal, the true answer 4999950000 does not fit, and the `int` wraps around. Our wrong program prints 704982704, which is 4999950000 - 2^32. In C++, signed overflow is undefined behaviour, so the compiler is not even required to wrap; in Java it always wraps.

> **Note:** Before writing the type of a counter, find the largest possible answer. Here it is n(n - 1) / 2 for `n = 10^5`, about 5 · 10^9. Anything above 2^31 - 1 needs `long long` / `long`.

The third wrong turn is the container. A student remembers the yes or no version of this problem, which uses a set: "if `K - x` is in the set, there is a pair". Changed into a counter, it becomes `if (K - x in seen) pairs += 1`. **That adds at most 1 per entry**, even when `K - x` appeared many times before. On example 2 it prints 4, not 10. A set remembers **whether** a value was seen; a map remembers **how many times**.

The fourth trap is the partner value itself. With `x = -10^9` and `K = 2 · 10^9`, `K - x = 3 · 10^9`, which overflows a 32-bit `int`. Here the wrapped value happens to fall outside the range of the entries, so a program with `int need` would usually still print the right answer, but it relies on undefined behaviour in C++. Computing `need` as `long long` costs nothing and removes the question.

### A second correct method: sort and use 2 pointers

There is another way that needs no hashing. Sort the entries. Put a pointer `lo` at the start and `hi` at the end. If `a[lo] + a[hi] < K`, move `lo` right; if it is more than `K`, move `hi` left. If they are equal, count the block of equal values at each end: with `p` copies of `a[lo]` and `q` copies of `a[hi]`, they make p · q pairs. If `a[lo] == a[hi]`, the whole middle block is 1 value with `m` copies, and it makes m(m - 1) / 2 pairs. This is O(n log n) for the sort and O(n) for the walk. It is correct, but the equal-value blocks are easy to get wrong, and the map method is shorter. It is still worth knowing when memory is tight or hashing is not allowed.

## Writing The Solution

Sanity checks first:

- Is `need = K - x` computed in 64 bits?
- Is the lookup **before** the store?
- Is `pairs` a 64-bit counter?
- In C++, is the lookup `find` (or `count`) and not `[]`?
- In Java, are the keys all `Long` (not a mix of `Integer` and `Long`)?
- Does `n = 1` print 0?

[[code-tabs]]

C++ uses `unordered_map<long long, int>` with `find` to read and `count[x]++` to store, and a `long long` answer. Java uses `HashMap<Long, Integer>` with `getOrDefault` and `merge`, and a `long` answer; `StreamTokenizer` is fine here because every input value is at most 2 · 10^9 in size, well inside the 2^53 that a `double` holds exactly. Python uses a `dict`; its `int` never overflows. JavaScript uses a `Map` of plain Numbers: the largest value involved, about 5 · 10^9, is far below 2^53, so `BigInt` is not needed. C has no hash map in its library, so it builds a small one with open addressing over 2^18 slots, more than 2 times the largest `n`.

## Testing / Reflection

Let's run the code on the first sample. Watch the map fill up from left to right, and watch `pairs` grow at each -500 (partner 500 already seen) and at the 2nd 0 (partner 0 already seen).

[[visual:pair-sum-count-dry-run]]

The trace shows 6 lookups and 6 stores. The 3 pairs are found at steps 1, 3 and 5, always at the **later** entry of each pair.

**Time complexity:** O(n) on average: 1 lookup and 1 update per entry. The brute force was O(n²); the sort and 2 pointers method is O(n log n).

**Space complexity:** O(n) for the map, which holds at most `n` different values.

Test ideas we used, and what each one catches:

- **All entries equal and `K = 2v`, `n = 10^5`.** The answer 4999950000 catches an `int` counter. It also makes the double loop do all its 5 · 10^9 checks.
- **Many entries equal to `K / 2`.** Catches self pairs and the "count all, then halve" idea.
- **Many repeated values.** Catches a set used where a count is needed.
- **Values at ±10^9 with `K = ±2 · 10^9`.** Checks the partner computation at the edges of 32 bits.
- **`K` odd, all entries even.** The answer is 0, and a program must still print 0.

Interesting observations:

- **A count map turns "how many earlier `v`?" into 1 lookup.** That single idea is the whole speed-up from O(n²) to O(n).
- **The direction of the walk decides what gets counted.** Pairing each entry only with the past gives every pair exactly 1 time.
- **The answer can be much bigger than the input.** 10^5 numbers can make about 5 · 10^9 pairs. Always size the counter from the answer, not from the input.

Common mistakes:

- Trying every pair: O(n²), too slow.
- An `int` counter: wraps when the answer passes 2^31 - 1.
- Counting all entries first, so an entry can pair with itself, and then halving.
- Using a set, which counts at most 1 partner per entry.
- Looking up with `count[need]` in C++, which inserts every partner value asked about.

Related problems in this chapter: `two-pair-sum-exists` (another pair search that a map makes fast) and `subarray-sum-count` (the same "look up, then store" walk, run over prefix sums).

Interview follow-ups:

- **Count pairs `i < j` with `a_i - a_j = K` instead.** The partner of `a_j` is now `a_j + K`. The same walk works: add `count[a_j + K]`, then store `a_j`. Only the formula for the partner changes. Be careful with `K = 0`: then the partner is `a_j` itself, and the walk counts pairs of equal entries, which is what the question asks.
- **Count only different value pairs `{u, v}` with `u + v = K`, not position pairs.** Build the set of different values. For each value `u` with `u < K - u`, count 1 if `K - u` is in the set. Count `u = K / 2` (when `K` is even) only if `u` appears at least 2 times, which needs the count map again.
- **Count triples `i < j < l` with `a_i + a_j + a_l = K`.** Fix the middle index `j`. Keep a count map of the values to the left and a count map of the values to the right. For each value `v` on the left, the partner on the right is `K - a_j - v`. That is O(n · d) for `d` different values; there is no general O(n) method for triples.
- **What if the entries were sorted already?** Then the 2 pointers method is O(n) with no extra memory, and it beats the map.

**Revision card:** pairs `i < j` with `a_i + a_j = K`: 1 walk, `pairs += count[K - x]` **then** `count[x]++`. `need` and `pairs` in `long long` / `long`. O(n) average. Every pair (TLE); an `int` counter (WA at 4999950000); count all then halve (WA on `K / 2` values); a set instead of a count (WA).

**Look up the partner first, store yourself second, and count in 64 bits.**
