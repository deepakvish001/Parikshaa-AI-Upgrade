## Problem

**Given 2 lists of roll numbers, the token register `a[1..n]` and the plate register `b[1..m]`, print `YES` if every roll number appears the same number of times in both. Otherwise print `NO` and the smallest roll number whose 2 counts differ.**

```
Input:
4
7 3 7 5
4
5 7 3 3

Output:
NO 3
```

Roll 7 has 2 tokens and 1 plate. Roll 3 has 1 token and 2 plates. Roll 5 has 1 of each. So rolls 3 and 7 do not match, and the smaller of them, 3, is printed.

The counting idea is old news by now. In S3 you counted votes in `vote-tally-winner` and compared 2 sets of ids in `common-and-unique`, and in S4 `poster-words-from-clippings` compared 2 frequency tables. This problem is in the hashing traps chapter for a different reason: **the plain idea is easy, and the most natural Java code for it is wrong in a way that passes every small test.** We will find out why, and how to see it coming.

## Understand The Problem

Let's slow down and say what "the registers agree" means in our own words.

Order does not matter. `9 40 12 40 12` and `12 40 12 9 40` are the same register for the warden. What matters is a table: for each roll number, how many times it is written. 2 registers agree when **their 2 tables are equal**: the same keys, and the same count for every key.

There is a hidden case here. A roll number can be in only 1 register. In sample 3, roll 150 got a plate but never bought a token. Its token count is 0, its plate count is 1, so it differs. Any solution that only walks over the keys of the token register will never look at 150.

The output has 2 shapes:

- `YES`, when the tables are equal.
- `NO x`, where `x` is the **smallest** roll number with 2 different counts. Not the first one in the input, not any one: the smallest by value.

The shape of the solution:

```
read a, read b -> count every roll in a and in b -> find the smallest roll whose counts differ -> print YES or NO x
```

> **Note:** "Do these 2 lists hold the same items?" is never a question about sets when items can repeat. Ask "the same items, **the same number of times**?" and the data structure follows: a count per key, not a yes/no per key.

### Questions about the input

- How many entries? **Up to 10^5 in each register,** and the 2 lengths can differ.
- How big is a roll number? **Up to 10^9.** It fits in an `int`, but it is far too large to be an index of a plain counting array of size 10^9 + 1 (that is 4 GB).
- Can a roll number repeat? **Yes, a lot.** One roll can fill a whole register: 10^5 times. So a count can be much larger than 127. Remember that number; it is the whole story of this problem.

### Questions about the output

- Is the answer unique? **Yes.** The smallest differing roll is one number.
- Can `n ≠ m` give `YES`? **No.** If the total number of entries differs, at least 1 count differs. But `n = m` does not mean `YES`: sample 1 has 4 and 4 and still prints `NO 3`.

Now let's find the solution, and then the trap.

## Coming Up With The Solution

Let's work a few cases by hand.

**Example 1:** tokens `7 3 7 5`, plates `5 7 3 3` → `NO 3`.

**Why this example?** 2 rolls differ, in opposite directions: 7 has an extra token, 3 has an extra plate. Both register lengths are 4, so a length check says nothing. And the first differing roll in the input order is 7, while the answer is 3, so "print the first problem you meet" fails.

**Example 2:** tokens `12 40 12 9 40`, plates `9 40 12 40 12` → `YES`.

**Why this example?** The same table in a different order. Any solution that compares position by position (`a[i]` with `b[i]`) says `NO` here.

**Example 3:** tokens `100 200`, plates `200 150 100` → `NO 150`.

**Why this example?** Roll 150 is only in the plate register. A solution that loops over the token register's keys never sees it.

Let's start from index 0 on Example 1 and keep 1 table of **differences**: `+1` for every token, `-1` for every plate.

- Token 7: `diff[7] = 1`. Token 3: `diff[3] = 1`. Token 7: `diff[7] = 2`. Token 5: `diff[5] = 1`.
- Plate 5: `diff[5] = 0`. Plate 7: `diff[7] = 1`. Plate 3: `diff[3] = 0`. Plate 3: `diff[3] = -1`.

At the end, `diff[7] = 1`, `diff[3] = -1`, `diff[5] = 0`. The keys with a value that is not 0 are 7 and 3. The smallest is 3.

Observations:

- **2 tables are equal exactly when their difference is 0 everywhere.** 1 map of differences does the job of 2 maps and a comparison.
- **The keys of the difference map are the union of both registers.** Roll 150 in Example 3 gets `diff[150] = -1` from the plate alone, so it cannot be missed.
- **The answer needs the smallest key,** so either walk an ordered map (C++ `std::map`, Java `TreeMap`) or keep a running minimum over a hash map.

### Brute force

The simplest correct idea: for every roll number that appears anywhere, count it in both registers with a full scan.

```
for x in sorted(all different rolls):
    if count of x in a != count of x in b:
        print NO x and stop
print YES
```

This is correct: it checks every roll, in increasing order, so the first one it reports is the smallest. But each count is a full scan. With `d` different rolls, it does about `d · (n + m)` steps. At the limits, `d` can be 10^5 and `n + m = 2 · 10^5`, so that is **2 · 10^10 steps**, far too slow for 1 second. It is our `brute.py` for small tests.

### Optimal

Count once with a map, then look at the map.

The difference map from the hand run is all we need: 1 pass over `a`, 1 pass over `b`, 1 pass over the keys. With a hash map this is O(n + m) expected; with an ordered map it is O((n + m) log d). Both are fast here.

Now the trap. Here is the Java code most people write first, with 2 count maps:

```java
HashMap<Integer, Integer> ca = new HashMap<>(), cb = new HashMap<>();
for (int x : a) ca.merge(x, 1, Integer::sum);
for (int x : b) cb.merge(x, 1, Integer::sum);
for (int x : allRollsSorted) {
    if (ca.get(x) != cb.get(x)) {   // looks like a number comparison
        System.out.println("NO " + x);
        return;
    }
}
System.out.println("YES");
```

It passes all 3 samples. It passes every test where each roll appears at most 127 times. **But this gives the wrong answer!** Give it a register where roll 1 appears 128 times in both, and it prints `NO 1`.

**Why does it happen?** A `HashMap<Integer, Integer>` cannot hold an `int`. It holds `Integer` **objects**. `ca.get(x)` returns a reference to an object, and `!=` on 2 references asks "are these 2 different objects?", not "are these 2 different numbers?". So why does it work at all? Because of the **Integer cache**. When Java boxes an `int` with `Integer.valueOf` (which autoboxing and `Integer::sum` do), it returns a shared, pre-made object for every value from -128 to 127. Count 5 in `ca` and count 5 in `cb` are the very same cached object, so `!=` says "same". Count 128 is outside the cache, so each map gets its own new object, and `!=` says "different" even though both hold 128.

That is why this bug is so nasty: small tests can never show it. In a contest you see `YES` on the samples, submit, and fail on test 17.

**How to see it coming:** whenever you write `==` or `!=` and one side is a `get` from a Java collection, or any `Integer`, `Long`, `Double` variable, stop. The values are objects. The fixes are all short:

- Unbox on purpose: `int da = ca.getOrDefault(x, 0), db = cb.getOrDefault(x, 0);` then `da != db`. Comparing 2 `int` values compares numbers.
- Use `!ca.get(x).equals(cb.get(x))`, which compares the values (watch out for `null` when a key is missing).
- Use `Objects.equals(ca.get(x), cb.get(x))`, which is null-safe.
- Or avoid 2 maps: 1 difference map, and compare its value with the literal `0`. `d != 0` with `int d = e.getValue();` is safe, because the `int` on one side forces Java to unbox the other.

C++ has no such trap: `std::map<int, int>` stores real `int` values, and `ca[x] != cb[x]` compares numbers. The C++ trap here is a different one: `ca[x]` on a missing key **inserts** it with value 0. That is harmless in this problem, but it grows the map while you loop over it, so do not use `operator[]` on the map you are iterating.

Which map should C++ use here? Both `std::map` and `std::unordered_map` are fine for these tests, and the reference uses `std::map` on purpose. It costs about 17 comparisons per lookup for 10^5 keys, which is nothing at this size, and it has 2 gifts: the keys come out sorted, so the smallest differing roll is simply the first one, and its worst case is guaranteed. A plain `unordered_map<int, int>` is faster on friendly data, but gcc hashes an `int` to itself and puts it in bucket `x mod p` for a prime `p`. If a test author picks thousands of roll numbers that are all multiples of that prime, they all land in 1 bucket, and every lookup walks a long chain. The next problems in this chapter are built exactly like that. Java's `HashMap` is safer against this attack, because since Java 8 a bucket with many keys turns into a small balanced tree; its cost in this problem is the boxing, not the buckets.

So the habit to build is: **a hash map is a bet on the data**. When the input is written by someone who may want you to fail, either make the hash unpredictable or use a structure with a guaranteed bound, like `std::map` or sorting.

The other wrong turn, in any language, is to compare sets. Putting both registers into `set<int>` and comparing them says `YES` on tokens `4 4 9` and plates `4 9 9`. A set keeps 1 copy of each roll and forgets the counts, which are the whole question.

**C++: an ordered difference map.**

```cpp
map<int, int> diff;
for (int x : a) diff[x]++;
for (int x : b) diff[x]--;
int smallest = -1;
for (auto& [x, d] : diff) {
    if (d != 0 && (smallest == -1 || x < smallest)) smallest = x;
}
if (smallest == -1) cout << "YES\n";
else cout << "NO " << smallest << "\n";
```

Since `std::map` walks its keys in increasing order, the first key with `d != 0` is already the smallest; the `x < smallest` check is there so the same loop also works with an `unordered_map`.

**Java: the same, with the count unboxed to `int`.**

```java
HashMap<Integer, Integer> diff = new HashMap<>();
for (int x : a) diff.merge(x, 1, Integer::sum);
for (int x : b) diff.merge(x, -1, Integer::sum);
int smallest = -1;
for (Map.Entry<Integer, Integer> e : diff.entrySet()) {
    int x = e.getKey();
    int d = e.getValue();
    if (d != 0 && (smallest == -1 || x < smallest)) smallest = x;
}
System.out.println(smallest == -1 ? "YES" : "NO " + smallest);
```

The 2 lines `int x = e.getKey();` and `int d = e.getValue();` do the important work: from there on, every comparison is between numbers.

**Why is it correct?** After both passes, `diff[x]` equals (tokens of `x`) minus (plates of `x`) for every roll `x` in either register, and the registers agree exactly when all of these are 0. The last loop visits every key once and keeps the smallest key with a value that is not 0, which is exactly the roll the statement asks for.

## Writing The Solution

Sanity checks before the code:

- Does the map get keys from **both** registers?
- Is the answer the **smallest** differing roll, not the first one met?
- In Java, is every comparison between `int` values (or done with `equals`)?
- Is a roll that appears 10^5 times handled? A count of 10^5 fits easily in an `int`.

[[code-tabs]]

Python, JavaScript and Java use a hash map plus a running minimum. C++ uses `std::map`, which keeps the keys sorted. C has no map in its standard library, so it sorts both registers and walks them together from the smallest roll up, counting each roll in both; the first roll with 2 different counts is the answer. That sorting approach is also a good fallback in any language when you do not trust a hash map, which is the theme of this chapter.

## Testing / Reflection

Let's run the code on Example 1 and watch the difference map fill and empty.

[[visual:registers-dry-run]]

The 4 tokens push `diff` up, the 4 plates pull it down, and at the end 2 keys are left that are not 0: 7 with 1 and 3 with -1. The smaller, 3, is printed.

**Time complexity:** O(n + m) expected with a hash map, plus O(d) to scan the keys; O((n + m) log d) with `std::map` or with sorting. For 2 · 10^5 entries that is a few million steps at most, against 2 · 10^10 for the brute force.

**Space complexity:** O(d), 1 map entry per different roll number.

Interesting observations:

- **1 difference map beats 2 count maps.** Fewer lookups, and the check becomes "is it 0?", which is hard to get wrong.
- **The keys of the difference map are the union of both lists,** so rolls that are in only 1 list are found for free.
- **The Integer cache makes the Java bug invisible on small data.** Counts up to 127 compare "correctly" by reference; 128 does not.
- **An ordered map gives the smallest key for free.** A hash map needs a running minimum.

How we tested it:

- The brute force checked every small test.
- Tests where 1 roll fills a register 10^5 times, or where hundreds of rolls each appear 128 or more times in both registers, catch the Java `!=` on `Integer`. Some of them have a real difference on a large roll, so the wrong code prints a small roll instead; others are `YES`.
- Tests with the same rolls but different counts (`4 4 9` against `4 9 9`) catch the set comparison.
- Tests where the only difference is a roll that is only in the plate register catch the loop over 1 register's keys.
- Tests where the smallest differing roll is not the first one in the input catch "print the first problem you meet".

Common mistakes:

- Comparing 2 `Integer` objects with `==` or `!=` in Java.
- Comparing sets instead of counts.
- Looping only over the keys of the first register.
- Printing the first differing roll in input order instead of the smallest.
- Comparing position by position, as if the order mattered.
- In Java, calling `ca.get(x).equals(...)` when `x` is missing from `ca`, which throws a `NullPointerException`.

Related problems: `boxed-score-equals` in S3 shows the same Integer cache trap on a leaderboard, and in this chapter `grid-point-key-lookup` and `duplicate-segments-count` move on to the next trap, keys made of several numbers.

Interview follow-ups:

- **What if the roll numbers were at most 10^6?** Then a plain `int` array of differences works, with no map, no boxing and no hashing at all.
- **What if memory is tight and you may change the input?** Sort both arrays and walk them together, as the C reference does: O(1) extra space beyond the input.
- **What if you must print every differing roll?** Collect every key with `diff != 0` and sort them.
- **Why does `Integer a = 127, b = 127; a == b` print `true`, but with 128 print `false`?** The cache covers -128..127. The upper end can be raised with a JVM flag, which is exactly why you must never rely on it.
- **Does the same trap exist with `Long`?** Yes. `Long.valueOf` caches -128..127 too.
- **What if the entries arrive 1 by 1, and the warden wants to know after every entry whether the registers agree so far?** Keep the difference map and 1 more number: how many keys are not 0 right now. Each entry changes 1 key, so it can only move that number by 1. The registers agree exactly when it is 0. Each update is O(1) expected.

**Revision card:** 1 map `diff`: +1 per token, -1 per plate; answer = smallest key with `diff != 0`, else `YES`. In Java, compare `int` values or use `equals`; `Integer == Integer` is true only inside the cache, -128..127.

**When 2 numbers come out of a Java collection, they are objects first and numbers second: unbox them before you compare, and test with counts above 127.**
