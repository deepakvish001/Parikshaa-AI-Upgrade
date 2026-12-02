## Problem

**For each of `t` days, given the codes `a[1..n]`, print 2 numbers: seal 1, the XOR of the checksums `a[l] ^ ... ^ a[r]` of all `n(n + 1) / 2` stretches, and seal 2, the XOR of `a[i] ^ a[j]` over all pairs `i < j`.**

```
Input:
2
5
3 5 6 1 4
4
7 2 9 4

Output:
1 0
0 8
```

On day 1 seal 1 is `3 ^ 6 ^ 4 = 1` and seal 2 is 0. On day 2 seal 1 is 0 and seal 2 is `7 ^ 2 ^ 9 ^ 4 = 8`. Why only those codes survive is the whole problem.

## Understand The Problem

Let's not jump to code. Both seals are XORs of many numbers, and there are a lot of them: a day with `2 · 10^5` tiffins has about `2 · 10^10` stretches. So before anything else, let's look at what a big XOR really does.

- **A stretch** is places `l` to `r` with `1 ≤ l ≤ r ≤ n`. There are `n` stretches of length 1, `n - 1` of length 2, and so on, `n + (n - 1) + ... + 1 = n(n + 1) / 2` in all.
- **The checksum of a stretch** is the XOR of its codes.
- **Seal 1** XORs all these checksums together.
- **Seal 2** XORs `a[i] ^ a[j]` for every pair of places `i < j`. There are `n(n - 1) / 2` pairs.

Here is Sample 3 in full, `n = 3` with codes `1 2 4`:

| stretch | codes | checksum |
|---|---|---|
| 1..1 | 1 | 1 |
| 2..2 | 2 | 2 |
| 3..3 | 4 | 4 |
| 1..2 | 1, 2 | 3 |
| 2..3 | 2, 4 | 6 |
| 1..3 | 1, 2, 4 | 7 |

Seal 1 is `1 ^ 2 ^ 4 ^ 3 ^ 6 ^ 7`. Step by step: `1 ^ 2 = 3`, `3 ^ 4 = 7`, `7 ^ 3 = 4`, `4 ^ 6 = 2`, `2 ^ 7 = 5`. So seal 1 is 5. And `5 = 1 ^ 4`: the codes at places 1 and 3. The code 2 has vanished.

The pairs are `(1, 2)`, `(1, 3)`, `(2, 3)`, with values `1 ^ 2 = 3`, `1 ^ 4 = 5`, `2 ^ 4 = 6`. Seal 2 is `3 ^ 5 ^ 6 = 0`. Every code has vanished.

**The 2 facts about XOR that explain everything:**

- **XOR does not care about order or grouping.** `x ^ (y ^ z) = (x ^ y) ^ z` and `x ^ y = y ^ x`. So a big XOR of checksums is just a big XOR of codes, each code written as many times as it appears.
- **A code XORed with itself is 0.** `x ^ x = 0`. So 2 copies cancel, 3 copies leave 1, 4 copies cancel, and so on. **A code survives exactly when it appears an odd number of times.**

In Sample 3, code 2 is inside 4 stretches (2..2, 1..2, 2..3, 1..3), an even number, so it cancels. Codes 1 and 4 are inside 3 stretches each, an odd number, so they survive.

> **Note:** In an interview, ask "is the XOR over stretches or over subsets?" first. Stretches are contiguous; subsets are any choice of places. The counts are completely different, and so are the answers.

The shape of the solution, before we know it:

```
read t days -> for each day: for each place, count how often its code appears, keep it if the count is odd -> print 2 seals
```

### Questions about the input

- How many days? **From 1 to 10^4,** and the total number of tiffins over all days is at most `2 · 10^5`.
- How many tiffins in a day? **From 1 to 2 · 10^5.** 1 tiffin is allowed.
- How large is a code? **From 0 to `2^30 - 1`.** Codes can repeat.
- Are places numbered from 0 or 1? **From 1.** The counting formula below depends on this.
- Do equal codes at different places count separately? **Yes.** Each place is its own tiffin. Two equal codes that both survive cancel each other, so a day with codes `5 5 5` has seal 1 equal to `5 ^ 5 = 0`, from places 1 and 3.

### Questions about the output

- How many lines? **1 per day,** with 2 numbers.
- How large can a seal be? A XOR of numbers below `2^30` is also below `2^30`, so **at most `2^30 - 1`**, and an `int` holds it.
- Can a seal be 0? **Yes,** often. Seal 2 is 0 on every day with 1 tiffin.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few days by hand.

**Example 1:** Sample 1, day 1: `n = 5`, codes `3 5 6 1 4` → `1 0`.

**Why this example?** `n` is odd. 3 of the 5 codes survive seal 1 and none survive seal 2, so it shows both kinds of cancelling in 1 day.

**Example 2:** Sample 1, day 2: `n = 4`, codes `7 2 9 4` → `0 8`.

**Why this example?** `n` is even, and the picture flips: seal 1 is 0 and every code survives seal 2. A rule that works only for odd `n` fails here.

**Example 3:** Sample 3: `n = 3`, codes `1 2 4` → `5 0`.

**Why this example?** It is small enough to list all 6 stretches and all 3 pairs by hand, as we did above, so we can check any formula against the plain definition.

**Example 4:** Sample 2: `n = 1`, code `13` → `13 0`.

**Why this example?** The smallest day. The only stretch is the tiffin itself, and there is no pair at all, so seal 2 is the XOR of nothing, which is 0.

Now let's count, for Example 1, how many stretches contain each place. A stretch `l..r` contains place `i` when `l ≤ i ≤ r`. Let's start from place 1:

- Place 1: `l` must be 1, and `r` can be 1, 2, 3, 4 or 5. That is `1 · 5 = 5` stretches.
- Place 2: `l` can be 1 or 2, and `r` can be 2 to 5 (4 choices). `2 · 4 = 8`.
- Place 3: `l` from 1 to 3, `r` from 3 to 5. `3 · 3 = 9`.
- Place 4: `4 · 2 = 8`.
- Place 5: `5 · 1 = 5`.

| place `i` | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| code | 3 | 5 | 6 | 1 | 4 |
| stretches with it | 5 | 8 | 9 | 8 | 5 |
| odd? | yes | no | yes | no | yes |

The survivors are the codes 3, 6 and 4, and seal 1 is `3 ^ 6 ^ 4 = 1`. That matches.

For the pairs: place `i` is in a pair with each of the other `n - 1 = 4` places, so every code appears 4 times. 4 is even, so every code cancels, and seal 2 is 0. That matches too.

Observations:

- **Only the parity of each count matters.** We never need the checksums themselves, only how often each code is written.
- **Place `i` is in `i · (n - i + 1)` stretches.** There are `i` choices for the left end (`1..i`) and `n - i + 1` for the right end (`i..n`), and every pair of choices is 1 stretch.
- **Every code is in `n - 1` pairs.** Its partner is any of the other places.
- **The counts are symmetric.** Place `i` and place `n + 1 - i` have the same count, so the table reads the same from both ends.

**A wrong turn first.** In code, arrays start at 0, so the hand writes `for i in 0..n-1: if i * (n - i + 1) is odd: keep a[i]`. On Example 1 the counts become `0 · 6 = 0`, `1 · 5 = 5`, `2 · 4 = 8`, `3 · 3 = 9`, `4 · 2 = 8`: it keeps the codes at array positions 1 and 3, which are 5 and 1, and prints `5 ^ 1 = 4`. **But this gives the wrong answer!** Seal 1 is 1. The formula `i · (n - i + 1)` counts left ends `1..i`, so it needs `i` to be the 1-based place. With a 0-based index the count is `(i + 1) · (n - i)`. **Lesson: when a counting formula comes from "how many choices for `l` and for `r`", write down which numbering it assumes, and convert once.**

**A second wrong turn.** After Example 1, someone remembers "seal 1 is the XOR of the codes at odd places" and uses it always. On Example 2 that gives `7 ^ 9 = 14`. **But this gives the wrong answer!** Seal 1 is 0 there. With `n = 4`, the counts are `1 · 4 = 4`, `2 · 3 = 6`, `3 · 2 = 6`, `4 · 1 = 4`, all even. **Lesson: a pattern seen on 1 example is a guess. Derive when it holds; here it depends on whether `n` is odd.**

**A third wrong turn, in the count itself.** "Place `i` has `i` places up to it and `n - i` after it, so it is in `i · (n - i)` stretches." For Example 1 that gives `4, 6, 6, 4, 0`, all even, and seal 1 would be 0. **But this gives the wrong answer!** The right end `r` can also be `i` itself, so there are `n - i + 1` choices, not `n - i`. A quick check exposes it: with `n = 1`, the formula says the only tiffin is in `1 · 0 = 0` stretches, while it is plainly in 1. **Lesson: test every counting formula on the smallest case, where you can count by eye.**

### Brute force

The plain way follows the definition. For each left end `l`, run a XOR to the right, and fold each checksum into seal 1. For seal 2, XOR every pair.

```
s1 = 0
for l = 1..n:
    cur = 0
    for r = l..n:
        cur = cur ^ a[r]      (cur is the checksum of l..r)
        s1 = s1 ^ cur
s2 = 0
for i < j: s2 = s2 ^ (a[i] ^ a[j])
```

It is clearly correct: it visits every stretch and every pair once. It also needs about `n² / 2` steps for each seal. For `n = 2 · 10^5` that is about `2 · 10^10` steps, and the C++ version takes over 15 seconds on our largest test against a 1 second limit. It is a fine checker for small days.

Where is the waste? Each code is written into seal 1 about `n² / 6` times on average, and almost all of those copies cancel each other. We compute billions of checksums only to throw them away. Counting the copies directly is much cheaper than making them.

### Optimal

**Seal 1.** Code `a[i]` appears `i · (n - i + 1)` times. It stays in seal 1 exactly when that count is odd. A product is odd exactly when both factors are odd, so we need:

- `i` odd, and
- `n - i + 1` odd, that is, `n - i` even, that is, `n` and `i` have the same parity.

Put together: `i` odd and `n` odd. So:

- **If `n` is even, no code survives, and seal 1 is 0.**
- **If `n` is odd, seal 1 is the XOR of the codes at the odd places `1, 3, 5, ..., n`.**

Check: Example 1 (`n = 5`, odd) keeps places 1, 3, 5. Example 2 (`n = 4`, even) gives 0. Example 3 (`n = 3`) keeps places 1 and 3: `1 ^ 4 = 5`. Example 4 (`n = 1`) keeps place 1: 13. All correct.

**Seal 2.** Code `a[i]` appears in the pairs `n - 1` times, once for each partner. So:

- **If `n - 1` is odd (`n` even), every code survives: seal 2 is the XOR of all codes.**
- **If `n` is odd, every code cancels: seal 2 is 0.**

Check: Example 1 (`n = 5`) gives 0, Example 2 (`n = 4`) gives `7 ^ 2 ^ 9 ^ 4 = 8`, Example 3 gives 0, Example 4 gives 0. All correct.

Let's verify Example 2 against the definition once, to be sure. The 6 pairs give `7 ^ 2 = 5`, `7 ^ 9 = 14`, `7 ^ 4 = 3`, `2 ^ 9 = 11`, `2 ^ 4 = 6` and `9 ^ 4 = 13`. Their XOR: `5 ^ 14 = 11`, `11 ^ 3 = 8`, `8 ^ 11 = 3`, `3 ^ 6 = 5`, `5 ^ 13 = 8`. Seal 2 is 8. Each code is written 3 times among those 6 pairs, and 3 copies leave 1.

The code does not even need the case split. It can compute the count and test its parity, which reads like the idea:

```
s1 = 0, allx = 0
for i = 1..n:
    cnt = i * (n - i + 1)
    if cnt is odd: s1 = s1 ^ a[i]
    allx = allx ^ a[i]
s2 = allx if n - 1 is odd else 0
```

**Another way to see seal 1, with prefix XOR.** Let `P[0] = 0` and `P[i] = a[1] ^ ... ^ a[i]`. Then the checksum of `l..r` is `P[r] ^ P[l - 1]`, as in the range XOR problems of this chapter. So seal 1 is the XOR of `P[x] ^ P[y]` over all pairs `0 ≤ x < y ≤ n`. That is exactly seal 2, but for the `n + 1` numbers `P[0..n]`! By the pair rule, each `P` appears `n` times. If `n` is even, everything cancels: seal 1 is 0. If `n` is odd, seal 1 is `P[0] ^ P[1] ^ ... ^ P[n]`. And in that XOR, `a[i]` is inside `P[i], P[i + 1], ..., P[n]`, which is `n - i + 1` prefixes, odd exactly when `i` is odd (for odd `n`). The same answer, reached by a different road. When 2 roads meet, you can trust the place.

On Example 3 the prefixes are `P = 0, 1, 3, 7`. `n = 3` is odd, so seal 1 is `0 ^ 1 ^ 3 ^ 7 = 5`, the value we found from the table of 6 stretches.

**A picture that helps.** Draw the counts `i · (n - i + 1)` as a hill: small at both ends and tallest in the middle. For `n = 5` the hill is `5, 8, 9, 8, 5`. For `n = 4` it is `4, 6, 6, 4`. Now colour each count by parity. When `n` is even, `i` and `n - i + 1` always have different parity (their sum `n + 1` is odd), so one of them is even and every count is even: the whole hill is grey. When `n` is odd, `i` and `n - i + 1` have the same parity, and the odd places light up in an alternating pattern.

> **Note:** The count `i · (n - i + 1)` can reach about `10^10` when `n = 2 · 10^5`, past the `int` limit of about `2.1 · 10^9`. Use `long long` (C++) or `long` (Java) for `cnt`. In C++ a signed `int` overflow is undefined behaviour, so the parity test could do anything. (In Java an `int` wraps modulo `2^32`, which keeps the parity, but the wrapped value can be negative, and then `cnt % 2` is -1, not 1, so the test `cnt % 2 == 1` quietly fails.) You can also avoid the product: test `i % 2 == 1 && (n - i + 1) % 2 == 1`.

**C++.**

```cpp
long long s1 = 0, allx = 0;
for (long long i = 1; i <= n; i++) {
    long long v;
    cin >> v;
    long long cnt = i * (n - i + 1);
    if (cnt % 2 == 1) s1 ^= v;
    allx ^= v;
}
long long s2 = ((n - 1) % 2 == 1) ? allx : 0;
```

`i` is a `long long` too, so `i * (n - i + 1)` is computed in 64 bits. If `i` were an `int`, the product of 2 `int`s would overflow before it is stored.

**Java.**

```java
long s1 = 0, allx = 0;
for (long i = 1; i <= n; i++) {
    long v = in.nextLong();
    long cnt = i * (n - i + 1);
    if (cnt % 2 == 1) s1 ^= v;
    allx ^= v;
}
long s2 = ((n - 1) % 2 == 1) ? allx : 0;
```

`cnt % 2 == 1` is safe here because `cnt` is never negative. For a value that can be negative, Java's `%` gives -1 for odd numbers, so `(cnt & 1) == 1` is the safer test in general.

**Why is it correct?** XOR is associative and commutative, so seal 1 equals the XOR of all copies of all codes, in any order. Copies of the same code cancel in pairs, so each code contributes itself when its number of copies is odd, and nothing when it is even. The number of copies is `i · (n - i + 1)` for seal 1 and `n - 1` for seal 2, as counted above.

**Complexity boxes.** The brute force is O(n²). A prefix XOR makes each checksum O(1), but there are still O(n²) stretches. Could a hash map help, as in counting stretches with XOR `k`? That counts stretches; we do not need any single checksum at all. Since each code needs O(1) work, and we must read every code, O(n) per day is the best possible.

## Writing The Solution

If the parity rule is clear, the code is a single loop. Sanity checks first:

- Is the place `i` 1-based in `i · (n - i + 1)`?
- Is `cnt` (or the product) computed in 64 bits?
- Is the odd test right for your language (`% 2 == 1` on a non-negative value, or `& 1`)?
- Is seal 2 the XOR of all codes only when `n` is even?
- Are `s1` and `allx` reset at the start of every day?
- Is the output 1 line with 2 numbers per day, built in 1 buffer?

**About the input size.** The statement allows `2 · 10^5` codes up to `2^30 - 1`, which would be about 2.2 MB of input, above the test size cap. So the longest tests use short codes (below 1024), and the tests with codes near `2^30` have fewer tiffins. The program does not change: it reads numbers either way. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the `In` class.

**Test it against the brute force.** For days of up to 30 tiffins, the double loop is instant. A random stress test catches the 0-based count at once. It catches "odd places always" only if some days have even `n`, and "XOR of all for seal 2" only if some days have odd `n`, so make sure the random sizes include both. That is why our tests have days that are all even and days that are all odd.

[[code-tabs]]

The C++ and Java versions read each code inside the loop and never store the array, since a code is needed only once. The C version tests the parity of the product the same way. In JavaScript, `i * (n - i + 1)` stays below `2^53`, so the product is exact as a Number, and the codes are below `2^30`, so the 32-bit `^` is exact too.

## Testing / Reflection

Let's run the code on Sample 1. For every place we see its count and whether its code stays in seal 1; at the end of each day we see both seals.

[[visual:rack-seals-dry-run]]

On day 1 the counts are `5, 8, 9, 8, 5`, and seal 1 goes `3, 3, 5, 5, 1`. Each code is in 4 pairs, so seal 2 is 0. On day 2 the counts are `4, 6, 6, 4`, all even, so seal 1 stays 0, and each code is in 3 pairs, so seal 2 is 8.

**Time complexity:** O(n) per day, O(total n) = O(2 · 10^5) in all. The brute force needs about `2 · 10^10` steps for 1 large day.

**Space complexity:** O(1) besides the input, since each code is used once and then forgotten.

Interesting observations:

- **Contribution counting.** Instead of computing every checksum, ask "how many times is each code inside?" This turns an O(n²) sum over stretches into O(n), and it works for sums too, with the count as a weight.
- **XOR only needs parity.** For a sum we would need the exact count `i · (n - i + 1)`; for XOR only whether it is odd.
- **Even `n` wipes out seal 1.** Because `i + (n - i + 1) = n + 1` is odd, one factor is always even.
- **Seal 1 is seal 2 of the prefix XORs.** The checksum `P[r] ^ P[l - 1]` turns stretches into pairs of prefixes.
- **The 2 seals are never both nonzero.** For even `n` seal 1 is 0; for odd `n` seal 2 is 0.
- **The same reasoning works bit by bit.** Bit `b` of seal 1 is the parity of the number of stretches whose checksum has bit `b` set. Counting those for each bit would also give the answer, in O(30 · n). Here the per-code count is simpler, but the per-bit view is the one that still works when the question is a sum instead of a XOR.

How we tested it:

- The brute force, every stretch and every pair, checked every small test.
- Days with odd `n` and with even `n`, in separate tests, catch both "always" rules.
- Every random day catches the 0-based count, because it moves the odd counts to other places.
- Days of 1 tiffin check seal 2 = 0 with no pairs.
- Codes with bit 29 and equal to `2^30 - 1` check the top of the range.
- Days of `2 · 10^5` tiffins catch the O(n²) loops.

Common mistakes:

- A 0-based index in the 1-based count.
- Treating "odd places" as the rule for every `n`.
- Printing the XOR of all codes as seal 2 for every `n`.
- Computing `i * (n - i + 1)` in a 32-bit `int` in C++.
- Forgetting to reset the seals between days.

Related problems in this chapter: `range-xor-of-readings` (the prefix XOR `P[r] ^ P[l - 1]` used in the second view), `stretches-with-even-xor-bits` (counting stretches by the parity of their XOR instead of combining them) and `xor-pair-sum-total` (pairs again, but the sum of their XORs, where exact counts per bit matter).

Interview follow-ups:

- **What if we want the sum of all checksums instead of their XOR?** Then parity is not enough. Work per bit: for bit `b`, count the stretches whose checksum has bit `b` set, using prefix XOR parities, and add `count · 2^b`.
- **What about the XOR of the checksums of all subsets, not stretches?** Each code is in `2^(n - 1)` subsets, which is even for `n ≥ 2`, so the answer is 0 unless `n = 1`.
- **What if only stretches of length exactly `k` count?** Place `i` is in `min(i, k, n - k + 1, n - i + 1)` such stretches; keep the codes where that number is odd.
- **What if the XOR is over all stretches of the sums, not the XORs?** Then codes do not cancel by themselves, and the problem becomes much harder; per-element counting no longer works directly.
- **What if 1 code changes and the seals are asked again?** For odd `n`, seal 1 is a XOR over the odd places, so changing a code at an odd place changes seal 1 by `old ^ new`, and a change at an even place does nothing. Seal 2 for even `n` changes by `old ^ new` too. O(1) per change.

**Revision card:** place `i` is in `i · (n - i + 1)` stretches and `n - 1` pairs; a code stays in a XOR only when its count is odd; seal 1 = 0 for even `n`, XOR of odd places for odd `n`; seal 2 = XOR of all for even `n`, 0 for odd `n`; O(n).

**When you XOR many combinations of the same values, do not build the combinations: count how often each value appears, and keep the values with an odd count.**
