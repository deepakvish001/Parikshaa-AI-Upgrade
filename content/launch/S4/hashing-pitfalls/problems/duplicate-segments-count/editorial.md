## Problem

**Given `n` segments, each written as `x1 y1 x2 y2` with `|coordinates| ≤ 10^9`, count the pairs `i < j` of entries that describe the same segment. A segment and its reverse are the same: `1 2 4 6` equals `4 6 1 2`.**

```
Input:
6
1 2 4 6
4 6 1 2
0 0 3 0
1 2 4 6
3 0 0 0
2 2 5 5

Output:
4
```

The lane from `(1, 2)` to `(4, 6)` is written 3 times (once the other way round), which gives 3 pairs. The lane from `(0, 0)` to `(3, 0)` is written twice, 1 pair. The last lane is alone. So the answer is `3 + 1 = 4`.

You have met the counting idea before. In S4 `matching-domino-pairs`, a domino `5 3` matched `3 5`, and you counted pairs by putting each domino in a fixed order and counting equal keys. This problem is the same idea with a bigger key: **4 numbers, each up to 2 · 10^9 + 1 different values.** That key does not fit in 1 machine word, the obvious tricks for packing it make different lanes collide, and the number of pairs itself overflows a 32-bit integer. This chapter is about such traps, and this problem collects 4 of them in 1 place.

## Understand The Problem

Let's slow down and say what "the same lane" means.

A lane is a straight piece of road between 2 points. It has **no direction**. Walking from `A` to `B` or from `B` to `A` covers the same road. So an entry `A B` and an entry `B A` describe the same lane, and `A B` and `A B` of course too. Nothing else is the same: if even 1 of the 4 numbers differs, after you allow for the direction, it is a different lane.

Be careful with "1 of the 4 numbers". The entry `1 2 4 6` and the entry `2 1 6 4` contain the same 4 numbers, but `(2, 1)` is not `(1, 2)`. Inside a point, the order of `x` and `y` matters; only the order of the 2 **points** does not.

We count **pairs of entries**, not lanes. If 1 lane is written `c` times, every 2 of those `c` entries form a pair, which is `c · (c - 1) / 2` pairs. 3 copies give 3 pairs, 4 copies give 6, and 10^5 copies of 1 lane give `10^5 · 99999 / 2 = 4999950000` pairs.

The shape of the solution:

```
for each entry: put it in 1 fixed form -> count equal forms -> add c * (c - 1) / 2 for each group
```

> **Note:** Whenever "a thing and its mirror are equal" (an unordered pair, an undirected edge, a domino, a segment), first choose 1 **normal form** for it, such as "smaller endpoint first". After that, equality is plain equality, and every counting tool you know works.

### Questions about the input

- How many entries? **Up to 10^5.**
- How big is a coordinate? **From -10^9 to 10^9.** So each coordinate has `2 · 10^9 + 1` possible values, a little under 2^31.
- How many different entries could exist? About `(2 · 10^9 + 1)^4`, roughly `1.6 · 10^37`, far more than the `1.8 · 10^19` values of a 64-bit integer. **So no formula can squeeze all 4 numbers into 1 64-bit number without collisions.** We will need 2 numbers per key, or a string, or a sort.
- Can the 2 endpoints be equal? **No.** Every lane has positive length. (It would not break our method, but the statement rules it out.)

### Questions about the output

- How large can the answer be? **Up to `n · (n - 1) / 2`, about `5 · 10^9`,** when every entry is the same lane. That is more than `2^31 - 1 = 2147483647`, so the total needs `long long` in C++ and `long` in Java.
- What if no 2 entries match? **Print 0.**

Now we know exactly what to count. Let's find out how.

## Coming Up With The Solution

Let's work a few cases by hand.

**Example 1:** the 6 entries above → `4`.

**Why this example?** It has a lane written 3 times, one of them reversed; a lane written twice, the second time reversed; and a lane written once. It checks the reversal, the `c · (c - 1) / 2` count for `c = 3`, and a group of size 1 that adds nothing.

**Example 2:** `0 0 2 2`, `0 2 2 0`, `2 2 0 0` → `1`.

**Why this example?** Entries 1 and 3 are 1 lane both ways. Entry 2 is the **other diagonal** of the same square. It touches different corners, so it is a different lane. But its endpoints have the same sum: `(0, 2) + (2, 0) = (2, 2) = (0, 0) + (2, 2)`. Any key that only looks at sums, or that combines the 2 endpoints with `+` or `^`, puts the 2 diagonals together and prints 3.

**Example 3:** `-1000000000 5 1000000000 -5`, `1000000000 -5 -1000000000 5`, `1000000000 5 -1000000000 -5` → `1`.

**Why this example?** The coordinates are at the edge of the range, so every key we build must hold the largest values without overflowing. Entry 3 uses the same `x` values and the same `y` values in a different combination, so it is a different lane.

Let's start from index 0 on Example 1 and do what a person would do: rewrite each entry so the smaller point comes first, comparing `x` first and then `y`.

- `1 2 4 6`: `(1, 2)` is smaller than `(4, 6)`. Keep it: `(1, 2)-(4, 6)`.
- `4 6 1 2`: `(1, 2)` is smaller. Turn it round: `(1, 2)-(4, 6)`.
- `0 0 3 0`: keep: `(0, 0)-(3, 0)`.
- `1 2 4 6`: keep: `(1, 2)-(4, 6)`.
- `3 0 0 0`: turn round: `(0, 0)-(3, 0)`.
- `2 2 5 5`: keep: `(2, 2)-(5, 5)`.

Now group equal forms: `(1, 2)-(4, 6)` 3 times, `(0, 0)-(3, 0)` 2 times, `(2, 2)-(5, 5)` once. Pairs: `3 + 1 + 0 = 4`.

Observations:

- **After normalising, 2 entries describe the same lane exactly when their normal forms are equal.** The direction problem is gone.
- **Counting pairs is counting groups.** A group of `c` equal keys gives `c · (c - 1) / 2` pairs.
- **We can also count on the fly.** When the `k`-th copy of a lane arrives, it makes 1 new pair with each of the `k - 1` copies before it. Adding "copies seen so far" for every entry adds up to `0 + 1 + ... + (c - 1) = c · (c - 1) / 2`, the same total.
- **The key is 4 numbers that do not fit in 1 word.** That is where the traps live.

### Brute force

Compare every pair of entries, as written and turned round.

```
pairs = 0
for i in 0..n-1:
    for j in i+1..n-1:
        if entry j == entry i, or entry j == entry i turned round:
            pairs += 1
print pairs
```

This is obviously correct: it checks the definition directly for every pair, with no key at all, so no key can collide. But it does `n · (n - 1) / 2` comparisons. For `n = 10^5` that is about **5 · 10^9**, each with up to 8 number comparisons. On our test machine the C++ version of this loop took about 15 seconds on a test with `n = 10^5`, against a 1 second limit. It is our `brute.py` for small tests, and it is the TLE wrong solution in C++.

### Optimal

Normalise each entry, then count equal keys with a map. The work is 1 map operation per entry, O(n) expected with a hash map or O(n log n) with sorting.

The whole difficulty is the key. Let's build it in 2 steps.

**Step 1: 1 endpoint becomes 1 number.** This is the key from `grid-point-key-lookup`: shift each coordinate by `OFF = 10^9` into `0..2 · 10^9`, and use base `W = 2 · 10^9 + 1`:

```
code(x, y) = (x + OFF) · W + (y + OFF)
```

It is at most about `4 · 10^18`, so it fits in a signed 64-bit integer, and different points get different codes. It has a second, useful property: **it keeps the order.** `code(x1, y1) < code(x2, y2)` exactly when `x1 < x2`, or `x1 = x2` and `y1 < y2`. So "smaller endpoint first" is simply "smaller code first".

**Step 2: 1 lane becomes 2 numbers.** With `p = code(start)` and `q = code(end)`, swap them if `q < p`. The key is the pair `(p, q)`. 2 numbers of 64 bits are 128 bits, plenty for our `1.6 · 10^37` possible lanes.

Now each language needs a map whose key is a pair of 64-bit numbers, and each language has its own trap here.

**C++.** `std::unordered_map<pair<long long, long long>, int>` does **not compile**: the standard library defines no `std::hash` for `pair`. There are 3 good ways out:

- Use `std::map<pair<long long, long long>, int>`. It needs only `<`, which `pair` has. O(log n) per operation, about 17 comparisons for 10^5 keys, and no hashing risk at all.
- Sort a `vector<pair<long long, long long>>` and count runs of equal keys. Often the fastest in practice, and it needs no hash.
- Write your own hash for `unordered_map`, as our reference does: run splitmix64 on each half (with a random offset fixed when the program starts) and combine them. Then `reserve(2 * n)` so the table does not rebuild while it grows.

Why not the quick `struct { size_t operator()(pair<ll, ll> k) { return k.first ^ k.second; } }`? It compiles and gives correct answers, because the map still checks equality, but it is a weak hash: `(p, q)` and `(q, p)` share it, every pair with `p = q` hashes to 0, and gcc then puts the hash into bucket `hash mod prime` without mixing it. A test author who knows your hash can fill 1 bucket and turn every lookup into a long walk. This chapter's lesson shows that attack on plain integer keys. A hash with a secret random offset cannot be attacked that way.

**Java.** A `HashMap` key must be an object with `equals` and `hashCode`. The options:

- A small class with 2 `long` fields, and **both** `equals` and `hashCode` written by you, as in our reference. If you forget `hashCode`, Java uses the object's identity: 2 different `Seg` objects with the same numbers almost never land in the same bucket, so `getOrDefault` never finds the earlier copy, and the answer is usually 0. This is a classic, silent bug.
- A Java 16+ `record Seg(long a, long b)`, which writes `equals` and `hashCode` for you.
- A `String` key like `"1,2,4,6"`: easy, but each key is a new string of up to 47 characters, built, hashed and stored.
- Avoid objects: put the pairs in 2 `long[]` arrays, sort an index by `(a, b)`, and count runs.

Every one of these allocates objects for 10^5 entries (except the last). The boxing of the count, `Integer`, adds 1 more object per update in a `HashMap<Seg, Integer>`. At 10^5 entries this is fine; at 10^7 it is not, and then the sort of primitive arrays wins.

**Python.** A tuple `((x1, y1), (x2, y2))` is hashable and compared by value, so `dict` or `Counter` works directly. Python's tuple hash mixes the elements, and its integers never overflow.

**JavaScript.** A `Map` compares object keys by identity, like Java without `equals`, so `[p, q]` as a key never matches. And the numeric codes reach `4 · 10^18`, above 2^53, where numbers stop being exact. Use a string key with separators.

Which of these should you reach for first? For a contest with up to 10^5 or 10^6 entries, **sorting the normalised keys** is the safest default in C++ and Java. It has no hash to attack, no objects in Java if you sort primitive arrays, and its cost, `n log n` comparisons, is about 1.7 · 10^6 for 10^5 entries. After sorting, equal keys sit next to each other, so 1 pass finds each run of length `c` and adds `c · (c - 1) / 2`. The C reference does exactly this. A hash map with a good hash is a little faster on large inputs and lets you answer online, entry by entry, which sorting cannot. `std::map` sits in between: guaranteed `O(log n)`, sorted keys, but more memory per entry and slower constant factors. The wrong choice is the one that looks the most convenient: a hash map with a hand-made hash that you have not thought about.

Let's check that the 2 ways of counting agree on Example 1. Sorting gives the runs `(0, 0)-(3, 0)` × 2, `(1, 2)-(4, 6)` × 3 and `(2, 2)-(5, 5)` × 1, so `1 + 3 + 0 = 4`. Counting on the fly, the 3 copies of `(1, 2)-(4, 6)` add 0, 1 and 2, the 2 copies of `(0, 0)-(3, 0)` add 0 and 1, and the last lane adds 0: again 4. The on-the-fly version never needs the formula, which also means it can never get `c · (c - 1) / 2` wrong by computing it in 32 bits.

Now the 4 traps, each a wrong solution in our tests.

**Trap 1: not normalising.** Using `(x1, y1, x2, y2)` as written. Example 1 prints 1 instead of 4: only the 2 identical `1 2 4 6` entries match. **But this gives the wrong answer** on every test with a reversed copy, and the tests have many.

**Trap 2: a symmetric key.** This one is clever, which makes it dangerous. "I need a key that does not care about the direction. `p + q` does not care about the order of `p` and `q`! No need to swap." In C++:

```cpp
long long key = p + q;   // p, q are the 2 endpoint codes
pairs += cnt[key];
cnt[key]++;
```

It handles reversal perfectly, and it passes Example 1. **But this gives the wrong answer!** On Example 2 it prints 3. The 2 diagonals of a square have `p + q` equal, because `code` is linear: `code(0, 0) + code(2, 2)` and `code(0, 2) + code(2, 0)` both equal `2 · code(1, 1)`. In general, any 2 lanes with the same midpoint get the same `p + q`. `p ^ q` and `p * q` have the same weakness: a symmetric function of 2 numbers throws away information, and 2 numbers cannot be recovered from 1. The fix is the swap: normalise first, then keep both numbers.

**Why does it happen?** A key must be **injective**: different lanes, different keys. `p + q` maps 2 numbers to 1, so by counting alone, many different pairs `(p, q)` must share a sum. That is the same counting argument as in "Questions about the input": too many lanes, too few values.

**Trap 3: packing 4 numbers into 1 64-bit number.** For example `((long long)x1 << 48) ^ ((long long)y1 << 32) ^ ...`, or `x1 * W^3 + y1 * W^2 + ...` with a smaller `W`. Each coordinate needs 31 bits, 4 coordinates need 124 bits, and 64 bits cannot hold them. Such a key collides for some inputs, whatever the formula. It is only safe when the coordinates are small: with `|coordinate| ≤ 10^4`, 4 shifted values of `0..2 · 10^4` fit in `(2 · 10^4 + 1)^4 ≈ 1.6 · 10^17`, below 2^63. Always do this bound check before packing.

**Trap 4: the total in 32 bits.** In Java:

```java
int pairs = 0;
...
pairs += c;
```

With 70000 copies of 1 lane, the true answer is `70000 · 69999 / 2 = 2449965000`. An `int` holds up to `2147483647`, so the total wraps around to a negative number. Java's `int` overflow is a defined wrap, so the program prints a wrong negative number without any error. In C++, signed overflow is undefined behaviour, which is worse. Use `long` / `long long` for any count of pairs.

**How to see these coming in a contest:** whenever the objects you count are "the same up to some symmetry", write the normal form first. Whenever a key has more than 1 number, count the bits you need and compare with 64. Whenever you count pairs, estimate `n^2 / 2` and pick the type.

**C++: normalised endpoint codes in a pair-keyed hash map.**

```cpp
const long long OFF = 1000000000LL, W = 2000000001LL;
unordered_map<pair<long long, long long>, int, PairHash> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    long long x1, y1, x2, y2;
    cin >> x1 >> y1 >> x2 >> y2;
    long long p = (x1 + OFF) * W + (y1 + OFF);
    long long q = (x2 + OFF) * W + (y2 + OFF);
    if (q < p) swap(p, q);
    int& c = cnt[{p, q}];
    pairs += c;
    c++;
}
cout << pairs << "\n";
```

`int& c = cnt[{p, q}]` finds the count (creating it at 0 the first time) with 1 lookup, and the reference lets us add it and then increase it without looking up again.

**Java: the same, with a small key class.**

```java
final long OFF = 1000000000L, W = 2000000001L;
HashMap<Seg, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int i = 0; i < n; i++) {
    long x1 = in.nextLong(), y1 = in.nextLong(), x2 = in.nextLong(), y2 = in.nextLong();
    long p = (x1 + OFF) * W + (y1 + OFF);
    long q = (x2 + OFF) * W + (y2 + OFF);
    if (q < p) { long t = p; p = q; q = t; }
    Seg key = new Seg(p, q);
    int c = cnt.getOrDefault(key, 0);
    pairs += c;
    cnt.put(key, c + 1);
}
System.out.println(pairs);
```

`Seg` holds `a` and `b`, and its `equals` compares both, while `hashCode` mixes both into 1 `int`. `int c = ...` unboxes the count, so the `Integer` cache from `same-count-registers` cannot bite here.

**Why is it correct?** Normalising maps a lane and its reverse to the same `(p, q)`, and because `code` is injective and keeps the order, 2 entries get the same `(p, q)` exactly when they describe the same lane. When an entry is processed, `cnt[(p, q)]` is the number of earlier entries of the same lane, each of which forms exactly 1 pair with it. Summing over all entries counts every pair `i < j` exactly once, at `j`.

## Writing The Solution

Sanity checks:

- Is each entry normalised so the smaller endpoint comes first, comparing `x` first, then `y`?
- Does the key keep all 4 numbers (2 codes, a tuple, or a string with separators), and never a sum, XOR or a 64-bit pack of all 4?
- In C++, does the pair key have a hash? In Java, does the key class have both `equals` and `hashCode`?
- Is the count added **before** it is increased, so an entry never pairs with itself?
- Is the total 64-bit?

[[code-tabs]]

Python uses a tuple of 2 points as the key. C++ uses 2 endpoint codes in an `unordered_map` with a splitmix64 pair hash. Java uses the `Seg` class. C has no hash map, so it sorts the normalised `(p, q)` pairs and adds `c · (c - 1) / 2` for every run of `c` equal keys. JavaScript builds a string key from the 4 normalised coordinates; its total, at most about `5 · 10^9`, is far below 2^53, so a plain number holds it exactly.

## Testing / Reflection

Let's run the code on Example 1 and watch the normal forms and the running count of pairs.

[[visual:lanes-dry-run]]

Entries 2 and 5 are turned round. The lane `(1, 2)-(4, 6)` adds 0, 1 and 2 pairs as its 3 copies arrive; the lane `(0, 0)-(3, 0)` adds 0 and 1; the last lane adds 0. The total is 4.

**Time complexity:** O(n) expected with a hash map, O(n log n) with `std::map` or sorting. For `n = 10^5` that is about 10^5 map operations, against 5 · 10^9 comparisons for the brute force.

**Space complexity:** O(n) for the map or the sorted array.

Interesting observations:

- **Normalise, then count.** Every "unordered" object becomes ordinary once you choose 1 form for it.
- **A key of 4 coordinates needs 124 bits.** 1 64-bit number cannot hold it; 2 can.
- **The order-keeping endpoint code makes normalising free.** Compare 2 codes instead of 2 coordinates.
- **A symmetric key is a lossy key.** `p + q` and `p ^ q` ignore the direction, and also ignore which 2 points you had.
- **Counting on the fly avoids a second pass** and adds up to `c · (c - 1) / 2` per group automatically.

How we tested it:

- The brute force, with no key at all, checked every small test.
- Tests where repeated copies are turned round catch the missing normalisation.
- Tests built from groups of different lanes with the same endpoint sums, like the 2 diagonals of a square, catch the symmetric key `p + q`.
- Tests with 65537, 70000 and 10^5 copies of 1 lane push the answer past `2^31 - 1` and catch the `int` total. 65537 copies give `2147516416`, just above the `int` limit.
- Tests with `n = 10^5` make the O(n^2) loop take about 15 seconds here.
- Tests with coordinates at `±10^9` check that every code fits.
- A test where every lane is different checks that the answer 0 is printed.

Common mistakes:

- Using the entry as written, without putting the smaller endpoint first.
- Comparing endpoints by `x` only, so `(1, 5)` and `(1, 3)` are not ordered.
- A symmetric key: `p + q`, `p ^ q`, `p * q`, or the sum of the 4 coordinates.
- Packing 4 coordinates of 31 bits into 1 `long long`.
- In Java, a key class without `hashCode`, or `HashMap<long[], Integer>` (arrays also compare by identity).
- In JavaScript, an array as a `Map` key.
- Increasing the count before adding it, which counts every entry as a pair with itself.
- An `int` total.

Related problems: `matching-domino-pairs` in S4 hashing patterns is the same normalise-and-count idea with 2 small numbers; `grid-point-key-lookup` in this chapter builds the 1-point code we used here; `same-count-registers` shows the Java `Integer` trap.

Interview follow-ups:

- **What if a lane may also be given with its endpoints repeated in a different but collinear way, like `(0, 0)-(2, 2)` and `(0, 0)-(1, 1)-(2, 2)`?** Then you first need a canonical description of a segment as a set of points, which is a geometry question; the counting part stays the same.
- **What if you must count pairs of lanes that are parallel instead of equal?** The key becomes the direction `(dx, dy)` divided by `gcd(|dx|, |dy|)` and normalised in sign. That is a different normal form, same counting.
- **What if the data is too large for a hash map in memory?** Sort the normalised keys on disk or in chunks, and count runs; sorting needs no hash at all.
- **What if the tests are hostile?** Use `std::map`, sorting, or a hash with a random offset, never a predictable hash of your key, and never `p ^ q`.
- **What if 3D segments, 6 coordinates?** 3 codes of 64 bits each, or a tuple; the method is unchanged.

**Revision card:** normalise (smaller endpoint first); key = `(code(start), code(end))` with `code = (x + 10^9) · (2 · 10^9 + 1) + (y + 10^9)`; count with a pair-hashed map or sort; add the count, then increase it; 64-bit total. Traps: no normalising, `p + q` keys, 64-bit packing of 4 numbers, `int` total, a Java key without `hashCode`.

**Choose 1 normal form, keep every number the key needs, and count the bits before you trust a key: a key that loses information always collides on someone's test.**
