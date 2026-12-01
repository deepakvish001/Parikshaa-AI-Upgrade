## Problem

**Given `n` tag reads `a[1..n]`, each a number from 1 to `10^18`, print the tag that appears most often and its count. On a tie, print the smallest tag. Some hidden tests are built to make a weak hash table slow.**

```
Input:
5
40 7 40 1000000000000 7

Output:
7 2
```

Tag 40 is read 2 times, tag 7 is read 2 times, and the big tag once. 40 and 7 tie, so the smaller one, 7, wins.

## Understand The Problem

The counting idea is not new. You met it in S3 `vote-tally-winner` (the most votes, with a tie rule) and in S4 `least-frequent-badge` (the fewest gate scans). **The new part is the tests.** This problem belongs to the chapter on hashing traps, and its hidden tests were made on purpose to slow down 1 very common piece of C++: a plain `std::unordered_map<long long, int>`. So the real question is not "how do I count?" but "**what can a test do to my hash map, and how do I stop it?**"

The shape of the program, before we know the details:

```
read n and the n tags -> count each tag -> keep the best (count, tag) -> print "tag count"
```

### Questions about the input

- How many reads? **From 1 to 2 · 10^5.**
- How big is a tag? **From 1 to 10^18.** That is past `2^31 - 1`, so an `int` cannot hold it. It is also past `2^53`, the largest whole number a JavaScript `Number` holds exactly.
- Can a tag be 0 or negative? **No.** Every tag is at least 1.
- Can the same tag repeat? **Yes,** that is the whole point. It can also happen that every tag is different.
- Is the input big? **Up to about 900 KB.** The tests with 2 · 10^5 reads use short tags, and the tests with 19-digit tags have fewer reads.

### Questions about the output

- How many numbers? **2, on 1 line:** the tag, then its count.
- What if several tags share the top count? **Print the smallest tag,** not the one read first.
- What if every tag is different? **The top count is 1,** every tag ties, and the answer is the smallest tag.
- Does the order of reads matter? **Only through ties,** and the tie rule ignores the order. So the answer depends only on the counts.

> **Note:** "Smallest on a tie" and "first seen on a tie" are different rules. A lot of code picks the first one by accident, because many library functions (Python's `max`, a strict `>` in a loop) keep the first winner they meet. Read the tie rule twice.

## Coming Up With The Solution

Let's look at a few logs by hand.

**Example 1:** `40 7 40 1000000000000 7` → `7 2`.

**Why this example?** It is a tie where the larger tag, 40, reaches the top count first. Any code that keeps "the first tag to reach the top" prints `40 2`. It also has a 13-digit tag, which already breaks an `int`.

**Example 2:** `999999999999999999 3 1000000000000000000 25` → `3 1`.

**Why this example?** Every tag is different, so the top count is only 1 and all 4 tags tie. The answer is the smallest tag, 3, read second. It also shows the largest allowed tag, `10^18`.

**Example 3:** `4294967297 1 4294967297 8 1 4294967297` → `4294967297 3`.

**Why this example?** `4294967297` is `2^32 + 1`. If a program squeezes it into 32 bits, only the low 32 bits survive, and those are `1`. Then 3 reads of the big tag and 2 reads of tag 1 merge into "tag 1, 5 reads". The 64-bit answer is the big tag with 3 reads.

**Example 4:** `85229 170458 255687 85229 340916 426145 170458 85229` → `85229 3`.

**Why this example?** Every tag here is a multiple of 85229. The answer is easy, but this is the kind of log that hurts a plain `unordered_map`, as we will see. With 8 tags nothing is slow yet; with tens of thousands it is.

Let's do Example 1 by hand, read by read, with a notebook of counts and a "best so far":

- Read 1, tag 40: count of 40 is 1. Best so far is empty, so best = (40, 1).
- Read 2, tag 7: count of 7 is 1. It ties the best count 1, and 7 < 40, so best = (7, 1).
- Read 3, tag 40: count of 40 is 2. 2 > 1, so best = (40, 2).
- Read 4, tag 1000000000000: count 1. 1 < 2, nothing changes.
- Read 5, tag 7: count of 7 is 2. It ties 2, and 7 < 40, so best = (7, 2).

The answer is `7 2`. Observations:

- **The best can be kept on the fly.** After each read only the tag just read has a new count, so only that tag can take the lead.
- **The update rule is "larger count, or equal count with a smaller tag".** This rule gives the smallest tag among those with the top count at the end, whatever the order of reads. Why? Take the final answer `t` with count `M`. When `t` reached `M`, it was compared with the best at that moment, which had a count of at most `M`, and it won the comparison unless an equal-count smaller tag was already there, which is impossible because `t` is the smallest with count `M`. After that, no tag can beat `t`: none goes above `M`, and every tag that reaches `M` is larger than `t`.
- **The counting needs a map from tag to count.** Tags go up to `10^18`, so an array indexed by the tag is out of the question.

**A wrong turn first.** The quick Python is `best = max(cnt, key=cnt.get)`. On Example 1 it returns 40, because `max` keeps the first key with the top value and the dict keeps keys in the order they were first inserted. **But this gives the wrong answer!** The rule asks for the smallest tag, 7. **Lesson: a library's tie behaviour is part of your answer. Write the tie rule yourself.**

**A second wrong turn, the one this chapter is about.** In C++ the natural code is:

```cpp
unordered_map<long long, int> cnt;
for (long long x : a) {
    int c = ++cnt[x];
    // update the best with c and x
}
```

It is correct. It prints the right answer on every test. On some tests it runs for more than 15 seconds against a 1 second limit. **Lesson: "a hash map is O(1)" is an average over keys that spread out. Someone who knows your hash function can pick keys that do not spread.**

### Brute force

The plain way without any map: keep a list of (tag, count) pairs. For each read, walk the list from the start; if the tag is there, add 1 to its count, else add (tag, 1) at the end. Then walk the list once more and pick the best.

It is correct, because each pair holds the true count of its tag. How slow is it? With `d` different tags, each read walks up to `d` pairs. When every tag is different, that is `1 + 2 + ... + n ≈ n^2 / 2` comparisons: for `n = 2 · 10^5`, about `2 · 10^10`. Far too slow.

Notice something: **a hash map under attack becomes exactly this brute force.** When all keys fall into 1 bucket, the bucket is a linked list, and every insert walks it to check whether the key is already there. So the attack does not make the map a little slower; it turns your O(n) program back into the O(n^2) list.

### Optimal

We need 2 things: a map whose bucket of a key cannot be planned, and the update rule above. Before the fix, let's see the trap clearly, with numbers measured on our judge machine.

**How gcc's `unordered_map` puts a key in a bucket.** In libstdc++ (the C++ library that comes with gcc), `std::hash<long long>` returns the number itself. The table has `B` buckets, and `B` is a prime from a fixed list inside the library. A key `x` goes to bucket `x mod B`. When the number of keys passes `B`, the table grows to the next prime of the list that is at least about twice as big, and moves every key.

We printed the bucket count while inserting keys 1, 2, 3, ... on the judge's g++ (version 13.3, `-O2 -std=c++17`):

```
13, 29, 59, 127, 257, 541, 1109, 2357, 5087, 10273, 20753, 42043, 85229, 172933, 351061
```

So from 42044 keys up to 85229 keys, the table has exactly **85229** buckets. Now take tags that are all multiples of 85229: `85229, 170458, 255687, ...`. Every one of them is `0 mod 85229`. They all go to **bucket 0**, 1 linked list. Each new tag must walk that whole list to make sure it is new, and while walking, libstdc++ computes `key mod 85229` again for every node it passes, to see where the bucket ends. Once the list has 42044 nodes, every insert costs tens of thousands of steps.

**How many steps is that?** Count them for anti-1. While the map grows from 1 to 42043 keys, the buckets are smaller primes and the multiples of 85229 spread over them, so that phase is cheap. Then the table moves to 85229 buckets and all 42044 keys so far land in bucket 0. Every later new key walks the chain, which is 42044 long at first and 76000 long at the end. That is about `(76000^2 - 42044^2) / 2 ≈ 2.0 · 10^9` node visits, and each visit does a 64-bit `mod`, which takes dozens of cycles. Seconds, not milliseconds. The repeated reads add more: looking up an old tag walks the chain until it is found, on average half of it.

Measured on our tests, which have 60000 to 78000 reads of 10-digit multiples of 85229:

| test | reads | different tags | plain `unordered_map` | splitmix64 map |
|---|---|---|---|---|
| anti-1 | 78000 | 76000 | 17.0 s | 17 ms |
| anti-2 | 70000 | 70000 | 12.6 s | 20 ms |
| anti-3 | 78000 | 64000 | 9.8 s | 24 ms |
| anti-4 | 60000 | 55000 | 4.9 s | 14 ms |

The same keys as multiples of 107897 or 172933 take about 20 ms with the plain map: with fewer than 85230 keys, those bucket counts are never reached. **The prime that hurts depends on how many keys the map will hold.** That is why the anti tests here use 85229, not the primes you may have read about for bigger inputs.

> **Note:** These numbers are a fact about gcc's libstdc++ on our judge, not a promise about every judge. Another compiler, library version or input size can use other primes. The habit that protects you is the same everywhere: never let a test choose the bucket of your keys.

**Does `reserve(n)` fix it?** No. `reserve(n)` sets the bucket count once, to the first prime of the list at or above `n`. On our machine `reserve(78000)` gives 78779 buckets. That is still a known prime, and the test knows `n`. Test anti-5 uses 78000 multiples of 78779: the plain map without `reserve` never reaches 78779 buckets and runs in 20 ms, but the map with `reserve(n)` puts every tag in 1 bucket and runs for 11.1 s. `reserve` is good for speed, it saves the rehashing, but it is not a defence.

**Fix 1: a hash the test cannot plan for.** Run each key through a mixing function before it chooses a bucket, and add a secret offset taken from the clock when the program starts. The usual choice is **splitmix64**: 2 multiply-and-shift rounds that spread every input bit over all 64 output bits. Multiples of 85229 no longer have anything in common after mixing, and because the offset changes on every run, nobody can precompute a bad set of keys.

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
```

The third template argument tells the map to use our hash. Now `reserve(n)` is fine to keep: it only saves rehashing, since the bucket of a key is no longer predictable.

**Fix 2: no hashing at all.** Sort the tags. Equal tags become neighbours, so 1 walk over the sorted array counts each run. Runs come in increasing order of tag, so if you replace the best only on a strictly larger count, the first run with the top count, the smallest tag, stays. This is O(n log n) whatever the tags are, and nothing in the input can make it slower. Our C solution does exactly this, because C has no hash map.

```cpp
sort(a.begin(), a.end());
long long best = 0;
int best_c = 0;
for (int i = 0; i < n;) {
    int j = i;
    while (j < n && a[j] == a[i]) j++;
    if (j - i > best_c) best_c = j - i, best = a[i];
    i = j;
}
```

An `std::map<long long, int>` (a balanced tree) is a third safe choice: O(log n) per read, always. It is slower than a good hash map by a constant, but it has no worst case to attack.

**Java.** `HashMap<Long, Integer>` is not hurt by these tests, for 2 reasons. First, its table size is a power of 2 and it mixes the hash with `h ^ (h >>> 16)`, so multiples of an odd prime spread over the buckets. Second, since Java 8, a bucket that grows past 8 entries turns into a small red-black tree when the keys are `Comparable`, so even a planned collision costs O(log n) per step, not O(n). On our anti tests Java takes under 0.2 s. Its real cost is **boxing**: every `long` key becomes a `Long` object and every count an `Integer`, which is slower and uses more memory than C++, but it is a constant factor, not a trap.

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n);
long best = 0;
int bestC = 0;
for (int i = 0; i < n; i++) {
    long x = a[i];
    int c = cnt.merge(x, 1, Integer::sum);
    if (c > bestC || (c == bestC && x < best)) {
        best = x; bestC = c;
    }
}
```

`merge(x, 1, Integer::sum)` puts 1 for a new key and adds 1 to an old one, and returns the new count. Notice `c` is an `int`, not an `Integer`: we compare numbers with `>` and `==` on primitives, never on boxed objects.

**Python and JavaScript.** A Python `dict` hashes an integer `x` to `x mod (2^61 - 1)` and uses a power-of-2 table with a probe sequence that mixes in the high bits, so multiples of 85229 spread well: about 75 ms on our largest tests. A JavaScript `Map` is safe too. In JavaScript the bigger danger is the value: a tag like `9007199254740993` is not exact as a `Number`, so our JavaScript solution keeps each tag as its string. Equal tags are equal strings, because the input has no leading zeros, and "smaller" is "shorter, or the same length and smaller as a string".

**Complexity boxes.** The list brute force is O(n · d). Sorting gives O(n log n), a balanced tree map gives O(n log d), and a hash map with a good hash gives O(n) expected. All 3 safe ways fit easily: `n log n` is under 4 · 10^6 steps here.

## Writing The Solution

Sanity checks before the code:

- Are tags read and stored as 64-bit (`long long`, `long`, a string in JavaScript)?
- Does the C++ map use a custom hash, or is there no hash at all (sort, `std::map`)?
- Is the best updated on `c > best_c` **or** `c == best_c && x < best`?
- Is the count compared as a primitive `int`, not as a boxed `Integer` in Java?
- Does the best start empty, with `best_c = 0`, so the first read always takes the lead?
- Is the input read fast? Up to 2 · 10^5 numbers come in.

**Check your own map before you trust it.** You do not need to take the numbers above on faith. Write a tiny program that inserts the keys `1, 2, 3, ...` and prints `bucket_count()` every time it changes: that gives you the prime list of your compiler. Then write a generator that prints multiples of the prime for your input size, and time your solution on it. If it takes seconds, your map is open to attack. This is exactly how the anti tests of this problem were made: the comment at the top of `gen.py` records the primes and the times, measured with the judge's own flags.

**Why the reads before the switch do not save the plain map.** You might hope that the cheap first half, while the map has 42043 buckets, makes up for the rest. It does not: the cost is quadratic in the length of the chain, and the chain only exists after the switch. Starting the attack at 42044 keys means the attacker needs only a few thousand more keys to cost a billion steps. With 2 · 10^5 short reads the plain map is fast, because there are at most 999 different tags and they spread over the buckets; the size of the input is not the danger, the choice of keys is.

The C++ reference keeps the map with `SplitMixHash` and `reserve(n)`. The `static const` offset is computed once, the first time the hash is called. A fixed offset written in the code would also stop these exact tests, but a test made against your published code could still target it; the clock makes each run different.

[[code-tabs]]

In Java, `new HashMap<>(2 * n)` gives the table room for all the keys at once, so it never resizes; with the default load factor of 0.75, a capacity of `2 · n` holds `n` keys. It is a speed habit only, like `reserve` in C++: Java's safety comes from the bit mixing and the tree buckets, not from the size.

The 5 references do the same work in their own way. C++ uses the splitmix64 map, Java a `HashMap<Long, Integer>`, Python a `dict`, JavaScript a `Map` keyed by the tag string, and C sorts and counts runs. They all print the same line on every test, and all of them finish the anti tests in well under 0.2 s.

## Testing / Reflection

Let's run the code on Sample 1 and watch the counts and the lead change.

[[visual:busiest-tag-dry-run]]

Tag 40 leads, 7 takes over on the tie at 1 read, 40 leads again with 2 reads, the big tag changes nothing, and the last 7 ties at 2 and wins as the smaller tag.

**Time complexity:** O(n) expected with the splitmix64 map, since every read is 1 lookup in a map whose keys spread evenly. The sort version is O(n log n). With the plain `unordered_map` on the anti tests, it is O(n^2) in practice, which is what the 5 to 17 seconds measure.

**Space complexity:** O(d) for the map, with `d ≤ n` different tags, plus O(n) for the input.

Interesting observations:

- **A hash map's O(1) is a promise about random keys.** Tests are not random when someone writes them against you.
- **The bucket count of libstdc++ is a known prime.** For 42044 to 85229 keys it is 85229 on our machine; with `reserve(n)` it is the first listed prime at or above `n`. Known means attackable.
- **Under attack the map becomes the brute force.** 1 bucket, 1 linked list, n^2 / 2 steps.
- **Sorting is immune.** When you cannot trust the hash and n log n is fast enough, sort and count.
- **The tie rule is a separate bug.** It has nothing to do with speed, and it fails on the very first sample.

How we tested it:

- The brute force (sort and count runs) checked every small test.
- Ties where the larger tag comes first (Sample 1, `5 5 5 3 3 3`, `2 1 2 1 2 1 3`) catch "first seen wins".
- Tags past `2^31 - 1` in almost every test catch `int` reads; `2^32 + 1` next to 1 catches 32-bit truncation.
- `2^53` and `2^53 + 1` catch JavaScript `Number`.
- 4 tests of 60000 to 78000 multiples of 85229 catch the plain `unordered_map` (4.9 s to 17 s, against 1 s).
- 1 test of 78000 multiples of 78779 catches `reserve(n)` without a custom hash (11.1 s).
- 2 · 10^5 reads of the same tag give the largest count.

Common mistakes:

- Using a plain `unordered_map<long long, int>` on a problem whose tests may be hostile.
- Believing `reserve(n)` or `max_load_factor` is a defence. They change the prime, not the hash.
- Picking the first tag with the top count instead of the smallest.
- Reading tags with `nextInt()` in Java or storing them in `int` in C++.
- Keeping tags as JavaScript numbers.

**How to see it coming in a contest.** Ask 3 questions. Is the key an integer I hash with the default hash? Can a test know my bucket count (is it C++ with libstdc++)? Can other people read my code and write tests against it, as in a hacking phase? If the answers are yes, use a custom hash or sort. On a judge with fixed tests the risk is smaller, but the fix costs 10 lines, so it is a habit worth keeping.

Interview follow-ups:

- **Why does adding a random offset help, if the hash function is public?** The attacker must choose keys before your program runs; the offset is chosen when it runs, so they cannot know which keys collide.
- **Is `std::map` slower?** Yes, by a constant: about O(log n) pointer steps per lookup. But it has no bad case, so it is a safe default when time is not tight.
- **What about string keys?** `std::hash<string>` in libstdc++ is a real hash, harder to attack, but strings cost time to hash and compare. Java `String` keys cache their hash; still, long equal-hash strings can be built.
- **Could the counts themselves be the trap?** In Java, comparing 2 `Integer` counts with `==` works only from -128 to 127 because of the `Integer` cache. That is the trap of `same-count-registers` in this chapter.
- **What if the tags arrived as a stream and memory were tight?** Then an exact answer needs memory for every different tag. Approximate "heavy hitters" algorithms exist, but the tie rule here needs exact counts.

**Revision card:** count in a map you can trust; in C++ that means splitmix64 plus a clock offset, or sort and count; update on a larger count or an equal count with a smaller tag; keep tags 64-bit.

**A hash map is only O(1) when the keys spread: when the tests can choose your keys, choose your own hash.**
