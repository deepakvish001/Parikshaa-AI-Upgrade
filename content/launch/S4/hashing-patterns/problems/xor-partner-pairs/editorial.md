## Problem

**Given `n` badge codes `a[1..n]` and a key `x`, count the pairs `i < j` with `a[i] XOR a[j] = x`.**

```
Input:
6 5
1 4 2 7 1 3

Output:
3
```

The pairs that work are badges 1 and 2 (`1 XOR 4 = 5`), badges 2 and 5 (`4 XOR 1 = 5`) and badges 3 and 4 (`2 XOR 7 = 5`). No other pair gives 5, so the answer is 3.

## Understand The Problem

Let's not jump to code. This problem has 1 unusual tool, XOR, and 1 familiar task, counting pairs. If XOR feels shaky, the counting will feel shaky too, so let's first make XOR completely ordinary.

### What XOR does

XOR works on the **bits** of 2 numbers, 1 position at a time. At each position it writes 1 if the 2 bits are **different** and 0 if they are **the same**. In C++, Java, Python and JavaScript it is written `^`.

Take `2 XOR 7`. In binary, 2 is `010` and 7 is `111`:

```
  2 = 0 1 0
  7 = 1 1 1
XOR = 1 0 1   = 5
```

The first bits differ (0 and 1), so 1. The middle bits are both 1, so 0. The last bits differ, so 1. The result `101` is 5. That is why badges 3 and 4 open the lock in the example.

4 facts about XOR carry this whole problem. Check each on a small case if you like.

- **`v XOR v = 0`.** Every bit meets itself, so every bit is "the same".
- **`v XOR 0 = v`.** XOR with 0 changes nothing.
- **Order does not matter:** `p XOR q = q XOR p`, and brackets can move: `(p XOR q) XOR r = p XOR (q XOR r)`.
- **XOR undoes itself.** From the first 3 facts: `(p XOR q) XOR q = p XOR (q XOR q) = p XOR 0 = p`.

The last fact is the key to everything. Suppose `p XOR q = x`. XOR both sides with `p`: `p XOR p XOR q = p XOR x`, so `q = p XOR x`. And the other way round, if `q = p XOR x` then `p XOR q = x`. So:

**`p XOR q = x` exactly when `q = p XOR x`.**

For a fixed `p` there is **exactly 1** code that pairs with it: `p XOR x`. We will call it the **partner** of `p`. In the example with `x = 5`, the partner of 1 is `1 XOR 5 = 4`, the partner of 2 is `2 XOR 5 = 7`, and the partner of 3 is `3 XOR 5 = 6`. There is no 6 among the codes, so the badge with code 3 has nobody.

> **Note:** "XOR undoes itself" plays the same role here as "`T - v`" plays in the 2-sum problem. In 2-sum the partner of `v` is `T - v`. Here the partner of `v` is `v XOR x`. In both cases each value has exactly 1 partner, and that is what makes a map lookup possible.

### What we count

We count **pairs of positions** `i < j`. 2 badges can carry the same code, and each badge is its own position. With codes `1 4 2 7 1 3`, the code 1 sits at positions 1 and 5, so code 4 at position 2 pairs with both of them. That gives 2 pairs, not 1.

The special case is **`x = 0`**. Then the partner of `p` is `p XOR 0 = p` itself. So with `x = 0` the question becomes "how many pairs of badges carry **equal** codes?" A badge never pairs with itself, because the pair needs `i < j`.

The shape of the solution, before we know it:

```
read x and the codes -> for each badge: partner = code XOR x -> count earlier badges with the partner code -> add up
```

### Questions about the input

- How many badges? **From 1 to 2 · 10^5.** With 1 badge there is no pair, so the answer is 0.
- How big is a code? **From 0 to 2^30 - 1** (about 1.07 · 10^9). So a code fits in a 32-bit `int`, and so does any XOR of 2 codes: XOR never creates a bit that neither number had.
- Can `x` be 0? **Yes.** Then we count pairs of equal codes.
- Can codes repeat? **Yes,** and repeats are exactly what make large answers.
- Does the order of the badges matter? **No.** We count pairs of positions, and `a[i] XOR a[j]` is the same as `a[j] XOR a[i]`. Shuffling the badges gives the same answer. That freedom is what lets the C reference sort the codes first.

### Questions about the output

- How big can the answer be? With `x = 0` and all `2 · 10^5` codes equal, every pair counts: `200000 · 199999 / 2 = 19999900000`, about `2 · 10^10`. That is **far above `2^31 - 1`**, so the count must be 64-bit.
- Can the answer be 0? **Yes,** for example when `x` has a bit that no code has.
- Is the answer unique? **Yes,** it is a count.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `x = 5`, codes `1 4 2 7 1 3` → 3.

**Why this example?** Code 1 appears twice, so 1 badge with code 4 makes 2 pairs. Code 3 has no partner. And the 2 kinds of pairs, `1, 4` and `2, 7`, show that the partner is different for every code.

**Example 2:** `x = 0`, codes `3 3 8 3 8` → 4.

**Why this example?** With `x = 0` every code is its own partner. The 3 badges with code 3 make 3 pairs and the 2 badges with code 8 make 1 pair: 4 in total. This example is built to catch a solution that lets a badge pair with itself.

**Example 3:** `x = 8`, codes `1 2 3 4` → 0.

**Why this example?** 8 is `1000` in binary, and every code is below 8, so its 4th bit is 0. The XOR of 2 such codes also has a 0 there, so it can never be 8. No pair works, and we must print 0.

Let's start from index 0 on Example 1 and check pairs the plain way. Badge 1 (code 1) against the badges after it: `1 XOR 4 = 5` yes, `1 XOR 2 = 3`, `1 XOR 7 = 6`, `1 XOR 1 = 0`, `1 XOR 3 = 2`. 1 pair. Badge 2 (code 4): `4 XOR 2 = 6`, `4 XOR 7 = 3`, `4 XOR 1 = 5` yes, `4 XOR 3 = 7`. 1 pair. Badge 3 (code 2): `2 XOR 7 = 5` yes, `2 XOR 1 = 3`, `2 XOR 3 = 1`. 1 pair. Badge 4 (code 7): `7 XOR 1 = 6`, `7 XOR 3 = 4`. Badge 5 (code 1): `1 XOR 3 = 2`. Total 3.

We did 15 XORs to find 3 pairs. Almost all the work was checking pairs that had no chance. The partner fact says we never need to try them: for badge 2 with code 4, the only code that can work is `4 XOR 5 = 1`, so we only need to know **how many 1s came before**.

Observations:

- **Each code has exactly 1 partner code,** `code XOR x`. So "find all pairs" becomes "look up 1 value".
- **Counting earlier badges with a given code is a frequency map question,** answered in O(1) on average.
- **Repeats multiply.** 3 badges with code 1 and 2 with code 4 make `3 · 2 = 6` pairs when `x = 5`. The map handles this without special code.
- **`x = 0` turns the task into equal pairs,** and the order "count first, then add" keeps a badge from pairing with itself.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if (a[i] XOR a[j]) == x:
            pairs = pairs + 1
print pairs
```

This is clearly correct: every pair `i < j` is checked exactly once, with the exact condition from the statement.

How slow is it? It checks `n · (n - 1) / 2` pairs, about **2 · 10^10** for `n = 2 · 10^5`. Each check is 1 XOR and 1 comparison, so even in C++ that is far more than the 10^9 or so simple steps a second allows. Our tests have exactly this size, and the C++ version of this loop runs for many seconds against a 1 second limit. In Python it is a fine checker for small tests, and it is our `brute.py`.

> **Note:** The brute force here is not wrong, only slow. That is the most common reason for a TLE: a correct idea that does `n^2` work when `n` is 2 · 10^5. Before coding, multiply out the loop counts at the largest `n`.

### Optimal

Walk the badges from left to right with a map `cnt` from code to "how many badges so far carry it". For badge `j`:

1. Compute its partner code `need = a[j] XOR x`.
2. Every earlier badge with code `need` makes a pair with badge `j`, so add `cnt[need]` to the answer.
3. **Then** add badge `j` to the map: `cnt[a[j]] += 1`.

Each pair `(i, j)` is counted exactly once, when the loop is at its right end `j`.

Let's walk Example 1 (`x = 5`). `cnt` starts empty and `pairs = 0`.

- Badge 1, code 1: `need = 1 XOR 5 = 4`. `cnt[4] = 0`. `pairs = 0`. Now `cnt = {1: 1}`.
- Badge 2, code 4: `need = 4 XOR 5 = 1`. `cnt[1] = 1`. `pairs = 1`. Now `cnt = {1: 1, 4: 1}`.
- Badge 3, code 2: `need = 2 XOR 5 = 7`. `cnt[7] = 0`. `pairs = 1`. Now `cnt` also has `2: 1`.
- Badge 4, code 7: `need = 7 XOR 5 = 2`. `cnt[2] = 1`. `pairs = 2`. Now `cnt` also has `7: 1`.
- Badge 5, code 1: `need = 1 XOR 5 = 4`. `cnt[4] = 1`. `pairs = 3`. Now `cnt[1] = 2`.
- Badge 6, code 3: `need = 3 XOR 5 = 6`. `cnt[6] = 0`. `pairs = 3`.

We print 3, the same as the hand check, with 6 lookups instead of 15 XOR checks.

Now Example 2 (`x = 0`), where the partner is the code itself.

- Badge 1, code 3: `need = 3`. `cnt[3] = 0`. `pairs = 0`. Then `cnt[3] = 1`.
- Badge 2, code 3: `need = 3`. `cnt[3] = 1`. `pairs = 1`. Then `cnt[3] = 2`.
- Badge 3, code 8: `need = 8`. `cnt[8] = 0`. `pairs = 1`. Then `cnt[8] = 1`.
- Badge 4, code 3: `need = 3`. `cnt[3] = 2`. `pairs = 3`. Then `cnt[3] = 3`.
- Badge 5, code 8: `need = 8`. `cnt[8] = 1`. `pairs = 4`. Then `cnt[8] = 2`.

We print 4. Notice what the order of steps 2 and 3 did: when badge 2 looked for code 3, the map held only badge 1, not badge 2 itself. If we had added the badge first and then looked, badge 2 would have found itself, and every badge would add 1 fake pair.

There is a second way to see the same total, and it is a good self-check. Put the codes into **partner groups**: a code `v` and its partner `v XOR x` belong together, because the partner of `v XOR x` is `v XOR x XOR x = v` again. So partnership goes both ways, and every code sits in exactly 1 group of at most 2 different codes. If `x ≠ 0`, a group `{v, v XOR x}` contributes `cnt[v] · cnt[v XOR x]` pairs: every badge with the first code pairs with every badge with the second. If `x = 0`, every group is a single code, and it contributes `cnt[v] · (cnt[v] - 1) / 2` pairs, the pairs of equal codes. In Example 1 the groups are `{1, 4}` with `2 · 1 = 2` pairs, `{2, 7}` with `1 · 1 = 1` pair, and `{3, 6}` with `1 · 0 = 0` pairs: 3 in total. In Example 2 the groups are `{3}` with `3 · 2 / 2 = 3` pairs and `{8}` with `2 · 1 / 2 = 1` pair: 4 in total. Both match the walk.

This view also explains why the answer can be so large. With `x ≠ 0`, if half the badges carry `u` and half carry `u XOR x`, the answer is `(n / 2) · (n / 2)`, about 10^10 for `n = 2 · 10^5`. With `x = 0` and all codes equal it is `n · (n - 1) / 2`, about 2 · 10^10. Both are far beyond 32 bits, and our tests contain both shapes.

**Why not a count array?** The lesson said a plain array beats a map when the keys are small and dense. Here a code can be anything up to 2^30 - 1, so an array indexed by code would need about 1.07 · 10^9 boxes, 4 GB of `int`s. The map stores only the codes that actually appear, at most 2 · 10^5 of them. If the codes were below 2^16, the array would be the better choice; one of the interview follow-ups below comes back to that.

**Why is it correct?** Take any pair `i < j` with `a[i] XOR a[j] = x`. By the partner fact, `a[i] = a[j] XOR x`, which is `need` at step `j`. When the loop reaches `j`, badge `i` is already in the map under code `a[i]`, so it is inside `cnt[need]`, and the pair is counted. Badge `j` itself is not yet in the map, so it is never counted with itself. A pair with `a[i] XOR a[j] ≠ x` has `a[i] ≠ need`, so it is never counted. Every pair that works is counted once and nothing else is.

Now the tempting wrong turns.

The first wrong turn is **"count everything, then halve"**. It looks tidy: first build the full map of all codes, then for every badge add `cnt[a[i] XOR x]`, and divide by 2 at the end, because each pair was seen from both ends. On Example 1 it works. Badge 1 (code 1) looks for 4 and finds 1. Badge 2 (code 4) looks for 1 and finds 2. Badge 3 (code 2) looks for 7 and finds 1. Badge 4 (code 7) looks for 2 and finds 1. Badge 5 (code 1) looks for 4 and finds 1. Badge 6 (code 3) looks for 6 and finds 0. The total is 6, halved 3. Correct. Now Example 2 with `x = 0`: every badge looks for its own code, and the full map **includes the badge itself**. Badges with code 3 each find 3, badges with code 8 each find 2: `3 + 3 + 2 + 3 + 2 = 13`, halved (rounded down) 6. **But this gives the wrong answer!** The right answer is 4. The self-matches added 5 fake hits. The lesson: "halve at the end" is only safe when nothing can pair with itself. With `x = 0` that fails. Count-then-add avoids the problem for every `x` with no special case.

If you like the 2-pass version, it can be repaired: when `x = 0`, subtract `n` (each badge found itself once) before halving. The C reference does exactly this, because it counts with a sorted array instead of a map. But the 1-pass version needs no repair.

The second wrong turn is **a 32-bit answer**. Every code and every count in the map fits in an `int`, and the habit of using `int` everywhere is strong. But the number of pairs can be 19999900000. In Java an `int` wraps around silently and prints a wrong number; in C++ signed overflow is undefined behaviour. Use `long long` or `long` for `pairs`.

The third wrong turn is **the precedence of `^`**. In C, C++ and Java, `==` binds tighter than `^`. So `a[i] ^ a[j] == x` means `a[i] ^ (a[j] == x)`. In C++ that compiles and silently computes nonsense; in Java it does not compile, because you cannot XOR an `int` with a `boolean`. Always write `(a[i] ^ a[j]) == x`. In our map solution the XOR stands alone in `need = a[i] ^ x`, so the trap does not arise, but the brute force needs the brackets.

> **Note:** In C, C++ and Java, the bit operators `&`, `|` and `^` bind more loosely than `==`. Put brackets around every bit expression that is compared.

**C++: 1 pass with `unordered_map`.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int i = 0; i < n; i++) {
    long long need = a[i] ^ x;
    auto it = cnt.find(need);
    pairs += (it == cnt.end() ? 0 : it->second);
    cnt[a[i]]++;
}
cout << pairs << "\n";
```

We use `find` for the lookup instead of `cnt[need]`. Both give the right count, but `cnt[need]` inserts a new key with value 0 for every partner that does not exist. With 2 · 10^5 badges that could double the size of the map for nothing. `reserve` makes room up front, so the map does not rehash again and again while it grows.

**Java: the same with `HashMap<Integer, Integer>`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int i = 0; i < n; i++) {
    int need = a[i] ^ x;
    pairs += cnt.getOrDefault(need, 0);
    cnt.merge(a[i], 1, Integer::sum);
}
System.out.println(pairs);
```

`getOrDefault` returns 0 without inserting anything, and `merge(a[i], 1, Integer::sum)` means "put 1 if new, else add 1". Codes are below 2^30, so `int` is enough for them; only `pairs` needs `long`. Java boxes every key into an `Integer`, which is slower than C++, but 2 · 10^5 operations are still far inside the 2 second limit.

## Writing The Solution

Sanity checks before the full programs:

- Is the partner `a[i] XOR x`, computed before the lookup?
- Is the lookup done **before** the badge is added to the map?
- Is `pairs` 64-bit?
- Does `x = 0` count equal codes without self-pairs?
- In any comparison, is the XOR in brackets?

[[code-tabs]]

The Python, C++, Java and JavaScript programs do 1 pass with a map: look up the partner's count, add it, then count the badge. In JavaScript `^` works on 32-bit integers, which is exact for codes below 2^30, and the answer stays below 2^53, so a plain Number holds it. The C program has no map: it sorts the codes, finds the number of partners of every code with 2 binary searches, removes the `n` self-matches when `x = 0`, and halves the total.

Before you submit, run 4 tiny inputs by hand, because each one checks 1 line of the loop. A single badge must print 0: the map is empty when it looks. 2 equal codes with `x = 0` must print 1: the second badge finds the first, and nobody finds itself. The codes `0` and `5` with `x = 5` must print 1: 0 is a real code, and its partner is `0 XOR 5 = 5`, so a solution that treats 0 as "missing" fails here. And Example 3 must print 0: every lookup misses. If all 4 agree, the order of the steps and the partner formula are right.

## Testing / Reflection

Let's run the code on Example 1 and watch each badge look up its partner.

[[visual:xor-dry-run]]

Badge 2 finds the 1 earlier badge with code 1, badge 4 finds the badge with code 2, and badge 5 finds the badge with code 4. `pairs` grows 0, 1, 1, 2, 3, 3.

**Time complexity:** O(n) on average: 1 lookup and 1 update per badge. For `n = 2 · 10^5` that is about 4 · 10^5 map operations, against 2 · 10^10 XOR checks for the brute force. The sorting version in C is O(n log n).

**Space complexity:** O(n) for the map.

Interesting observations:

- **XOR undoes itself,** so `p XOR q = x` turns into `q = p XOR x`: 1 partner per code, found in O(1).
- **This is 2-sum with a different operation.** Any operation that can be undone, like `+` with `-` or XOR with XOR, gives the same "look up the partner" pattern.
- **`x = 0` is the self-partner case,** and count-then-add handles it without an `if`.
- **The answer grows like `n^2`,** so it needs 64 bits even though every code fits in 32.
- **A bit of `x` that no code has makes the answer 0,** because XOR cannot create bits.

How we tested it:

- The brute force, which checks every pair, checked every small test.
- Tests with `x = 0` and many repeated codes catch "count everything, then halve" without the self-match fix.
- Tests with up to 2 · 10^5 equal codes and `x = 0` give 19999900000 and catch a 32-bit answer.
- Tests with 2 · 10^5 badges make the brute force do 2 · 10^10 checks, so it runs out of time.
- Tests where `x` has a bit above every code give 0, and tests with codes near 2^30 check the full range.
- Tests where half the badges carry `u` and half carry `u XOR x` give about 10^10 pairs with `x ≠ 0`.

Common mistakes:

- Adding the badge to the map before looking up its partner, so with `x = 0` it pairs with itself.
- Building the full map first and halving without removing self-matches.
- Keeping the answer in an `int`.
- Writing `a ^ b == x` without brackets.
- In C++, using `cnt[need]` for lookups and filling the map with useless zero entries.
- Trying a count array: codes go up to 2^30, so the array would need about 10^9 boxes.

Related problems in this chapter: `tiffin-pair-earliest` (the same partner lookup with `T - v`), `sum-divisible-pairs-count` (the partner is a remainder), and `matching-jersey-pairs` (pairs of equal values, the `x = 0` case of this problem).

Interview follow-ups:

- **What if you must count pairs with `a[i] XOR a[j] ≤ x`, not equal?** There is no single partner any more. A binary trie of the codes, walked bit by bit from the top, counts them in O(30) per badge.
- **What if you want the largest XOR of any pair?** Again a binary trie: for each code, walk the trie choosing the opposite bit whenever it exists.
- **What if you count pairs with `a[i] + a[j] = x`?** Same pattern with partner `x - a[i]`: that is 2-sum.
- **What if pairs must also be at most `k` positions apart?** Keep the map for a sliding window of the last `k` badges, adding the new badge and removing the one that leaves.
- **What if the codes were below 2^16?** A count array of 65536 boxes beats a map, and the partner of a code is still below 2^16, because XOR does not create new bits.

**Revision card:** partner of `v` is `v XOR x` (XOR undoes itself); walk the codes, `pairs += cnt[v XOR x]`, then `cnt[v] += 1`; 64-bit answer; `x = 0` means equal codes; brackets around `^`; O(n).

**When each value has exactly 1 partner, do not search for it: compute it, look it up in a map of what came before, and only then add the current value.**
