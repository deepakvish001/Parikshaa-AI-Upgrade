## Problem

**Given a string `s` of `n` letters, each `a`, `b` or `c`, count the non-empty stretches of consecutive letters in which `a`, `b` and `c` appear the same number of times.**

```
Input:
8
bcacbaba

Output:
5
```

The tied stretches are events 1 to 3 (`bca`), 3 to 5 (`acb`), 4 to 6 (`cba`), 1 to 6 (`bcacba`) and 2 to 7 (`cacbab`). The first 3 have 1 win per house, the last 2 have 2 wins per house.

## Understand The Problem

Let's not jump to code. This looks like the "equal 0s and 1s" problems from the lesson, but with 3 kinds of letters instead of 2. The lesson's trick turned 2 counts into 1 number, `+1` and `-1`. With 3 counts, 1 number is not enough, and seeing why is most of the problem.

- **The string.** Letter `i` says which house won event `i`: `a` for Agni, `b` for Bhoomi, `c` for Chandra.
- **A stretch.** Events `l` to `r`, consecutive, at least 1 event.
- **Tied.** In the stretch, the number of `a` equals the number of `b` equals the number of `c`. So each house wins at least once, and the length is a multiple of 3.
- **The answer.** How many `(l, r)` pairs give a tied stretch. 2 stretches with the same letters at different places count as 2.

> **Note:** In an interview, ask what "different" means for substrings before you count them. "Count the substrings" can mean "count the positions" or "count the distinct strings". Here it is positions: `abcabc` has the stretch `abc` twice, and both count. Counting distinct strings is a much harder problem.

The shape of the solution, before we know it:

```
read n and s -> walk the letters with 3 running counts -> for each prefix, a key
-> add how many earlier prefixes had the same key -> print the 64-bit total
```

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5 letters.**
- Which letters? **Only `a`, `b` and `c`.** No spaces, no capitals.
- Can a house never win? **Yes.** Then nothing is tied and the answer is 0.
- Can the string be shorter than 3? **Yes.** With 1 or 2 letters the answer is 0.

### Questions about the output

- What is printed? **1 number, the count.** It can be 0.
- How big can it get? Take `abcabc...abc`. Its prefixes fall into 3 groups by their length divided by 3 with remainder 0, 1 or 2, and all prefixes in 1 group look alike in the way that matters here. Roughly `n² / 6` pairs of prefixes match. For `n = 2 · 10^5` that is `6666633333`, more than `2^31 - 1 = 2,147,483,647`. **The count needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's count a few strings by hand.

**Example 1:** `bcacbaba` → `5`.

**Why this example?** It has short tied stretches (length 3) and long ones (length 6), and they overlap: events 3 to 5 and 4 to 6 share 2 events, and 1 to 6 contains 3 shorter ties. It also has a tie that starts at the first event, which tests the empty prefix.

**Example 2:** `aabbcc` → `1`.

**Why this example?** No stretch of 3 holds all 3 houses, but the whole string does. A tie does not have to be made of small ties glued together.

**Example 3:** `ababab` → `0`.

**Why this example?** `a` and `b` balance again and again, but `c` never wins. A method that checks only "as many `a` as `b`" counts 9 stretches here. The answer is 0.

**Example 4:** `abcabc` → `5`.

**Why this example?** The same letters `abc` appear at events 1 to 3 and 4 to 6, and both count. So do `bca` (2 to 4) and `cab` (3 to 5), and the whole string. 5 in all.

Let's start from the first event and count Example 1 the plain way. For each start, extend the stretch and keep 3 counters.

- Start at event 1: `b` (0, 1, 0), `bc` (0, 1, 1), `bca` (1, 1, 1) **tied**, `bcac` (1, 1, 2), `bcacb` (1, 2, 2), `bcacba` (2, 2, 2) **tied**, `bcacbab` (2, 3, 2), `bcacbaba` (3, 3, 2). 2 ties.
- Start at event 2: `c`, `ca`, `cac`, `cacb`, `cacba`, `cacbab` with counts (2, 2, 2) **tied**, `cacbaba`. 1 tie.
- Start at event 3: `a`, `ac`, `acb` (1, 1, 1) **tied**, `acba`, `acbab`, `acbaba`. 1 tie.
- Start at event 4: `c`, `cb`, `cba` (1, 1, 1) **tied**, `cbab`, `cbaba`. 1 tie.
- Starts at events 5 to 8: `baba` and its pieces never contain a `c`. 0 ties.

Total `2 + 1 + 1 + 1 = 5`.

Now look at the counts at the 2 ends of a tie, using prefix counts. Let `ca`, `cb`, `cc` be the counts in the first `j` letters, with all 3 zero for the empty prefix `j = 0`.

| j | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| letter | - | b | c | a | c | b | a | b | a |
| (ca, cb, cc) | (0, 0, 0) | (0, 1, 0) | (0, 1, 1) | (1, 1, 1) | (1, 1, 2) | (1, 2, 2) | (2, 2, 2) | (2, 3, 2) | (3, 3, 2) |
| (ca - cb, cb - cc) | (0, 0) | (-1, 1) | (-1, 0) | (0, 0) | (0, -1) | (-1, 0) | (0, 0) | (-1, 1) | (0, 1) |

The tie at events 3 to 5 runs from prefix 2 to prefix 5. Prefix 2 has counts (0, 1, 1) and prefix 5 has (1, 2, 2): each count grew by exactly 1. And the last row is `(-1, 0)` at both. That is the pattern.

Observations:

- **A stretch is tied when all 3 counts grow by the same amount.** Events `l + 1` to `r` hold `ca[r] - ca[l]` letters `a`, and so on. Tied means `ca[r] - ca[l] = cb[r] - cb[l] = cc[r] - cc[l]`.
- **Equal growth means equal differences.** Move terms around: `ca[r] - cb[r] = ca[l] - cb[l]` and `cb[r] - cc[r] = cb[l] - cc[l]`. So the pair `(ca - cb, cb - cc)` is the same at both ends.
- **And the other way round.** If the pair is the same at prefixes `l < r`, then `a` and `b` grew equally, and `b` and `c` grew equally, so all 3 grew equally. Since the stretch is not empty, they grew by at least 1 each. So **every pair of prefixes with the same key is exactly 1 tied stretch.**
- **So the answer is "pairs of equal keys".** The same counting as in the lesson: for each prefix, add how many earlier prefixes had its key.

Check it on the table: key `(0, 0)` appears at prefixes 0, 3, 6: 3 pairs, the ties 1 to 3, 4 to 6 and 1 to 6. Key `(-1, 0)` at prefixes 2 and 5: 1 pair, the tie 3 to 5. Key `(-1, 1)` at prefixes 1 and 7: 1 pair, the tie 2 to 7. The others appear once. `3 + 1 + 1 = 5`.

**A wrong turn first.** The lesson turned "as many vowels as consonants" into 1 number: `+1` for one kind, `-1` for the other, and look for equal prefix values. Let's do the same with 1 difference: key `= ca - cb`. On Example 3, `ababab`, the prefix values are `0, 1, 0, 1, 0, 1, 0`. The value 0 appears 4 times and 1 appears 3 times, so we count `6 + 3 = 9`. **But this gives the wrong answer!** The answer is 0, because `c` never wins. The key `ca - cb` only says "as many `a` as `b`", and says nothing about `c`. **Lesson: a key must carry every condition. With `k` kinds of letters that must balance, you need `k - 1` differences; 1 number for 2 kinds, a pair for 3 kinds.**

**A second wrong turn.** Can we squeeze the pair into 1 number some other way? Try the sum: `(ca - cb) + (cb - cc) = ca - cc`. On Example 3 that is `ca - 0`, which grows 0, 1, 1, 2, 2, 3, 3: equal values at prefixes 1 and 2, then 3 and 4, then 5 and 6, so it counts 3. **But this gives the wrong answer!** Stretches like `b` (event 2) have equal `a` and `c` (both 0) but 1 `b`. The sum lost the information. **Lesson: combining 2 numbers into 1 is safe only when no 2 different pairs give the same result. A sum is not; a pair, or a careful packing, is.**

### Brute force

The plain way is what we did by hand:

```
ans = 0
for l = 1 .. n:
    a = b = c = 0
    for r = l .. n:
        add 1 to the counter of s[r]
        if a == b and b == c: ans += 1
print ans
```

It is clearly correct: it visits every non-empty stretch once, and the counters are the exact counts of that stretch. `ans` is 64-bit.

How slow is it? There are `n(n + 1) / 2` stretches. For `n = 2 · 10^5` that is about `2 · 10^10` steps. The C++ version takes about 25 seconds on our machine against a 1 second limit. We could skip lengths that are not a multiple of 3, but that only divides the work by 3, and `7 · 10^9` steps are still far too many. It is a fine checker for small tests.

Where is the waste? For a fixed end, we try every start, but the condition says exactly which key the start must have. If we can count prefixes by key, each end costs O(1).

### Optimal

Walk the letters once, keep the 3 counts, and keep a map from each key to the number of prefixes that had it.

**Step 1.** Put the empty prefix in the map: key `(0, 0)` seen once. It lets a tie start at the first event.

**Step 2.** For each letter, update its count, and compute the key `(ca - cb, cb - cc)`.

**Step 3.** Every earlier prefix with this key closes 1 tied stretch that ends here. So add the map's count for this key to the answer.

**Step 4.** Then add 1 to the map's count for this key: the current prefix is now an earlier prefix for the letters that follow.

**Step 5.** Print the answer.

The order of Steps 3 and 4 matters. Adding first and storing second means a prefix is never paired with itself, which would be an empty stretch.

**How do we use a pair as a key?** In Python a tuple `(d1, d2)` is a fine dictionary key. In C++ an `unordered_map` has no hash for `pair` out of the box, and in Java a boxed pair object is slow and needs `equals` and `hashCode`. The standard way out is to **pack** the pair into 1 `long`.

Both differences lie between `-n` and `n`. Let `W = 2n + 1` and `key = d1 · W + d2`. Is this one-to-one? Suppose 2 pairs give the same key: `d1 · W + d2 = e1 · W + e2`. Then `(d1 - e1) · W = e2 - d2`. The right side is between `-2n` and `2n`, smaller in size than `W`. A multiple of `W` that small must be 0, so `d1 = e1` and then `d2 = e2`. So different pairs always get different keys.

How big can a key be? About `n · W`, which is `2 · 10^5 · 4 · 10^5 = 8 · 10^10`. That is past `2^31 - 1`, so **the key is a `long long` (C++) or `long` (Java) too**, and so is `W`, so that `d1 · W` is computed in 64 bits.

Our reference code packs the key in Python as well, so all 3 languages run the same steps. In Example 1, `n = 8`, so `W = 17`.

| j | letter | (d1, d2) | key = d1 · 17 + d2 | earlier with this key | ans |
|---|---|---|---|---|---|
| 0 | - | (0, 0) | 0 | - | 0 |
| 1 | b | (-1, 1) | -16 | 0 | 0 |
| 2 | c | (-1, 0) | -17 | 0 | 0 |
| 3 | a | (0, 0) | 0 | 1 | 1 |
| 4 | c | (0, -1) | -1 | 0 | 1 |
| 5 | b | (-1, 0) | -17 | 1 | 2 |
| 6 | a | (0, 0) | 0 | 2 | 4 |
| 7 | b | (-1, 1) | -16 | 1 | 5 |
| 8 | a | (0, 1) | 1 | 0 | 5 |

At `j = 6` the key 0 has been seen at prefixes 0 and 3, so 2 ties end at event 6: events 1 to 6 and events 4 to 6. The answer is 5, as by hand.

Now Example 3, `ababab`. `W = 13`. The pairs go `(0, 0)`, `(1, 0)`, `(0, 1)`, `(1, 1)`, `(0, 2)`, `(1, 2)`, `(0, 3)`. Each `b` pushes `d2 = cb - cc` up by 1, and `cc` never catches up, so no pair repeats and the answer is 0. The second number of the pair is exactly what the 1-difference key threw away.

> **Note:** Negative keys are fine in a hash map. There is no need to shift the differences to make them non-negative, as you would for an array index. A map from `long` to `int` does not care about the sign.

**C++.**

```cpp
long long W = 2LL * n + 1;
unordered_map<long long, int> seen;
seen[0] = 1;
long long ca = 0, cb = 0, cc = 0, ans = 0;
for (int i = 0; i < n; i++) {
    if (s[i] == 'a') ca++;
    else if (s[i] == 'b') cb++;
    else cc++;
    long long key = (ca - cb) * W + (cb - cc);
    int before = 0;
    auto it = seen.find(key);
    if (it != seen.end()) before = it->second;
    ans += before;
    seen[key] = before + 1;
}
cout << ans << '\n';
```

`2LL * n` makes `W` a `long long` from the start. With `2 * n + 1` in `int` the value itself fits, but the product `(ca - cb) * W` would then depend on the types around it; making everything `long long` removes the doubt. A count of prefixes per key is at most `n + 1`, so `int` is enough for the map's values; only the sum `ans` needs 64 bits.

**Java.**

```java
long W = 2L * n + 1;
HashMap<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1);
long ca = 0, cb = 0, cc = 0, ans = 0;
for (int i = 0; i < n; i++) {
    char ch = s.charAt(i);
    if (ch == 'a') ca++;
    else if (ch == 'b') cb++;
    else cc++;
    long key = (ca - cb) * W + (cb - cc);
    int before = seen.getOrDefault(key, 0);
    ans += before;
    seen.put(key, before + 1);
}
System.out.println(ans);
```

`seen.put(0L, 1)` uses a `long` literal, because the keys are `Long`. `getOrDefault` returns 0 for a key not seen yet, which saves a `null` check. The counts `ca`, `cb`, `cc` are `long` so that `(ca - cb) * W` is a `long` product.

**Why is it correct?** We showed that 2 prefixes `l < r` have the same key exactly when events `l + 1` to `r` are tied. So the tied stretches are in one-to-one match with the pairs of prefixes that share a key. When we reach prefix `r`, the map holds, for each key, the number of prefixes `0..r - 1` with it. Adding that count for the key of `r` counts every pair `(l, r)` once, at its larger end. Over all `r`, every pair is counted exactly once.

**Complexity boxes.** The brute force is O(n²). What could be better? Sorting the letters would destroy the stretches. A binary search needs something monotone, and the keys are not. O(n) means 1 pass with O(1) work per letter, and a hash map gives exactly that on average. We cannot beat O(n), because every letter can change the answer and must be read.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Does the map start with key 0, the empty prefix, seen once?
- Is the key built from both differences, `ca - cb` and `cb - cc`?
- Is `W = 2n + 1` (not something smaller like 1000), and is it 64-bit?
- Is the count added **before** the current prefix is stored?
- Is `ans` 64-bit?
- In C++, is the lookup done with `find`, or is it fine that `seen[key]` creates a 0 entry? (Here it is fine, because we store this key right after anyway.)

**About the input size.** The string has at most 2 · 10^5 letters, about 200 KB. C++ reads it with `cin >> s` after `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`), whose `next()` returns the whole string as 1 token. The output is 1 number.

**About the hash map.** There are at most `n + 1` different keys. In C++, `seen.reserve(2 * n + 2)` avoids rehashing. In Java, `HashMap<Long, Integer>` boxes every key and value, but 4 · 10^5 operations still take well under 100 ms. An array indexed by the pair is not an option: the pair has about `(2n + 1)²` possible values, about 1.6 · 10^11.

**Test it against the brute force.** Before trusting the packing, run a stress test: a small script makes random strings of 1 to 12 letters, runs the fast solution and the brute force on each, and stops at the first difference. It finds a missing empty prefix or a 1-difference key within a few tries. It will **not** find a packing factor of 1000, because short strings keep both differences tiny. That bug needs a long run of 1 letter on purpose. Here is the smallest case for it: 1000 letters `c` and then 1 `a`. After them the counts are `(1, 0, 1000)`, the pair is `(1, -1000)`, and `1 · 1000 + (-1000) = 0`, the key of the empty prefix. So the packed solution counts 1 tie in a string that has none. The hidden tests contain this case, and strings with runs of up to 2000 equal letters.

[[code-tabs]]

The C++ and Java code match step by step: read, set `W`, start the map with key 0, 1 loop that updates a count, builds the key, adds, and stores, then print. The C version has no built-in map, so it uses a small open-addressing table: a hash of the key picks a slot, and a taken slot with another key moves on to the next one. JavaScript uses a `Map`. Its numbers are 64-bit floats, exact for whole numbers up to about 9 · 10^15; our keys stay below about 8 · 10^10 and the answer below about 7 · 10^9 in size, so plain numbers are safe.

## Testing / Reflection

Let's run the code on Sample 1. Watch the 3 counts, the packed key, and the map that counts how many prefixes had each key.

[[visual:three-houses-dry-run]]

The keys after the 8 events are -16, -17, 0, -1, -17, 0, -16, 1. Key 0 comes back twice and finds 1, then 2 earlier prefixes; keys -17 and -16 come back once each. `1 + 1 + 2 + 1 = 5`.

**Time complexity:** O(n): 1 pass, with an O(1) average map lookup and store per letter. For `n = 2 · 10^5` that is about `4 · 10^5` map operations, against about `2 · 10^10` steps for the brute force.

**Space complexity:** O(n) for the map, which holds at most `n + 1` keys.

Interesting observations:

- **Balance of `k` kinds needs `k - 1` differences.** 2 kinds (vowels and consonants, odd and even) need 1 number. 3 kinds need a pair. 26 letters all equal would need 25 numbers, and then a vector key, or a hash of it.
- **Equal growth is equal differences.** "All counts grew by the same amount" is the same as "every difference between counts stayed the same". This turns a condition on a stretch into a condition on its 2 ends.
- **A pair can be packed into 1 number safely.** `d1 · W + d2` with `W` larger than the range of `d2` is one-to-one. Too small a `W` makes 2 pairs share a key, and the bug shows only on long runs of 1 letter.
- **Tied stretches have length divisible by 3.** It follows from the key, so the code never has to check it.
- **The count can be huge.** About `n² / 6` for `abcabc...`. Counting problems over all pairs of prefixes need 64 bits by default.

How we tested it:

- The brute force, extending every start, checked every small test.
- A tie starting at the first event, in the samples and in the edge tests, catches a map without the empty prefix.
- Strings with only `a` and `b`, like `ababab`, catch a key of 1 difference.
- A string that starts with 1000 letters `c` and then an `a` makes the pair `(1, -1000)`, which packs to the same key as `(0, 0)` with a factor of 1000. Strings with long runs of 1 letter catch that too.
- `abcabc...` of length 2 · 10^5 has 6666633333 ties, which catches an `int` count.
- 2 · 10^5 letters catch the O(n²) search.

Common mistakes:

- A key of `ca - cb` only, or of `ca - cc` only.
- A key that adds or multiplies the 2 differences in a way that is not one-to-one.
- Packing with a factor smaller than `2n + 1`, or packing in 32-bit `int`, which overflows.
- Starting the map empty, which misses every tie that begins at the first event.
- Storing the current prefix before adding its count, which pairs a prefix with itself.
- Keeping the answer in `int`.

Related problems in this chapter: `equal-vowel-consonant-stretches` (the 2-kind version, with 1 number per prefix), `equal-odd-even-stretches` (the same 2-kind balance on numbers) and `longest-all-even-letters` (a 26-letter condition packed into a bitmask key).

Interview follow-ups:

- **What if you need the longest tied stretch instead of the count?** Store the first prefix index of each key, not a count, and take the largest `j - first[key]`.
- **What if there are 4 houses?** Use 3 differences, `(ca - cb, cb - cc, cc - cd)`, and pack them with the same idea: `((d1 · W) + d2) · W + d3`. With `n = 2 · 10^5` that is about `3 · 10^16`, still below `2^63`.
- **What if "tied" means Agni and Bhoomi equal, and Chandra any number?** Then 1 difference, `ca - cb`, is exactly right: it is the wrong turn above, used on purpose.
- **What if the counts must be in a ratio, like twice as many `a` as `b`?** Use `ca - 2 · cb` as the difference. Any linear condition on the growth becomes a condition on a linear key.
- **What if you must answer for many substrings of `s`, each a question "how many ties inside `s[l..r]`"?** That needs more than 1 map: offline methods such as sorting the questions, or Mo's algorithm. A good thing to mention, not to code in an interview.

**Revision card:** key `= (ca - cb, cb - cc)`, packed as `d1 · (2n + 1) + d2` in 64 bits; map key → count, starting with key 0 seen once; for each letter add `map[key]`, then increment it; O(n); 64-bit answer.

**When several counts must stay equal over a stretch, turn "they all grew the same" into "their differences did not change", and let the pair of differences be the key.**
