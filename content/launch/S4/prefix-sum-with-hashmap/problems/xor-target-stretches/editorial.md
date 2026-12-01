## Problem

**Given `n` bulb codes `a[1..n]` and a target code `x`, count the stretches `l ≤ r` whose XOR `a[l] ^ a[l + 1] ^ ... ^ a[r]` is exactly `x`.**

```
Input:
6 5
1 4 6 3 5 0

Output:
6
```

The 6 stretches that show 5 are bulbs 1 to 2 (`1 ^ 4 = 5`), 3 to 4 (`6 ^ 3 = 5`), 1 to 5, 5 to 5, 1 to 6 and 5 to 6. Bulb 6 has the code 0, so it can join any matching stretch that ends at bulb 5 and the stretch still shows 5.

## Understand The Problem

Let's not jump to code. The problem is short, but it hides 3 separate ideas: what XOR does, what a "stretch" is, and how big the answer can get. Let's take them one at a time.

**XOR, in 1 paragraph.** XOR works bit by bit. A bit of `p ^ q` is 1 when the 2 bits are different and 0 when they are the same. So `5 ^ 3`: `101 ^ 011 = 110`, which is 6. We need only 3 rules:

- `v ^ 0 = v`: XOR with 0 changes nothing.
- `v ^ v = 0`: a value XOR itself is 0. **XOR undoes itself.**
- The order does not matter: `p ^ q ^ s` can be grouped and reordered any way.

The second rule is the important one. With sums, you undo `+ v` with `- v`. With XOR, you undo `^ v` with `^ v` again. Keep this in mind; it is the whole trick.

**What is counted.** A stretch is a pair `(l, r)` with `1 ≤ l ≤ r ≤ n`. It has at least 1 bulb. Two stretches are different if their `l` or their `r` differ, even if they show the same code. So we count pairs of positions, not different codes.

The shape of the solution, before we know it:

```
read n, x and a[1..n] -> walk the bulbs once, keeping something small -> print 1 count
```

> **Note:** In an interview, say the 3 XOR rules out loud before you start. "XOR undoes itself" is the reason prefix XOR works the way prefix sums do, and the interviewer wants to hear that you know why, not only that it works.

### Questions about the input

- How many bulbs? **From 1 to 2 · 10^5.**
- How big is a code? **From 0 to 2^30 − 1.** No negative codes. A code can be 0.
- How big is `x`? **Also from 0 to 2^30 − 1.** It can be 0.
- Can codes repeat? **Yes,** any code can appear many times.
- Can the XOR of a stretch pass 2^30 − 1? **No.** XOR never makes a bit that is not in one of its inputs, so the XOR of codes below 2^30 stays below 2^30. A 32-bit `int` holds every prefix XOR safely.

### Questions about the output

- What is printed? **1 integer, the count.**
- Can it be 0? **Yes,** when no stretch shows `x`.
- How big can it get? There are `n(n + 1) / 2` stretches in all. For `n = 2 · 10^5` that is `20000100000`, about `2 · 10^10`. If every code is 0 and `x = 0`, every one of them matches. **That is more than 2^31 − 1 = 2147483647, so the count needs 64 bits:** `long long` in C++, `long` in Java.

Notice the 2 different sizes here: the XOR values are small (30 bits), but the count is large. It is easy to put both in the same type without thinking. The prefix XOR is safe in an `int`; the count is not.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few small cases by hand.

**Example 1:** Sample 1, `a = 1 4 6 3 5 0`, `x = 5` → `6`.

**Why this example?** It has matches of length 1 (bulb 5 alone), length 2 (bulbs 1 to 2 and 3 to 4) and longer ones, matches that start at bulb 1, and a 0 code at the end that extends 2 matches for free. It is small enough to check every stretch by hand.

**Example 2:** `a = 2 2 2 2`, `x = 0` → `4`.

**Why this example?** `x = 0` is the special target: a stretch shows 0 when its codes cancel out. Here the even-length stretches cancel: bulbs 1 to 2, 2 to 3, 3 to 4 and 1 to 4. It also has the same prefix value many times, which tests that we count every earlier copy, not just 1.

**Example 3:** `a = 1 2 8`, `x = 7` → `0`.

**Why this example?** No stretch matches. The 6 stretches show 1, 3, 11, 2, 10 and 8. The program must print 0, not nothing.

**Example 4:** `a = 1 2 3`, `x = 0` → `1`.

**Why this example?** None of the codes is 0, yet `1 ^ 2 ^ 3 = 0`: `01 ^ 10 = 11`, and `11 ^ 11 = 00`. A stretch can show 0 without any 0 inside it. Only the whole string matches.

Let's start from bulb 1 and count Example 1 by hand, the slow way. We fix the left end `l`, then move `r` to the right with a running XOR:

- `l = 1`: running XOR `1`, `1 ^ 4 = 5` ✓, `5 ^ 6 = 3`, `3 ^ 3 = 0`, `0 ^ 5 = 5` ✓, `5 ^ 0 = 5` ✓. That is 3 matches.
- `l = 2`: `4`, `4 ^ 6 = 2`, `2 ^ 3 = 1`, `1 ^ 5 = 4`, `4 ^ 0 = 4`. No match.
- `l = 3`: `6`, `6 ^ 3 = 5` ✓, `5 ^ 5 = 0`, `0 ^ 0 = 0`. 1 match.
- `l = 4`: `3`, `3 ^ 5 = 6`, `6 ^ 0 = 6`. No match.
- `l = 5`: `5` ✓, `5 ^ 0 = 5` ✓. 2 matches.
- `l = 6`: `0`. No match.

`3 + 0 + 1 + 0 + 2 + 0 = 6`. That matches the expected output.

Observations:

- **Codes are not sorted and not monotone.** A running XOR goes up and down with no pattern: 1, 5, 3, 0, 5, 5. So nothing like "stop when it gets too big" works.
- **A 0 code never changes the XOR.** Adding it to a matching stretch gives another match. So matches can come in runs.
- **The answer can be quadratic.** All codes 0 and `x = 0` makes every stretch match. Whatever we do, we must count matches in groups, never 1 by 1.
- **XOR undoes itself.** If we know the XOR of bulbs 1 to `r` and the XOR of bulbs 1 to `l - 1`, the bulbs 1 to `l - 1` appear in both and cancel. What is left is exactly bulbs `l` to `r`.

**A wrong turn first.** This chapter is about sliding windows' big brother, so a natural first try is a 2-pointer window: grow the right end, and shrink the left end "when the XOR is too big". On Example 1 with `x = 5`, the window `[1, 1]` shows 1, which is smaller than 5, so we grow to `[1, 2]`: 5, a match. Grow to `[1, 3]`: 3, smaller again, so we keep growing: `[1, 4]` shows 0, `[1, 5]` shows 5. **But this gives the wrong answer!** The window never shrinks, so it never sees `[3, 4]` or `[5, 5]`. XOR has no order: adding a bulb can make the value smaller or bigger, so "too big" means nothing and there is no rule for when to move the left end. **Lesson: a sliding window needs a value that only grows when the window grows. Sums of non-negative numbers have that; XOR does not. When the window rule breaks, think of prefixes.**

### Brute force

The hand count above is the brute force. Fix `l`, walk `r` from `l` to `n` with a running XOR, and count the matches.

```
ans = 0
for l = 1 .. n:
    cur = 0
    for r = l .. n:
        cur = cur ^ a[r]
        if cur == x: ans = ans + 1
print ans
```

It is clearly correct: every pair `(l, r)` is visited exactly once, and `cur` is exactly the XOR of bulbs `l` to `r` when it is checked. It uses `O(1)` extra memory.

How slow is it? The inner line runs once per stretch: `n(n + 1) / 2` times. For `n = 2 · 10^5` that is about `2 · 10^10` steps. Even at 1 step per nanosecond that is 20 seconds; our C++ version of this loop takes about 11 seconds on the largest tests, against a 1 second limit. It is a fine checker for small tests, and that is how we use it.

Where is the waste? For every new `l` we XOR the same bulbs again. The XOR of bulbs `l` to `r` is computed from scratch for every `l`, while almost all of the work is shared.

### Optimal

**Step 1: prefix XOR.** Let `P[0] = 0` and `P[i] = a[1] ^ a[2] ^ ... ^ a[i]`. Then for any stretch:

```
a[l] ^ ... ^ a[r] = P[r] ^ P[l - 1]
```

Why? `P[r]` is bulbs 1 to `r`. `P[l - 1]` is bulbs 1 to `l - 1`. XOR them: each of the bulbs 1 to `l - 1` appears twice and cancels to 0 (rule 2), and the bulbs `l` to `r` appear once. This is exactly like `pre[r] - pre[l - 1]` for sums, with `^` doing the job of `-`.

For Example 1 the prefixes are:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| a[i] | - | 1 | 4 | 6 | 3 | 5 | 0 |
| P[i] | 0 | 1 | 5 | 3 | 0 | 5 | 5 |

Check: bulbs 3 to 4 show `P[4] ^ P[2] = 0 ^ 5 = 5`. ✓

**Step 2: turn the condition around.** We want `P[r] ^ P[l - 1] = x`. XOR both sides with `P[r]`:

```
P[l - 1] = P[r] ^ x
```

So for a fixed right end `r`, the number of matching stretches that end at `r` is **the number of earlier indexes `j` in `0..r - 1` with `P[j] = P[r] ^ x`.** We do not need to know which `j`, only how many.

**Step 3: count with a hash map.** Walk `r` from 1 to `n`. Keep a map `seen` from a prefix value to how many times it has appeared among `P[0], ..., P[r - 1]`. At each `r`:

1. update `pre = pre ^ a[r]`, so `pre = P[r]`;
2. add `seen[pre ^ x]` to the answer (0 if missing);
3. then add 1 to `seen[pre]`, so that later right ends can use this prefix.

The map starts as `{0: 1}`: before any bulb, the prefix `P[0] = 0` has been seen once. That entry is what lets a stretch start at bulb 1 (`l - 1 = 0`).

Let's walk Example 1 with `x = 5`:

| r | a[r] | pre = P[r] | need = pre ^ 5 | seen[need] | ans | seen after storing pre |
|---|---|---|---|---|---|---|
| start | - | 0 | - | - | 0 | {0: 1} |
| 1 | 1 | 1 | 4 | 0 | 0 | {0: 1, 1: 1} |
| 2 | 4 | 5 | 0 | 1 | 1 | {0: 1, 1: 1, 5: 1} |
| 3 | 6 | 3 | 6 | 0 | 1 | {0: 1, 1: 1, 5: 1, 3: 1} |
| 4 | 3 | 0 | 5 | 1 | 2 | {0: 2, 1: 1, 5: 1, 3: 1} |
| 5 | 5 | 5 | 0 | 2 | 4 | {0: 2, 1: 1, 5: 2, 3: 1} |
| 6 | 0 | 5 | 0 | 2 | 6 | {0: 2, 1: 1, 5: 3, 3: 1} |

The answer is 6. Read each row back as stretches: at `r = 2` the 1 copy of 0 is `P[0]`, the stretch 1 to 2. At `r = 4` the copy of 5 is `P[2]`, the stretch 3 to 4. At `r = 5` the 2 copies of 0 are `P[0]` and `P[4]`: the stretches 1 to 5 and 5 to 5. At `r = 6` the same 2 copies give 1 to 6 and 5 to 6. Every match of the hand count is there, each counted once.

Now Example 2, `a = 2 2 2 2`, `x = 0`. Here `need = pre ^ 0 = pre`: we look for earlier prefixes equal to the current one. The prefixes go `0, 2, 0, 2, 0`. At `r = 1`, `pre = 2`, `seen[2] = 0`. At `r = 2`, `pre = 0`, `seen[0] = 1` (that is `P[0]`). At `r = 3`, `pre = 2`, `seen[2] = 1`. At `r = 4`, `pre = 0`, `seen[0] = 2` (`P[0]` and `P[2]`). Total `0 + 1 + 1 + 2 = 4`. ✓

> **Note:** The order inside the loop matters. Look up `pre ^ x` first, store `pre` after. If you store first, then for `x = 0` the lookup finds the copy you just stored, which stands for `l - 1 = r`, an empty stretch from `r + 1` to `r`. Each bulb would add 1 extra. On Example 2 that prints `4 + 4 = 8`.

**A second wrong turn.** Someone writes the loop but starts the map empty, "because nothing has been seen yet". On Example 1 the lookups at `r = 2`, `r = 5` and `r = 6` each lose the copy of 0 that stands for `P[0]`. The program prints 3. **But this gives the wrong answer!** The 3 lost stretches are exactly the ones that start at bulb 1. **Lesson: the empty prefix is a real prefix. For counting, the map starts as `{0: 1}`; every prefix-and-map problem in this chapter needs its own starting entry.**

**C++.**

```cpp
unordered_map<long long, long long> seen;
seen[0] = 1;                       // the empty prefix P[0]
long long pre = 0, ans = 0;
for (int i = 0; i < n; i++) {
    pre ^= a[i];
    auto it = seen.find(pre ^ x);  // earlier prefixes equal to pre ^ x
    if (it != seen.end()) ans += it->second;
    seen[pre]++;                   // store after the lookup
}
```

We use `find` and not `seen[pre ^ x]` for the lookup: in C++ `operator[]` inserts a 0 entry for every missing key, which makes the map grow with keys that are never real prefixes. It still gives the right answer, but it wastes memory and time.

**Java.**

```java
HashMap<Long, Integer> seen = new HashMap<>();
seen.put(0L, 1);                         // the empty prefix P[0]
long pre = 0, ans = 0;
for (int i = 0; i < n; i++) {
    pre ^= a[i];
    ans += seen.getOrDefault(pre ^ x, 0); // earlier prefixes equal to pre ^ x
    seen.merge(pre, 1, Integer::sum);     // store after the lookup
}
```

The counts inside the map fit in an `int` (at most `n + 1`), but `ans` is a sum of many of them and must be `long`. Note the key `0L`, not `0`: a `HashMap<Long, Integer>` will not find an `Integer` key 0, and `seen.put(0, 1)` does not even compile against `Long` keys.

**Why is it correct?** Every stretch `(l, r)` is counted at exactly 1 moment: when the loop is at `r` and the map holds `P[l - 1]` among `P[0..r - 1]`. It is counted only if `P[l - 1] = P[r] ^ x`, which is exactly "the stretch shows `x`". The map holds each earlier prefix exactly once (we store `P[r]` once, after its lookup), so no stretch is counted twice and none is missed.

Example 4 is worth a run too, because no code is 0 and still the answer is 1. `a = 1 2 3`, `x = 0`. The prefixes are `P = 0, 1, 3, 0`. At `r = 1`, `pre = 1` and `seen` has no 1. At `r = 2`, `pre = 3`, no 3 yet. At `r = 3`, `pre = 0`, and `seen[0] = 1`: that copy is `P[0]`, so the stretch 1 to 3 matches. Total 1. ✓ The match was found because 2 prefixes, `P[0]` and `P[3]`, have the same value. With `x = 0` that is the whole story: **a stretch shows 0 exactly when the prefix before it and the prefix at its end are equal.**

**Why counts and not lists?** The map could store, for each prefix value, the list of indexes where it appeared. That would also be correct, and it would let us print the stretches themselves. But the question asks only how many, and a list can hold up to `n + 1` indexes: walking it at every `r` brings back the `O(n^2)` time of the brute force on an input like all zeros. Storing only the count turns "walk all earlier copies" into "read 1 number". This is the general rule of the chapter: **store in the map exactly what the question needs about the earlier prefixes, and no more.** For a count you store how many; for the longest stretch you store the first index; for the shortest you store the last index.

**A picture that helps.** Draw the prefixes `P[0], P[1], ..., P[n]` as a row of coloured beads, 1 colour per value. For `x = 0`, a matching stretch is a pair of beads with the same colour, and the answer is the number of same-colour pairs. For any other `x`, every colour `c` has a partner colour `c ^ x`, and a match is a bead followed later by a bead of the partner colour. The map is a tally of the colours seen so far.

**Complexity boxes.** The brute force is `O(n^2)`. What could be better? `O(n log n)` would mean sorting, and sorting can work: sort the pairs `(P[j], j)`, then for each `r` binary search the block of value `P[r] ^ x` with index below `r`. That is what our C solution does, since C has no built-in hash map. `O(n)` means 1 pass with `O(1)` work per bulb, which a hash map gives on average. We cannot beat `O(n)`, because we must read every code.

## Writing The Solution

If the table above is clear, the code is short. Sanity checks first:

- Does the map start as `{0: 1}`?
- Is the lookup `pre ^ x`, and does it come **before** storing `pre`?
- Is `ans` 64-bit, even though the prefixes fit in 32 bits?
- In C++, is the lookup a `find`, so that no fake keys are inserted?
- In Java, is the starting key `0L`, matching `HashMap<Long, Integer>`?
- Is the input read fast? 2 · 10^5 numbers need `ios::sync_with_stdio(false)` in C++ and a `BufferedReader` in Java.

**Hash map speed.** With 2 · 10^5 bulbs the map holds at most 2 · 10^5 + 1 keys. `unordered_map` with `reserve(2 * n + 2)` avoids rehashing while it grows; Java's `HashMap` is given a starting size for the same reason. Both run in well under 0.2 seconds on our largest tests.

**Test it against the brute force.** A stress test is the fastest way to trust a prefix-and-map solution: generate random arrays with `n` up to 10 and codes in 0 to 7 (small codes, so that matches happen often), run both programs, and stop at the first difference. Such a loop finds the "map starts empty" bug at once, and the "store before lookup" bug as soon as it generates `x = 0`. It will not find an `int` count, because small inputs have small counts. That needs a large test on purpose: all codes 0 and `x = 0`, whose answer is `n(n + 1) / 2`.

[[code-tabs]]

The C++ and Java code match step by step: read `n`, `x` and the codes, then 1 loop that updates `pre`, adds `seen[pre ^ x]` and stores `pre`. The Python code is the same loop with a `dict`. The C version sorts the `n + 1` pairs `(P[j], j)` and, for each `r`, counts the pairs with value `P[r] ^ x` and index below `r` with 2 binary searches: `O(n log n)`, still far under the limit. JavaScript's `^` works on 32-bit integers, which is safe here because every code is below 2^30; the count stays a normal `Number`, exact up to about 9 · 10^15.

## Testing / Reflection

Let's run the code on Sample 1. Watch the prefix XOR change at each bulb, the value it looks for, and the count grow.

[[visual:xor-stretches-dry-run]]

The prefix XOR goes 1, 5, 3, 0, 5, 5. The lookups find 0, 1, 0, 1, 2 and 2 earlier prefixes, so the count grows 0, 1, 1, 2, 4, 6, and the program prints 6.

**Time complexity:** `O(n)` on average: 1 pass, and each bulb does 1 lookup and 1 update in the hash map. For `n = 2 · 10^5` that is about `4 · 10^5` map operations, against about `2 · 10^10` steps for the brute force.

**Space complexity:** `O(n)` for the map, which holds at most `n + 1` different prefix values. Since codes are below 2^30, an array of size 2^30 is not an option, so a map (or sorting) is the right tool.

Interesting observations:

- **Prefix XOR is prefix sum with `^` instead of `+` and `-`.** It works because XOR undoes itself: `P[r] ^ P[l - 1]` cancels bulbs 1 to `l - 1` the way `pre[r] - pre[l - 1]` does.
- **"Count stretches with a property" becomes "count earlier prefixes with a value".** The map answers "how many earlier prefixes equal `P[r] ^ x`?" in `O(1)`.
- **The starting entry `{0: 1}` is the empty prefix.** Forget it and every stretch from bulb 1 is lost.
- **Lookup before store.** That order makes sure each stretch has at least 1 bulb.
- **Small values, big count.** The prefixes fit in 30 bits; the count needs 64.

How we tested it:

- The brute force, trying every stretch, checked every small test.
- Samples and many random tests have matches that start at bulb 1, which catches a map without `{0: 1}`.
- Tests with `x = 0` (all zeros, the same code everywhere, `1 2 3`) catch storing `pre` before the lookup.
- 2 · 10^5 zero codes with `x = 0` give `20000100000` matches, which catches an `int` count.
- Tests with `x = 2^30 - 1` and codes of 0 and 1 have the answer 0.
- 2 · 10^5 bulbs catch the `O(n^2)` walk.

Common mistakes:

- Starting the map empty instead of `{0: 1}`.
- Storing `pre` before looking up `pre ^ x`.
- Looking up `pre - x` or `x - pre`, copied from the sum version. With XOR the partner is `pre ^ x`.
- Keeping the count in a 32-bit `int`.
- In Java, `seen.put(0, 1)` with `Long` keys, or comparing boxed `Long` values with `==`.

Related problems in this chapter: `longest-zero-total-stretch` (the same prefix-and-map idea, but for the longest stretch, so the map keeps first indexes instead of counts), `stretches-divisible-by-k` (count, with the key `pre mod k`) and `longest-all-even-letters` (prefix XOR again, of 26 letter bits instead of codes).

Interview follow-ups:

- **What if we want the longest stretch with XOR `x`, not the count?** Keep the first index of each prefix value in the map instead of a count, start with `{0: -1}`, and take `r - first[pre ^ x]`.
- **What if codes are below 2^16?** Then the prefix values are below 2^16 too, and a plain array of 65536 counters replaces the map: faster and with no hashing.
- **What if we count stretches with XOR at most `x`?** Equality lookups no longer work. Store the prefixes in a binary trie and walk it bit by bit for each `r`: `O(n · 30)`.
- **What if codes can change between questions?** Prefix XOR then needs a structure that supports updates, such as a Fenwick tree over XOR, and counting becomes much harder; it is a different problem.
- **Why not sort and use 2 pointers?** Sorting the bulbs destroys the stretches; only sorting the prefix values, with their indexes, keeps the information, as the C solution does.

**Revision card:** prefix XOR `P[r] ^ P[l - 1]`; count earlier prefixes equal to `pre ^ x` with a map started as `{0: 1}`; look up, then store; 64-bit count; `O(n)`.

**A prefix trick works for any operation you can undo: with sums you subtract, with XOR you XOR again, and a hash map counts the partners.**
