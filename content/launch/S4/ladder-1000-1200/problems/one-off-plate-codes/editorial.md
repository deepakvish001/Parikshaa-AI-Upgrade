## Problem

**Given `n` codes, each exactly `L` symbols long, count the pairs `i < j` whose codes differ in exactly 1 place. Equal codes differ in 0 places and do not count.**

```
Input:
5 3
KA1
KA7
KB7
MA7
KA1

Output:
4
```

`KA7` differs from the first `KA1` only in place 3, and from the second `KA1` in the same way: 2 pairs. `KA7` and `KB7` differ only in place 2. `KA7` and `MA7` differ only in place 1. The 2 copies of `KA1` are equal, so they are not a pair we want. Every other pair, like `KA1` and `KB7`, differs in 2 places. The answer is 4.

## Understand The Problem

Let's not jump to code. Let's first be precise about "differ in exactly 1 place".

2 codes `x` and `y` of the same length `L` are compared **place by place**: place 1 with place 1, place 2 with place 2, and so on. Count the places where the symbols are different. We want pairs where that count is **exactly 1**. Not 0 (equal codes), not 2 or more.

Some things follow from this:

- **Order matters inside a code.** `MH12` and `MH21` have the same symbols, but places 3 and 4 both differ, so they are 2 places apart.
- **Equal codes are on the list, and they are not 1-off pairs.** But they still matter: if `KA1` appears twice and `KA7` once, `KA7` makes a 1-off pair with **each** copy. Pairs are about list positions `i < j`, not about distinct codes.
- **Being 1-off is not "transitive".** `AAA` and `AAB` are 1-off, `AAB` and `ABB` are 1-off, but `AAA` and `ABB` are 2 places apart. So we cannot just group codes into families and count pairs inside each family; we will need something more careful.

The shape of the solution, before we know it:

```
read codes -> for every pair i < j: count differing places -> if exactly 1, count it -> print
```

### Questions about the input

- How many codes? **Up to 10^5.**
- How long? **Up to 10 places,** and `n · L ≤ 5 · 10^5`, so with 10 places there are at most 5 · 10^4 codes.
- Which symbols? **36 of them:** `A` to `Z` and `0` to `9`.
- Can codes repeat? **Yes,** and the tests use that a lot.
- Do all codes have the same length? **Yes, exactly `L`.** So place `q` of one code always lines up with place `q` of another; there is no shifting, no padding and no question of where a code starts.

### Questions about the output

- How big can the answer be? With `L = 1`, any 2 different codes differ in exactly 1 place. With 10^5 codes spread over 36 symbols, that is about `C(10^5, 2) · 35 / 36`, roughly **4.9 · 10^9**. That passes `2^31 - 1`, so the count needs 64 bits.
- Can it be 0? **Yes,** for example when all codes are equal, or when every pair differs in at least 2 places.

> **Note:** "Exactly 1" problems often hide an "at least 1" or "at most 1" problem that is easier, plus a correction. Here, "match everywhere except maybe 1 place" is easy to count, and the correction is the pairs that match everywhere.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `KA1 KA7 KB7 MA7 KA1` (L = 3) → 4.

**Why this example?** It has 1-off pairs at every one of the 3 places, and a duplicate (`KA1` twice). It shows both that a duplicate must not count as a pair and that each copy still pairs with other codes.

**Example 2:** `AB AB AB AC` (L = 2) → 3.

**Why this example?** 3 equal codes make 3 equal pairs, which we must not count, and `AC` makes a 1-off pair with each of them. It is the cleanest test of the correction we will need.

**Example 3:** `DL01 DL10 DL11 UP01` (L = 4) → 2.

**Why this example?** It has codes that **look** close but are 2 places apart: `DL01` and `DL10` (places 3 and 4), `DL01` and `UP01` (places 1 and 2). Only `DL11` is 1-off from 2 others.

Let's start from index 0 on Example 1, the plain way: compare every pair place by place. There are `5 · 4 / 2 = 10` pairs.

- `KA1`–`KA7`: places differ only at 3. **1-off.**
- `KA1`–`KB7`: places 2 and 3. 2 places.
- `KA1`–`MA7`: places 1 and 3. 2 places.
- `KA1`–`KA1`: no place. 0 places.
- `KA7`–`KB7`: place 2. **1-off.**
- `KA7`–`MA7`: place 1. **1-off.**
- `KA7`–`KA1`: place 3. **1-off.**
- `KB7`–`MA7`: places 1 and 2. 2 places.
- `KB7`–`KA1`: places 2 and 3. 2 places.
- `MA7`–`KA1`: places 1 and 3. 2 places.

4 pairs, as expected.

Observations:

- **Comparing 1 pair costs at most `L` steps,** but there are about `n^2 / 2` pairs.
- **A 1-off pair has 1 special place:** the place where they differ. Everywhere else they are equal.
- **If we covered that special place, the 2 codes would look the same.** `KA1` and `KA7` with place 3 covered are both `KA*`.
- **For a fixed place `p`, "equal after covering `p`" is an exact-match question,** and exact matches are what maps count well.

### Brute force

```
ans = 0
for i = 1 to n:
    for j = i + 1 to n:
        diff = number of places q with c[i][q] != c[j][q]
        if diff == 1: ans = ans + 1
print ans
```

This is clearly correct: it is the statement as 2 loops and a count.

How slow is it? There are `n · (n - 1) / 2` pairs. For `n = 10^5` that is about **5 · 10^9** pairs, and each costs at least 1 comparison, up to `L`. Even if we stop a pair as soon as we see its second difference, the C++ version of this loop takes more than 7 seconds on our 10^5-code tests, over 7 times the limit. On small tests it is the checker, our `brute.py`.

> **Note:** When pairs are "almost equal", try to describe "almost equal" as "exactly equal after some change", and list the few changes. Then each code produces a few **keys**, and 2 codes are close exactly when they share a key. Counting shared keys is a map job, and it never looks at pairs one by one.

### Optimal

Let's cover 1 place with a star. For a code `c` and a place `p`, let `cover(c, p)` be `c` with place `p` replaced by `*`. For example `cover(KA1, 3) = KA*` and `cover(KA1, 1) = *A1`.

Now look at a pair of codes `x`, `y` and ask: for how many places `p` is `cover(x, p) = cover(y, p)`?

- If `x` and `y` differ in **exactly 1** place `d`: covering `d` hides the only difference, so `cover(x, d) = cover(y, d)`. Covering any other place leaves `d` visible, so they still differ. **Exactly 1 place `p` makes them match.**
- If `x` and `y` differ in **2 or more** places: covering 1 place leaves at least 1 difference visible. **No place makes them match.**
- If `x` and `y` are **equal**: covering any place leaves them equal. **All `L` places make them match.**

So if we count, for every place `p`, the pairs that match after covering `p`, and add these up over all `p`, we get:

```
total = (number of 1-off pairs) · 1 + (number of equal pairs) · L
```

Rearranged:

```
answer = total - L · (number of equal pairs)
```

Both parts are "count pairs with equal keys". For a fixed `p`, put `cover(c, p)` for every code into a map from key to count; a key seen `g` times gives `g · (g - 1) / 2` pairs. Do that for each of the `L` places. Then do it once more with the codes themselves, to count equal pairs.

Let's run it on Example 1, `KA1 KA7 KB7 MA7 KA1`, `L = 3`.

**Cover place 1:** `*A1 *A7 *B7 *A7 *A1`. Counts: `*A1` 2, `*A7` 2, `*B7` 1. Pairs: 1 + 1 = **2**.

**Cover place 2:** `K*1 K*7 K*7 M*7 K*1`. Counts: `K*1` 2, `K*7` 2, `M*7` 1. Pairs: 1 + 1 = **2**.

**Cover place 3:** `KA* KA* KB* MA* KA*`. Counts: `KA*` 3, `KB*` 1, `MA*` 1. Pairs: 3 = **3**.

`total = 2 + 2 + 3 = 7`.

**Equal codes:** `KA1` 2, `KA7` 1, `KB7` 1, `MA7` 1. Equal pairs: **1**.

`answer = 7 - 3 · 1 = 4`. That matches the hand count.

Let's see where the 7 came from, pair by pair, to trust the formula. The 4 real 1-off pairs each matched at exactly 1 place: `KA7`–`MA7` at place 1, `KA7`–`KB7` at place 2, and the 2 pairs `KA7`–`KA1` at place 3. That is 4 of the 7. The other 3 matches are the pair `KA1`–`KA1`, which matched at all 3 places: in `*A1`, in `K*1` and in `KA*`. 4 + 3 = 7. Subtracting `L · 1 = 3` removes exactly those.

Example 2, `AB AB AB AC`, `L = 2`:

- Cover place 1: `*B *B *B *C`: `*B` 3 → 3 pairs.
- Cover place 2: `A* A* A* A*`: 4 → 6 pairs.
- `total = 9`. Equal codes: `AB` 3 → 3 pairs. `answer = 9 - 2 · 3 = 3`.

The 3 pairs of `AB` copies were counted twice each (once per place), 6 of the 9. The other 3 are the real 1-off pairs `AB`–`AC`.

Example 3, `DL01 DL10 DL11 UP01`, `L = 4`, has no duplicates, so the correction is 0 and the covers alone must give 2:

- Cover place 1: `*L01 *L10 *L11 *P01`: all different, 0 pairs.
- Cover place 2: `D*01 D*10 D*11 U*01`: all different, 0 pairs.
- Cover place 3: `DL*1 DL*0 DL*1 UP*1`: `DL*1` twice (from `DL01` and `DL11`), 1 pair.
- Cover place 4: `DL0* DL1* DL1* UP0*`: `DL1*` twice (from `DL10` and `DL11`), 1 pair.

`total = 2`, no equal codes, answer 2. Notice that `DL01` and `UP01` never meet: they differ at places 1 and 2, and every cover leaves one of those visible.

**Why is it correct?** By the 3 cases above, every 1-off pair adds exactly 1 to `total`, every equal pair adds exactly `L`, and every other pair adds 0. So `total - L · (equal pairs)` is exactly the number of 1-off pairs.

Now the tempting wrong turns.

The first is to stop at `total`. It is a lovely, short program: for each place, cover it, count matching pairs, add. On Example 3 there are no duplicates and it prints 2, the right answer. On Example 1 it prints 7. **But this gives the wrong answer!** Equal codes match under every cover. The lesson: when you count something through a key, ask which pairs share **more than 1** key. Those are counted more than once.

The second wrong turn is to notice the duplicates and subtract them **once**: `total - (equal pairs)`. It feels like the natural fix, "remove the equal pairs". On Example 2 it gives `9 - 3 = 6`. The equal pairs were not counted once; they were counted `L` times, once per covered place. The fix must remove all `L` copies. A quick check that catches this: a list with only equal codes, like `AB AB AB AB`. The answer must be 0, and `total` is `L · 6`.

The third wrong turn is the type. For `L = 1`, every pair of different codes counts, about 4.9 · 10^9 for 10^5 codes. An `int` total wraps around. Even the line `k * (k - 1) / 2` overflows in `int` when `k` is near 10^5, because `k * (k - 1)` is about 10^10 before the division. In Java write `(long) k * (k - 1) / 2`, with the cast on the first factor, which is the `(long) a * b` placement item of the 10 common mistakes of S4.

There is one more tempting idea, and it is worth seeing why it fails. "Put codes that are 1 apart into the same group, then count pairs inside each group." The trouble is that being 1 apart does not chain: `AAA`–`AAB` and `AAB`–`ABB` are 1-off, so a grouping would put all 3 together, and then count `AAA`–`ABB` as well, which is 2 places apart. The covered keys avoid this because each key is a group of its own **for 1 place only**: `AA*` holds `AAA` and `AAB`, `A*B` holds `AAB` and `ABB`, and no key holds both `AAA` and `ABB`. A code belongs to `L` groups at once, one per covered place, and pairs are only counted inside a group.

The fourth wrong turn is the slow one, the pair loop. It is correct and short, and on the large tests it runs more than 7 seconds.

**What does each key cost?** Building `cover(c, p)` copies `L` symbols, and we do it for `L` places and `n` codes: `n · L^2` symbol copies, at most `5 · 10^5 · 10 = 5 · 10^6`. Then each key goes into a map: with a hash map that is `O(L)` expected per key, with a tree map `O(L log n)`. Either way it is a few million steps, far below the 5 · 10^9 of the brute force.

There is a neat way to make keys cheap in C++: turn each code into a number. With 36 symbols plus the `*`, write the code in base 37: `KA1` becomes `K · 37^2 + A · 37 + 1`, with `A = 0, ..., Z = 25, 0 = 26, ..., 9 = 35` and `* = 36`. A code of 10 places is below `37^10`, about 4.8 · 10^15, which fits in a `long long`. Then each place `p` gives a list of `n` numbers, and **sorting** the list puts equal keys next to each other: a run of `g` equal numbers gives `g · (g - 1) / 2` pairs. No hashing at all, so there is nothing for a test to attack, and sorting `long long` numbers is very fast. Our C++ reference does this; the C reference sorts the covered strings directly.

Why is the base-37 number a safe key, with no 2 different covered codes sharing a number? Because it is just the code written as digits in base 37, and every digit is between 0 and 36. 2 numbers written in the same base with the same number of digits are equal only when every digit is equal, exactly like 2 decimal numbers. So this is not a hash that can collide; it is a different spelling of the same string. That is also why we need 37 digit values and not 36: the `*` must be a digit that no real symbol uses, or `KA*` could collide with a real code.

**C++: base-37 keys and sorting.**

```cpp
long long total = 0;
vector<long long> keys(n);
for (int p = 0; p < L; p++) {
    for (int i = 0; i < n; i++) {
        long long k = 0;
        for (int q = 0; q < L; q++) k = k * 37 + (q == p ? 36 : sym(codes[i][q]));
        keys[i] = k;
    }
    total += equalPairs(keys);
}
for (int i = 0; i < n; i++) {
    long long k = 0;
    for (int q = 0; q < L; q++) k = k * 37 + sym(codes[i][q]);
    keys[i] = k;
}
long long ans = total - (long long)L * equalPairs(keys);
cout << ans << "\n";
```

Here `sym` maps `A..Z` to 0..25 and `0..9` to 26..35, and `equalPairs` sorts the list and adds `g · (g - 1) / 2` for each run of `g` equal values. The cast `(long long)L * ...` is not needed for correctness here, since `equalPairs` already returns a `long long`, but it is the safe habit.

**Java: covered strings in a `HashMap<String, Integer>`.**

```java
long total = 0;
for (int p = 0; p < L; p++) {
    HashMap<String, Integer> cnt = new HashMap<>();
    for (String c : codes) {
        char[] k = c.toCharArray();
        k[p] = '*';
        cnt.merge(new String(k), 1, Integer::sum);
    }
    for (int k : cnt.values()) total += (long) k * (k - 1) / 2;
}
HashMap<String, Integer> same = new HashMap<>();
for (String c : codes) same.merge(c, 1, Integer::sum);
long eqpairs = 0;
for (int k : same.values()) eqpairs += (long) k * (k - 1) / 2;
System.out.println(total - (long) L * eqpairs);
```

`String.hashCode` is a fixed formula, so a test could choose many codes with the same hash. Java's `HashMap` handles that: when one bucket gets long, it turns into a small tree ordered by `compareTo`, which `String` has, so lookups stay `O(log n)`. Each count `k` fits in an `int`, but `k * (k - 1)` does not always, hence the `(long)` cast on the first factor.

## Writing The Solution

If the covering idea and the correction are clear, the code is 2 loops. Sanity checks first:

- Does each key cover exactly 1 place, and do you build keys for all `L` places?
- Are pairs counted as `g · (g - 1) / 2` for a key seen `g` times, in 64 bits?
- Are equal codes subtracted `L` times, not once?
- Is the map or the sorting safe against chosen codes?
- With `L = 1`, does the program print "pairs of different codes"? (Cover place 1: all keys are `*`, total `C(n, 2)`; subtract the equal pairs once, since `L = 1`.)

[[code-tabs]]

Python, Java and JavaScript count covered strings in a hash map. C++ turns each covered code into a base-37 number and sorts; C sorts the covered strings with `qsort` and `memcmp`. All of them subtract `L` times the pairs of equal codes at the end.

## Testing / Reflection

Let's run the code on Example 1 and watch the 3 covers and the correction.

[[visual:plate-dry-run]]

Covering place 1 gives 2 matching pairs, place 2 gives 2, place 3 gives 3. The total 7 includes the pair of equal `KA1` codes 3 times; subtracting `3 · 1` leaves 4.

**Time complexity:** `O(n · L^2)` to build the keys, plus `O(n · L)` map operations (expected `O(1)` each with hashing, or `O(L log n)` per place with sorting). For `n · L = 5 · 10^5` and `L = 10` that is about 5 · 10^6 symbol steps, against 5 · 10^9 pair checks for the brute force.

**Space complexity:** `O(n · L)` for the keys of 1 place at a time.

A quick sanity check on the largest answer: with `L = 1` and 10^5 codes spread over 36 symbols, each symbol appears about 2,778 times. All pairs: `C(100000, 2) = 4999950000`. Pairs of equal codes: about `36 · C(2778, 2)`, about 1.4 · 10^8. The answer is the difference, about 4.86 · 10^9, more than twice `2^31 - 1`. That is why the 32-bit Java solution fails on that test.

Interesting observations:

- **"Exactly 1 difference" = "equal after covering 1 place", minus the fully equal pairs.** The covered keys turn a closeness question into exact matches.
- **Each pair is counted once per key it shares.** Write down how many keys each kind of pair shares (1-off: 1, equal: `L`, far: 0) and the correction follows.
- **Duplicates are the whole difficulty.** Without them, the sum over covers is already the answer.
- **Codes can become numbers.** Base 37 with `*` as the 37th symbol turns string keys into `long long` keys, which sort fast and cannot be hash-attacked.
- **Overflow hides inside `k * (k - 1)`,** not only in the total.

A note on building tests for this problem. Random codes are almost never 1 apart: with 36 symbols and `L = 5`, 2 random codes agree on a given place with chance 1/36, so being 1-off is very rare, and a random test would have an answer near 0 that a wrong program could also print. So our generator has a "near" mode: it picks a few base codes and makes every code a base with 0, 1 or 2 places changed. That gives many 1-off pairs, many 2-off pairs and some equal codes, the mix where all the wrong turns show up. The "dups" mode adds exact copies on top, and the "twins" mode uses only 2 symbols, so codes are close by nature. Only the tests with `L = 1` rely on plain random codes, because there every pair of different codes counts.

How we tested it:

- The brute force, comparing every pair, checked every small test.
- Samples and edge tests with duplicates catch the "no subtraction" and "subtract once" ideas.
- An edge test of 4 equal codes must print 0.
- A chain `AAA AAB ABB` checks that closeness is not treated as transitive.
- Tests with `L = 1` and 10^5 codes give about 4.9 · 10^9 and catch 32-bit totals.
- Tests with 10^5 codes make the pair loop run more than 7 seconds, over 7 times its limit.

Common mistakes:

- Summing the covered matches and forgetting the equal codes (the key-signature pattern of the S4 hashing patterns chapter, with the double count left in).
- Subtracting the equal pairs once instead of `L` times.
- Treating "1-off" as transitive and counting pairs inside groups of "similar" codes.
- An `int` total, or `k * (k - 1) / 2` computed in `int`: the overflow and `(long) a * b` placement items of the 10 common mistakes of S4.
- `unordered_map<string, int>` with the default hash where a test can choose the strings: the anti-hash item, from the hashing pitfalls chapter.

Related problems in this ladder: `letter-block-swaps` (a signature of a word, compared for equality), `same-slope-saplings` (pairs with equal keys, 1 key per item), and `fair-turns-stretches` (pairs of equal prefix balances).

Interview follow-ups:

- **What if 2 codes may differ in at most 2 places?** Covering 2 places gives `C(L, 2)` keys per code. Pairs at distance 1 share `L - 1` of them, equal pairs share all `C(L, 2)`, and distance-2 pairs share exactly 1. Count matches and solve for each kind, the same inclusion-exclusion idea with more cases.
- **What if the codes have different lengths and a 1-off pair may also be "1 symbol inserted"?** Then the keys are "the code with 1 symbol deleted", and 2 codes are 1 insertion apart when the shorter one equals a deletion of the longer. This is the classic spelling-suggestion trick.
- **What if you must list the pairs, not count them?** Group codes by key for each place; within a group, every pair of different codes is a 1-off pair. The output itself can be about 5 · 10^9 lines, so in practice you would print only the groups.
- **What if the camera can also swap 2 neighbouring symbols, so `MH12` and `MH21` should count?** Add, for every code, the keys made by swapping each neighbouring pair, and count shared keys with care for codes that are their own swap (like `MH11`). The method is the same: list the small changes, make a key for each.
- **What if `L` is 1,000 and `n` is small?** Building `n · L` keys of length `L` costs `n · L^2`. Use a rolling hash of the code, and change 1 symbol's contribution to get each covered hash in `O(1)`, giving `O(n · L)`.

**Revision card:** for each place `p`, key = code with `*` at `p`; sum `g · (g - 1) / 2` over equal keys for every `p`; equal codes match at all `L` places, so subtract `L · (equal pairs)`; 64-bit, and cast before `k * (k - 1)`.

**To count pairs that are almost equal, make a few keys per item so that "almost equal" becomes "share a key", then count every kind of pair by how many keys it shares and subtract what was counted too often.**
