## Problem

**Given a prize word `t`, the tiles of `n` children of team A and of `m` children of team B, count the pairs (a child from A, a child from B) whose tiles put together are exactly the tiles of `t`.**

```
Input:
3 4
mela
em
la
e
al
la
mla
me

Output:
4
```

The A child `em` needs exactly 1 `a` and 1 `l` more: the B children `al` and `la` both fit, so 2 pairs. The A child `la` needs `e` and `m`: only `me` fits, 1 pair. The A child `e` needs `a`, `l` and `m`: only `mla` fits, 1 pair. In all `2 + 1 + 1 = 4`.

## Understand The Problem

This is a timed checkpoint problem, so the statement does not tell you which tool to use. Before any tool, let's be exact about what "win together" means, because every wrong solution of this problem comes from a loose reading of it.

A pair wins when the **multiset** of their tiles equals the multiset of `t`. Three things follow from that word:

- **Order does not matter.** `em` and `me` are the same tiles. So is `al` and `la`.
- **Counts matter.** `t = naan` has 2 `a` and 2 `n`. The tiles `nn` and `nn` have the right letters and the right total length, 4, but they hold 4 `n` and 0 `a`. They do not win.
- **Nothing may be left over, and nothing may be missing.** `em` with `lla` has 1 `l` too many. `e` with `la` is missing the `m`.

Here is Sample 1 as a table. For every child we write how many of each letter of `t` they hold.

| child | a | e | l | m |
|---|---|---|---|---|
| t = mela | 1 | 1 | 1 | 1 |
| A: em | 0 | 1 | 0 | 1 |
| A: la | 1 | 0 | 1 | 0 |
| A: e | 0 | 1 | 0 | 0 |
| B: al | 1 | 0 | 1 | 0 |
| B: la | 1 | 0 | 1 | 0 |
| B: mla | 1 | 0 | 1 | 1 |
| B: me | 0 | 1 | 0 | 1 |

A pair wins when its 2 rows add up to the row of `t` in every column. `em` + `al` gives `1 1 1 1`. So does `em` + `la`. `em` + `me` gives `0 2 0 2`, which is not `t`.

> **Note:** Read the statement as "the counts of the 2 children add up to the counts of `t`, letter by letter". Once it is written as an equation on counts, both the brute force and the fast solution fall out of it.

The shape of the solution, before we know it:

```
read n, m, t and the n + m tile strings -> turn tiles into letter counts -> count the winning pairs -> print 1 number
```

### Questions about the input

- How many children? **Up to `10^5` in each team.** So there can be `10^5 · 10^5 = 10^10` pairs.
- How long are the strings? **The word up to `10^5` letters; all tile strings together at most `5 · 10^5` letters.**
- Which letters? **Only `a` to `z`.** So a child's tiles are fully described by 26 counts.
- Can 2 children hold the same tiles? **Yes.** They are still 2 children, and both count.
- Can a child hold a letter that `t` does not have? **Yes.** Such a child can never win, because nothing can cancel a tile.
- Can a child hold the whole word? **Yes.** Then the partner would need 0 tiles, and every child holds at least 1, so that child never wins.

**How many different signatures can there be?** At most 1 per child, so at most `10^5` per team, and usually far fewer, because short words over a few letters repeat a lot. Each signature has at most 26 letters and 26 counts. So the map stays small, and building a key is cheap compared with reading the input. The 26-letter alphabet is what makes the key short: the key's length depends on the alphabet, not on how long the word is.

### Questions about the output

- What is printed? **1 integer, the number of winning pairs.**
- Can it be 0? **Yes.**
- How big can it be? With `t = ab`, every A child holding `a` and every B child holding `b`, all `10^10` pairs win. `10^10` is far above `2,147,483,647`, the largest `int`. **The count needs 64 bits:** `long long` in C++, `long` in Java.

## Coming Up With The Solution

The chapter is a review of hashing, sorting and binary search, and this statement hides which tool it wants. Let's read the clues first.

- **"The order of the tiles does not matter"** and **"as many times as it appears"** → a child is not a string, it is a bag of letter counts. Bags of letters that must be "equal" are the home of a **signature**: 1 canonical key per bag, the same for every order.
- **"Print how many pairs"**, with up to `10^5` children per side → we must count pairs without visiting them. Counting pairs whose 2 parts must fit together is the **complement** pattern: for each left part, ask "what must the right part be?" and look that up in a **count map**.
- **"Each pair of children counts on its own"** → keep a count per signature, not a set.
- **"Up to `10^5` in each team"** → `10^10` pairs, 64-bit.

So the plan is "signature + complement + count map". Sorting could replace the map, and we will see that later. Let's check the idea by hand on some examples first.

**Example 1:** Sample 1, `t = mela`, A = `em la e`, B = `al la mla me` → `4`.

**Why this example?** Every A child has a different partner group: 2 B children with the same signature (`al` and `la`), and 2 B children alone in their group. It also has a pair that looks close but fails, `em` + `me`.

**Example 2:** Sample 2, `t = naan`, A = `nn na a`, B = `aa nn na nan` → `3`.

**Why this example?** The word has repeated letters. `nn` + `nn` has the same letters as `t` and the same length, but the wrong counts. A solution that checks only "which letters" and "how many tiles in all" counts it and prints 4.

**Example 3:** Sample 3, `t = ab`, A = `a a b`, B = `b b a ab` → `5`.

**Why this example?** It has equal children on both sides: 2 A children `a` and 2 B children `b` give `2 · 2 = 4` pairs. A solution that removes repeated strings sees 1 `a` and 1 `b` and prints 2. And the B child `ab` holds the whole word, so it never pairs.

**Example 4:** `t = ac`, A = `b`, B = `b` → `0`.

**Why this example?** `b` + `b` has 2 tiles, like `ac`, and the letter codes add up the same: `98 + 98 = 196 = 97 + 99`. Any "signature" built from sums is fooled here. A real signature must keep every letter count.

Let's answer Example 1 by hand, from the first A child.

- A child 1, `em`. `t` minus `em` leaves `a` and `l`. Which B children hold exactly `a` and `l`? `al` yes, `la` yes, `mla` no (an extra `m`), `me` no. **2 pairs.**
- A child 2, `la`. `t` minus `la` leaves `e` and `m`. Only `me`. **1 pair, 3 in all.**
- A child 3, `e`. `t` minus `e` leaves `a`, `l`, `m`. Only `mla`. **1 pair, 4 in all.**

Observations from the hand run:

- **For a fixed A child, the partner is fully decided.** It must hold exactly "`t` minus the A child", letter by letter. There is no choice.
- **So for each A child, the answer is a count:** how many B children hold that exact bag. That is a lookup, not a search, if the B children are grouped by their bag.
- **Grouping needs a key that ignores order but keeps counts.** `al` and `la` must land in 1 group; `nn` and `na` must not.
- **An A child can be hopeless.** If it holds a letter `t` lacks, or more of a letter than `t` has, "`t` minus the child" has a negative count. Its count of partners is 0.

**A wrong turn first.** A first idea for a key is "the set of letters plus the length": `nn` becomes `({n}, 2)`. For `t = naan`, the A child `nn` needs "2 tiles from the letters of `naan`", and the learner looks for B children with 2 tiles whose letters are in `{a, n}`. On Example 2 that accepts `aa`, `nn` and `na` for the A child `nn`. **But this gives the wrong answer!** Only `aa` fits. The key forgot how many of each letter there are. **Lesson: a key for "same tiles" must keep the count of every letter. Sets throw counts away.**

**A second wrong turn.** The next idea is a cheap number: the sum of the letter codes, plus the length. It is fast and fits in 1 `long long`. On Example 4 it says `b` + `b` matches `ac`, since both have 2 tiles with sum 196. **But this gives the wrong answer!** The answer is 0. A sum mixes letters together, and different bags of letters can share a sum. **Lesson: a signature must be exact, so 2 bags get the same key only when they are the same bag. Write the 26 counts themselves into the key.**

### Brute force

The plain way follows the statement: try every pair.

```
want = letter counts of t
answer = 0
for each A child a:
    for each B child b:
        if counts(a) + counts(b) == want for all 26 letters:
            answer += 1
print answer
```

Count the letters of every child once before the loops, so each pair costs 26 additions and comparisons. It is clearly correct: it checks the definition of "win together" on every pair, and it counts equal children separately because it loops over children, not over different strings.

How slow is it? With `n = m = 10^5` there are `10^10` pairs, and each pair costs 26 steps: about `2.6 · 10^11` simple steps. Even at `10^9` steps per second that is minutes against a 1 second limit. Our C++ version of it runs for more than 10 seconds on the large tests. It is a fine checker for small tests.

Where is the waste? For a fixed A child, the partner bag is fixed. The inner loop scans all `m` B children to find the ones holding that 1 bag, and it does that scan again for every A child, even for A children that need the same bag.

### Optimal

Group team B once, by signature, and let every A child ask a single question.

**Step 1: a signature.** For a bag of tiles, write each letter that occurs, in `a..z` order, followed by its count. `al` and `la` both become `a1l1`. `nan` becomes `a1n2`. `mla` becomes `a1l1m1`. Two bags get the same signature exactly when they hold the same counts, because the signature is just the 26 counts written out (zeros skipped). Its length is at most 26 letters plus their counts, so building it costs O(26) once the counts are known.

**Step 2: count team B.** Make a hash map `group` from signature to the number of B children holding it. For Sample 1: `group = {a1l1: 2, a1l1m1: 1, e1m1: 1}`.

**Step 3: each A child asks once.** Compute `need[ch] = count_t[ch] - count_a[ch]` for the 26 letters. If any `need[ch]` is negative, the child holds a tile `t` cannot use, and it has 0 partners. Otherwise build the signature of `need` and add `group[signature(need)]` (0 if missing) to the answer.

Let's walk Sample 1 with the map:

| A child | need | signature | group[signature] | answer |
|---|---|---|---|---|
| em | a, l | a1l1 | 2 | 2 |
| la | e, m | e1m1 | 1 | 3 |
| e | a, l, m | a1l1m1 | 1 | 4 |

And Sample 2, `t = naan` (`a2n2`). The B map is `{a2: 1, n2: 1, a1n1: 1, a1n2: 1}`.

- `nn`: need `a2n0`, signature `a2`. Found 1.
- `na`: need `a1n1`, signature `a1n1`. Found 1.
- `a`: need `a1n2`, signature `a1n2`. Found 1.

Total 3. The B child `nn` is in the map as `n2`, but no A child needs `n2`, so the false pair `nn` + `nn` is never counted.

And Sample 3, `t = ab`. The B map is `{b1: 2, a1: 1, a1b1: 1}`. Each of the 2 `a` children needs `b1` and finds 2: 4 pairs. The `b` child needs `a1` and finds 1. Total 5. The `ab` entry is never asked for, because the only child who could need it would have to hold 0 tiles.

**Why is it correct?** A pair (a, b) wins exactly when `count_a + count_b = count_t` in every letter, which is the same as `count_b = count_t - count_a` in every letter. So for a fixed `a`, the winning `b` are exactly the B children whose counts equal `need`. The map counts B children by their counts (through the exact signature), so `group[signature(need)]` is exactly the number of winning partners of `a`. Adding this over all A children counts every winning pair once, from its A side. If some `need[ch] < 0`, no B child can have a negative count, so 0 is right.

**A variant that multiplies.** Instead of looping over children of team A, we can also group team A: make a second map from signature to the number of A children, and loop over its keys. For a key `s` with `x` A children whose need has signature `s'` held by `y` B children, all `x · y` pairs win, so we add `x · y`. On Sample 3 the A map is `{a1: 2, b1: 1}`: the key `a1` needs `b1`, which 2 B children hold, so it adds `2 · 2 = 4`, and `b1` adds `1 · 1 = 1`. The result is the same 5, and the work drops when many A children are equal. One care point: in C++ and Java, `x · y` must be computed in 64 bits. `x` and `y` can both be `10^5`, and `int x * int y` overflows before it is stored into a `long`. Write `(long long) x * y` in C++ and `(long) x * y` in Java.

**What does the hand run say about duplicates?** Nothing special is needed. 2 A children with the same tiles each ask the map, and each adds the full count. 2 B children with the same tiles both raise the same map count. So `x` equal A children and `y` matching B children add `x · y`, as the statement wants.

**C++.**

```cpp
array<int, 26> tcount = countTiles(t);
unordered_map<string, long long> group;
for (const string& b : teamB) group[signatureOf(countTiles(b))]++;
long long ans = 0;
for (const string& a : teamA) {
    array<int, 26> acount = countTiles(a), need{};
    bool ok = true;
    for (int ch = 0; ch < 26; ch++) {
        need[ch] = tcount[ch] - acount[ch];
        if (need[ch] < 0) ok = false;
    }
    if (ok) {
        auto it = group.find(signatureOf(need));
        if (it != group.end()) ans += it->second;
    }
}
```

`group.find` is used for the lookup, not `group[...]`. Reading with `group[key]` would insert an empty entry for every missing key, which still gives the right count but grows the map for nothing.

**Java.**

```java
int[] tcount = countTiles(t);
HashMap<String, Integer> group = new HashMap<>();
for (String b : teamB) group.merge(signatureOf(countTiles(b)), 1, Integer::sum);
long ans = 0;
for (String a : teamA) {
    int[] acount = countTiles(a), need = new int[26];
    boolean ok = true;
    for (int ch = 0; ch < 26; ch++) {
        need[ch] = tcount[ch] - acount[ch];
        if (need[ch] < 0) ok = false;
    }
    if (ok) ans += group.getOrDefault(signatureOf(need), 0);
}
```

The map values are `Integer`, at most `10^5` each, so they fit. Only the total needs `long`. `ans += group.getOrDefault(...)` widens the `int` to `long` before adding, so nothing wraps.

**Another way, with sorting instead of a map.** Store the 26 counts of every B child as an array, sort the `m` arrays, and for each A child find how many arrays equal `need` with 2 binary searches: the first position whose array is `≥ need` and the first position whose array is `> need`. The count is the difference. Each binary search uses the closed template:

```
lo = 0, hi = m - 1, first = m
while lo <= hi:
    mid = lo + (hi - lo) / 2
    if B[mid] >= need: first = mid, hi = mid - 1
    else: lo = mid + 1
```

This costs O(m log m · 26) for the sort and O(log m · 26) per A child, a little slower than the map but with no hashing at all. Our C solution does exactly this, because C has no built-in hash map.

**Complexity boxes.** The brute force is O(n · m · 26). The map version reads every letter once, O(total letters), and does O(26) work per child for counts and signatures, so O(total letters + 26 · (n + m)). We cannot do better than reading the input.

## Writing The Solution

If the equation `count_b = count_t - count_a` is clear, the code is short. Sanity checks first:

- Does the signature keep the **count** of each letter, not only which letters occur?
- Are the letters written in a fixed order (`a` to `z`), so `al` and `la` give the same key?
- Is the map a **count** per signature, so equal B children add up?
- Is an A child with a negative `need` skipped (0 partners), and never looked up?
- Is the answer a 64-bit integer?
- Is a missing key treated as 0, without crashing?

**About the input size.** The largest tests have `2 · 10^5` tile strings and about 650 KB of input. C++ uses `ios::sync_with_stdio(false)` with `cin.tie(nullptr)`, and Java uses the small `In` class instead of `Scanner`. Reading the words is most of the work.

**About the signature format.** The key `a1l1` writes a letter before each count, so it cannot be misread: without the letters, the counts `1 11` and `11 1` would both print as `111`. Keeping the letter in front of each count, and skipping zeros, makes the key short and exact. Another exact key is the 26 counts joined with commas; it is longer but just as correct.

**Test it against the brute force.** A small script that makes random inputs with up to 10 children per team and a word of up to 6 letters, runs both programs and stops at the first difference, finds the "set of letters" bug and the deduplication bug within a few tries. It will not find the `int` overflow, because small inputs have small counts. That needs a test with `10^5` children on both sides that all match, which is why the hidden tests have one.

**What overflow looks like.** In the test with `10^5` A children holding `a` and `10^5` B children holding `b`, the answer is 10000000000. A Java solution with an `int` total prints 1410065408 instead: the true value minus `2 · 2^32`. Nothing crashes and nothing warns. The count only goes wrong once it passes `2^31 - 1`, so small tests never show it; the question "how large can the answer be?" belongs on the checklist of every counting problem.

[[code-tabs]]

The Python, C++, Java and JavaScript versions follow the same 2 loops: build the B map, then let each A child look up its need. In Python, `b.count(ch)` over the distinct letters of a short word is a fast way to get the counts. The C version sorts the 26-count arrays and uses 2 closed binary searches per A child instead of a map. JavaScript stores numbers as 64-bit floats, which hold every whole number up to about `9 · 10^15` exactly, so `10^10` pairs are counted without error.

## Testing / Reflection

Let's run the code on Sample 1. We watch team B fill the map, and then each A child ask the map once.

[[visual:tile-pairs-dry-run]]

The map gets `a1l1` twice, then `a1l1m1` and `e1m1` once each. The A children find 2, 1 and 1 partners, and the total is 4.

**Time complexity:** O(total letters + 26 · (n + m)), plus the hashing of keys of at most 52 characters. For `2 · 10^5` children and `5 · 10^5` letters that is a few million steps, against about `2.6 · 10^11` for the brute force.

**Space complexity:** O(m) map entries, each with a key of at most 52 characters (O(m · 26) in the sorted-array version).

Interesting observations:

- **A pair problem became a lookup problem.** Fixing 1 side decides the other side completely. That is the same move as "for each value `x`, look up `target - x`", only here the "number" is a bag of 26 counts.
- **The key must be exact.** Sets lose counts, sums mix letters. Writing the counts themselves is the safe signature.
- **Count, do not deduplicate.** Children are people, not strings. A map from key to count keeps every child.
- **Hopeless children cost nothing.** A negative `need` skips the lookup.
- **Asymmetry is fine.** We put team B in the map and loop over team A. Swapping the roles gives the same answer.

How we tested it:

- The brute force checked every small test, including random words over 2 to 6 letters.
- Words with repeated letters (`naan`, `abab`) catch keys built from sets.
- Letter-sum traps (`ac` against `b` + `b`, and tests full of such pairs) catch sum signatures.
- Many equal children on both sides catch deduplication.
- `10^5` A children `a` and `10^5` B children `b` give `10^10` pairs and catch `int` counts.
- `10^5` children per side catch trying all pairs.

Common mistakes:

- Using the set of letters (and maybe the length) as the key.
- Using a sum or a product of letter codes as the key.
- Putting the tile strings in a set and losing equal children.
- Counting in `int`.
- Looking up an A child whose need has a negative count. In Python this just builds a wrong key; in other designs it can even match something.
- Comparing strings directly instead of their signatures, so `al` and `la` look different.

Related problems in this chapter: `least-frequent-badge` (a count map over plain values), `same-sweets-two-boxes` (2 lists with the same counts, the same "compare bags" question) and `crate-pairs-divisible-loads` (pairs that complete each other, this time by remainders).

Interview follow-ups:

- **What if the 2 children may come from the same team?** Put everyone in 1 map. Count `group[s] · group[need(s)]` over signatures, but take care of the pair of a signature with itself (`c · (c - 1) / 2`) and of counting each pair twice.
- **What if a pair may leave at most 1 tile of `t` unused?** For each A child, look up the full need and also the need with 1 letter removed, for each of the letters of `t` that remain: at most 27 lookups per child.
- **What if the alphabet is all of Unicode?** The key becomes a sorted list of (character, count) pairs, of length up to the number of different characters in the word.
- **What if `t` changes for every question?** Keep team B's map; each question is then O(n · 26) lookups, without rebuilding the map.
- **Can you avoid string keys?** Yes: a polynomial hash of the 26 counts in 64 bits, with care for collisions, or the sorted-array method with binary search.

**Revision card:** signature = letters with counts; map team B by signature; for each A child, need = count(t) - count(a); skip negatives; add the map count; 64-bit total.

**When a pair must add up to a fixed whole, fix 1 side, write down exactly what the other side must be, and count that in a map instead of searching for it.**
