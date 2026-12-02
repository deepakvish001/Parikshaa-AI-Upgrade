## Problem

**Given `n` card taps `a[1..n]` (card numbers from 1 to `10^12`) and a block length `w`, print the number of different cards in every block of `w` taps in a row: `n - w + 1` numbers. Some hidden tests are built so that a plain C++ hash map, which adds and erases keys as the block slides, becomes very slow.**

```
Input:
7 3
5 8 5 5 2 8 2

Output:
2
2
2
3
2
```

The blocks are `5 8 5`, `8 5 5`, `5 5 2`, `5 2 8` and `2 8 2`, with 2, 2, 2, 3 and 2 different cards.

## Understand The Problem

**The counting idea is one you have used before.** In the fixed sliding window chapter, S4 `exact-d-distinct-windows` kept a count map for a window of `k` songs, adding the song that enters and removing the one that leaves, and S4 `window-all-distinct-count` asked whether a window had no repeats at all. Here we print the number of different cards for every block. **The twist is the tests.** They are built against a plain `std::unordered_map<long long, int>` that inserts and **erases** a key on every slide. Erasing does not save it; as we will see, it makes things worse.

The shape of the program:

```
read n, w and the taps -> slide a block of w taps over the log, keeping counts -> print 1 number per block
```

### Questions about the input

- How many taps? **From 1 to 2 · 10^5.**
- How long is a block? **From 1 to `n`.** `w = 1` and `w = n` are both allowed.
- How big is a card number? **From 1 to 10^12.** Past `2^31 - 1`, so 64 bits.
- Can a card tap many times? **Yes,** in the same block or in different blocks.
- Do blocks overlap? **Yes.** Block `s` and block `s + 1` share `w - 1` taps.

### Questions about the output

- How many lines? **`n - w + 1`,** 1 per block, in order. There is always at least 1.
- What is on each line? **The number of different cards in that block,** between 1 and `w`.
- Can the output be large? **Yes.** With `n = 2 · 10^5` and `w = 1` there are 2 · 10^5 lines, so build the output in 1 string and print it once.

> **Note:** Count the blocks before you code. Blocks start at taps 1, 2, ..., `n - w + 1`, so there are `n - w + 1` of them, not `n - w` and not `n`. The first block is complete after tap `w`, so the first line is printed after `w` taps, and 1 more line after each of the remaining `n - w` taps.

## Coming Up With The Solution

Let's do a few by hand.

**Example 1:** `w = 3`, taps `5 8 5 5 2 8 2` → `2 2 2 3 2`.

**Why this example?** Card 5 appears 3 times. When the block slides from `5 8 5` to `8 5 5`, a 5 leaves but another 5 is still inside, so the count must not drop. When it slides from `8 5 5` to `5 5 2`, the only 8 leaves, and the count must drop. Both kinds of leaving happen.

**Example 2:** `w = 4`, taps `1000000000000 7 1000000000000 999999999999` → `3`.

**Why this example?** `w = n`, so there is exactly 1 block and 1 line. It also uses the largest card number and checks that 2 taps of the same card count once.

**Example 3:** `w = 2`, taps `4 4 9 9 4 1` → `1 2 1 2 2`.

**Why this example?** Card 4 leaves the block completely (block `9 9` has no 4) and then comes back (block `9 4`). A program that forgot to remove 4 would print 2 for block `9 9`. And a card that comes back must be counted again from 0.

**Example 4:** `w = 3`, taps `85229 170458 85229 255687 170458` → `2 3 3`.

**Why this example?** Every number is a multiple of 85229. With 5 taps nothing is slow, but the same kind of numbers, by tens of thousands, is what the anti tests use against the plain C++ map.

Let's do Example 1 from tap 1, with a count notebook `cnt` for the current block:

- Tap 1, card 5: `cnt = {5: 1}`.
- Tap 2, card 8: `cnt = {5: 1, 8: 1}`.
- Tap 3, card 5: `cnt = {5: 2, 8: 1}`. The first block is complete: 2 keys, print **2**.
- Tap 4, card 5 enters: `{5: 3, 8: 1}`. Tap 1, card 5, leaves: `{5: 2, 8: 1}`. Print **2**.
- Tap 5, card 2 enters: `{5: 2, 8: 1, 2: 1}`. Tap 2, card 8, leaves: its count becomes 0, so remove the key: `{5: 2, 2: 1}`. Print **2**.
- Tap 6, card 8 enters: `{5: 2, 2: 1, 8: 1}`. Tap 3, card 5, leaves: `{5: 1, 2: 1, 8: 1}`. Print **3**.
- Tap 7, card 2 enters: `{5: 1, 2: 2, 8: 1}`. Tap 4, card 5, leaves: count 0, remove: `{2: 2, 8: 1}`. Print **2**.

Observations:

- **Each slide changes the block by exactly 2 taps.** 1 enters on the right, 1 leaves on the left. Everything in between stays.
- **The answer is the number of keys with a count above 0.** If keys at 0 are removed, it is simply the size of the map.
- **A card leaving does not always lower the answer.** Only the last copy leaving does.
- **The tap that leaves when tap `i` enters is tap `i - w`.** With 0-based indexes, when index `i` enters and `i ≥ w`, index `i - w` leaves.

**A wrong turn first.** "Lower the count of the card that leaves, and print the size of the map." On Example 1, after tap 5 the count of 8 is 0, but its key is still there, so the size is 3 and the program prints **3** for block `5 5 2`. **But this gives the wrong answer!** The answer is 2. A key with count 0 is a card that is not in the block. **Lesson: in a count map, "count 0" and "no key" must mean the same thing. Either erase at 0, or keep a separate `distinct` counter that you change exactly when a count goes from 0 to 1 or from 1 to 0.**

**A second wrong turn.** Build the first block, then loop "slide, then print" for taps `w + 1` to `n`. That prints `n - w` lines and never prints the first block. **Lesson: the first block is an answer too. Print after the build, or use 1 loop that prints whenever `i ≥ w - 1`.**

**The third wrong turn, the one this chapter is about.** The loop is right, but the map is a plain `unordered_map<long long, int>`. On the anti tests it runs for 12.8 to 18.5 seconds against a 1 second limit. We will see why in the optimal section.

### Brute force

For every block, put its `w` cards into a fresh set and print the set's size:

```
for s in 0 .. n-w:
    seen = empty set
    for i in s .. s+w-1: add a[i] to seen
    print size of seen
```

It is clearly correct. It does `(n - w + 1) · w` inserts. For `n = 2 · 10^5` and `w = 10^5`, that is about `10^10` inserts, each with a tree or hash step. Our C++ version with `std::set` runs for more than 30 seconds on that test. The waste is plain: block `s + 1` shares `w - 1` taps with block `s`, and the brute force rebuilds them all.

### Optimal

Slide the block and update the counts:

```
for i in 0 .. n-1:
    cnt[a[i]] += 1
    if i >= w:
        cnt[a[i - w]] -= 1
        if cnt[a[i - w]] == 0: erase a[i - w]
    if i >= w - 1:
        print size of cnt
```

O(n) map operations: 1 insert or update, at most 1 update and 1 erase per tap.

**Why the plain C++ map loses here.** In gcc's libstdc++, `std::hash<long long>` is the identity, and a map with `B` buckets puts key `x` into bucket `x mod B`, where `B` is a prime from a fixed list. On the judge's g++ (13.3, `-O2 -std=c++17`) the list goes `..., 20753, 42043, 85229, 172933, ...`, and the map moves to the next prime when its size passes the current one. 2 more facts matter for this problem:

1. **The bucket count never goes down.** Erasing keys does not shrink the table. Once a block has held more than 42043 different cards, the map keeps 85229 buckets until the program ends.
2. **New keys go to the front of their bucket.** In 1 bucket the newest key is first and the oldest key is last.

Now the anti tests: every card number is a multiple of 85229, the blocks are long (43000 to 60000 taps), and the cards go round in a fixed cycle so that every block holds `w` different cards. Every key is `0 mod 85229`, so they all live in bucket 0, 1 linked list of about `w` nodes. Then, on every slide:

- **The insert** of the entering card walks the whole chain to check it is new (it is: it left the block a while ago).
- **The find** of the leaving card walks to it, and the leaving card is the **oldest** in the block, so it is at the very end of the chain.
- **The erase** has to unlink a node from a singly linked list, which needs the node before it; libstdc++ finds that node by walking the bucket from its start again.

So each slide costs about 3 walks of `w` nodes, each step with a 64-bit `mod` to check where the bucket ends. For anti-1 that is about `28000 slides · 3 · 50000 ≈ 4 · 10^9` node steps. "Erase-heavy" is exactly the bad case: the keys that leave are the deepest ones.

**Why the tests use a cycle.** The anti generator picks `d` different multiples of 85229 in a random order and repeats that order: tap `i` is card `i mod d` of the cycle. With `d > w`, any `w` taps in a row are `w` different cards, so the map always holds exactly `w` keys and never fewer. And the card that enters at tap `i` last appeared at tap `i - d`, which is before the leaving tap `i - w`, so it is always a brand new key: the insert never stops early by finding it. Every slide is the most expensive kind: 1 full-chain insert, 1 full-chain find and 1 full-chain erase.

Measured on our judge (1 second limit):

| test | taps | block `w` | different cards in the cycle | plain `unordered_map` | splitmix64 map |
|---|---|---|---|---|---|
| anti-1 | 78000 | 50000 | 78000 | 18.5 s | 19 ms |
| anti-2 | 78000 | 45000 | 50000 | 16.8 s | 19 ms |
| anti-3 | 75000 | 60000 | 75000 | 18.1 s | 17 ms |
| anti-4 | 70000 | 43000 | 46000 | 12.8 s | 17 ms |

anti-4 is the smallest block that still works: 43000 different cards are just past 42043, so the map reaches 85229 buckets. A block of 40000 would keep the map at 42043 buckets, where multiples of 85229 spread out, and the attack would fail. The attacker needs to know both the prime list and the size of the map, and here the statement gives the size away: it is `w`.

> **Note:** 85229 and 42043 are facts about gcc 13's libstdc++ on our judge, not a promise about every judge. Other versions and other libraries can use other primes or other growth rules. What carries over is the habit: if the tests can choose your keys, do not let them choose your buckets.

**The fix in C++: a hash the tests cannot predict.** Mix each key with splitmix64, with an offset from the clock added first:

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
cnt.reserve(w + 1);
for (int i = 0; i < n; i++) {
    cnt[a[i]]++;
    if (i >= w) {
        auto it = cnt.find(a[i - w]);
        if (it->second == 1) cnt.erase(it);
        else it->second--;
    }
    if (i >= w - 1) out += to_string(cnt.size()) + '\n';
}
```

After mixing, multiples of 85229 behave like random numbers, each bucket holds about 1 key, and every walk is a step or 2. `reserve(w + 1)` is enough, because the map never holds more than `w + 1` keys at once: `w` in the block plus the one entering before the leaving one is erased. It saves rehashing, but it is not a defence on its own: it only picks another known prime.

Notice that the leaving card is always in the map, because it is in the block. So `cnt.find(a[i - w])` never returns `end()`, and `it->second` is safe. Erasing through the iterator, `cnt.erase(it)`, avoids a second lookup by key.

**The other fix: no hashing at all.** Our C solution compresses the card numbers. Copy the taps, sort the copy, remove duplicates; now each card number has an index from 0 to `d - 1`, found by binary search. Then the counts live in a plain `int` array of size `d`, and the slide is 2 array updates and a `distinct` counter:

```cpp
vector<long long> s(a);
sort(s.begin(), s.end());
s.erase(unique(s.begin(), s.end()), s.end());
vector<int> id(n), c(s.size(), 0);
for (int i = 0; i < n; i++) id[i] = lower_bound(s.begin(), s.end(), a[i]) - s.begin();
int distinct = 0;
for (int i = 0; i < n; i++) {
    if (c[id[i]]++ == 0) distinct++;
    if (i >= w && --c[id[i - w]] == 0) distinct--;
    if (i >= w - 1) out += to_string(distinct) + '\n';
}
```

The sort costs O(n log n) once; the slide is O(1) per tap with no hash at all, so no input can slow it down. `distinct` goes up when a count goes from 0 to 1 and down when it goes from 1 to 0; that is the same rule as erasing at 0, written as a counter.

**Java.** `HashMap<Long, Integer>` survives the anti tests in about 0.15 seconds. Its table size is a power of 2 and it mixes the hash with `h ^ (h >>> 16)`, so multiples of 85229 spread, and since Java 8 a bucket with more than 8 entries becomes a red-black tree. `remove` on a `HashMap` is a normal lookup, not a walk from the start of a long list.

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * w + 2);
for (int i = 0; i < n; i++) {
    cnt.merge(a[i], 1, Integer::sum);
    if (i >= w) {
        long y = a[i - w];
        int c = cnt.get(y);
        if (c == 1) cnt.remove(y);
        else cnt.put(y, c - 1);
    }
    if (i >= w - 1) out.append(cnt.size()).append('\n');
}
```

`int c = cnt.get(y)` unboxes the `Integer` into an `int`, and then `c == 1` compares numbers. If you instead compared 2 boxed counts with `==`, as in `cnt.get(y) == cnt.get(z)`, you would compare object references, which only happens to work from -128 to 127 because of the `Integer` cache. That trap is the subject of `same-count-registers` in this chapter. Boxing also costs time: every `merge` and `put` may create a new `Integer` above 127.

**Python and JavaScript.** A Python `dict` with `del` handles these keys in about 55 ms: it hashes an integer to `x mod (2^61 - 1)` and probes a power-of-2 table using the high bits, so multiples of 85229 spread. A JavaScript `Map` with Number keys and `delete` takes about 85 ms. Card numbers up to `10^12` are exact as JavaScript Numbers.

**Complexity boxes.** The brute force is O(n · w). Compress and slide is O(n log n). The good hash map slide is O(n) expected. The plain map on the anti tests is O(n · w) in practice, about as slow as the brute force, and on these tests even slower.

## Writing The Solution

Sanity checks:

- Is the key erased when its count reaches 0 (or a `distinct` counter used)?
- Is the leaving tap `a[i - w]`, removed only when `i ≥ w`?
- Is the first line printed when `i = w - 1`, so there are `n - w + 1` lines?
- Are card numbers read as 64-bit?
- Does the C++ map have a custom hash, or is there no hash at all?
- Is the output built in 1 string? Up to 2 · 10^5 lines.

**Order inside the loop.** Adding the entering tap before removing the leaving one is safe: the map briefly holds `w + 1` taps, then the leaving one is removed before anything is printed. Removing first and adding second is equally correct. What matters is that the print comes after both.

**The compressed version by hand.** On Example 3, taps `4 4 9 9 4 1` with `w = 2`, the sorted distinct cards are `1 4 9`, so card 1 gets index 0, card 4 index 1 and card 9 index 2. The taps become `1 1 2 2 1 0`. The count array starts at `0 0 0`. After taps 1 and 2 it is `0 2 0`, `distinct = 1`: print 1. Tap 3 adds index 2 (`distinct = 2`) and removes tap 1, index 1, from 2 to 1: print 2. Tap 4 adds index 2 again and removes tap 2, index 1, from 1 to 0, so `distinct = 1`: print 1. Tap 5 adds index 1 back from 0 to 1 (`distinct = 2`) and lowers index 2 from 2 to 1: print 2. Tap 6 adds index 0 (`distinct = 3`) and removes tap 4, index 2, from 1 to 0 (`distinct = 2`): print 2. The output `1 2 1 2 2` matches.

**How to check your own map for this weakness.** Insert `1, 2, 3, ...` and print `bucket_count()` whenever it changes, to get your compiler's prime list. Then make a log whose card numbers are multiples of the prime your block size reaches, in a cycle longer than the block, and time your program. That is how these anti tests were made; the comment at the top of `gen.py` records the primes and the times.

**Test it against the brute force too.** A small random test with up to 10 taps, cards from 1 to 4 and every `w` from 1 to `n` finds the "no erase" bug and the "first block missing" bug at once, because small card ranges make cards leave and come back all the time.

**Seeing it coming in a contest.** Ask: is the key an integer with the default hash; is it C++ on gcc; does the map get large (here it holds up to `w` keys); can someone read my code and write tests against it? A sliding window with a large `w` and a hash map is a classic target, because the attacker knows exactly how many keys the map will hold.

[[code-tabs]]

The 5 references do the same slide. C++ uses the splitmix64 map, Java a `HashMap<Long, Integer>`, Python a `dict`, JavaScript a `Map`, and C compresses the numbers and counts in an array. Every one prints the same lines and finishes the anti tests in well under 0.2 seconds.

## Testing / Reflection

Let's run the code on Sample 1 and watch the blocks and the erased keys.

[[visual:turnstile-blocks-dry-run]]

The first 2 blocks keep 2 cards. When tap 2 leaves, the last 8 is gone and its key is erased. The block of taps 4 to 6 has 3 cards, and when tap 4 leaves, the last 5 is gone too.

**Time complexity:** O(n) expected with a good hash, because each tap does a constant number of map operations on keys that spread. The compress-and-slide version is O(n log n) for the sort, then O(n). The plain map on the anti tests is O(n · w) in practice.

**Space complexity:** O(w) for the map, since it holds at most `w + 1` keys, plus O(n) for the input (and O(n) for the compressed indexes in the C version).

Interesting observations:

- **Erasing does not undo the growth.** libstdc++ keeps its largest bucket count, so a map that was big once stays attackable.
- **Erase-heavy is worse than insert-only.** The leaving key is the oldest, at the end of its chain, and erasing it needs the node before it, found by walking again.
- **The attacker knows your map's size.** In a window problem it is about `w`, so they know which prime you will reach.
- **Compression is a hash-free map.** When all keys are known in advance, sorting them gives each one a small index and an array does the rest.
- **"Count 0" must mean "absent".** That one rule is the whole correctness of the slide.

How we tested it:

- The brute force checked every small test.
- Samples 1 and 3, and `1 1 1 2 2 2`, have cards that leave completely, which catches "no erase".
- Every test with more than 1 block catches the missing first line; `w = n` and `w = 1` are tested at full size too.
- `4294967297` next to 1 catches 32-bit card numbers.
- 4 anti tests with blocks of 43000 to 60000 multiples of 85229 catch the plain `unordered_map` (12.8 s to 18.5 s, limit 1 s).
- `n = 2 · 10^5`, `w = 10^5` catches the rebuild-every-block brute force (more than 30 s).

Common mistakes:

- Lowering a count to 0 and leaving the key, then printing the map's size.
- Printing `n - w` lines (forgetting the first block) or `n` lines (printing before the block is full).
- Removing `a[i - w + 1]` instead of `a[i - w]`.
- A plain `unordered_map<long long, int>` when the tests may be hostile, with or without `reserve`.
- Comparing boxed `Integer` counts with `==` in Java.

Interview follow-ups:

- **What if the blocks had different lengths, like "the longest block with at most `d` different cards"?** That is a variable sliding window: the same count map and erase-at-0 rule, with a left pointer that moves when the count of keys passes `d`.
- **What if the numbers were at most 10^6?** Then an array indexed by the card number replaces the map: no hash and no sort.
- **What if there were 10^5 questions "how many different cards between taps `l` and `r`"?** Different lengths per question make the slide useless; that needs offline sorting of the questions with a Fenwick tree, or Mo's algorithm.
- **Can you avoid erasing in the hash map?** Yes: keep a `distinct` counter and leave keys at 0. Then the map can grow to every card ever seen, which is fine for memory here, but the anti tests still hurt the plain map through the inserts and finds.
- **Is a small `w` safe with a plain map?** Not in general. With `w = 30000` the map stops at 42043 buckets, and an attacker would simply use multiples of 42043 instead. Every size has its prime; only an unpredictable hash takes the choice away.
- **Why `erase(it)` and not `erase(key)`?** Erase by key does a second search. With a good hash it hardly matters; with a bad one it doubles the walking.

**Revision card:** add the entering card, lower the leaving one and erase it at 0, print the size, `n - w + 1` times; in C++ a splitmix64 hash with a clock offset, or compress and use an array; erasing never shrinks libstdc++'s buckets.

**A window slides over keys you do not choose: make sure that the bucket of each key is not theirs to choose either.**
