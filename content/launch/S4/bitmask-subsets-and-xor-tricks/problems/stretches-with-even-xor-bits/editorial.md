## Problem

**Given `n` seal codes `a[0..n-1]` and `q` inspections `(l, r)`, print for each inspection how many stretches `a[x..y]` with `l ≤ x ≤ y ≤ r` have an XOR with an even number of 1 bits (they pass), and how many have an odd number (they fail).**

```
Input:
4 3
7 2 5 4
0 3
1 2
3 3

Output:
4 6
1 2
0 1
```

Over all 4 wagons there are 10 stretches. 4 pass: `7 ^ 2 = 5` (binary `101`, 2 bits), `5` alone (2 bits), `7 ^ 2 ^ 5 = 0` (0 bits) and `2 ^ 5 ^ 4 = 3` (2 bits). The other 6 fail. Inside wagons 1 to 2 only `5` alone passes. Wagon 3 alone, code `4`, has 1 bit and fails.

## Understand The Problem

There are 2 layers here: the XOR of a stretch, and then the number of 1 bits of that XOR, which is called its **popcount**. We only care whether the popcount is even or odd, its **parity**. And we must answer this for every stretch inside a range, for many ranges.

Let's name the parts.

- **A code** is a number below `2^30`. Bits are numbered from 0, the lowest bit first.
- **The XOR of a stretch** is all its codes XORed together.
- **The popcount** of a number is how many of its bits are 1. `popcount(5) = 2`, `popcount(7) = 3`, `popcount(0) = 0`.
- **A stretch passes** when the popcount of its XOR is even, 0 included, and **fails** when it is odd.
- **An inspection** `(l, r)` asks about every stretch that lies inside wagons `l` to `r`. There are `(r − l + 1)(r − l + 2) / 2` of them, and every one either passes or fails.

Here are the codes of Sample 1 with their popcounts:

| wagon | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| code | 7 | 2 | 5 | 4 |
| binary | 111 | 010 | 101 | 100 |
| popcount | 3 | 1 | 2 | 1 |
| parity | odd | odd | even | odd |

The stretch 0 to 1 has XOR `7 ^ 2 = 101 = 5`, popcount 2: it passes. The 2 codes were both odd, and the result is even. That is not a coincidence, and it is the whole key to this problem.

> **Note:** The problem `xor-target-stretches` of the prefix-sum chapter counted stretches whose XOR is exactly a given `k`. Here the condition is weaker, "the popcount is even", and that lets us throw away almost all of each code: only 1 bit of information per code survives.

The shape of the solution, before we know it:

```
read the codes -> turn each code into 1 bit -> prefix work in O(n) -> each inspection in O(1) -> print q lines
```

### Questions about the input

- How many wagons? **From 1 to 2 · 10^5.**
- How many inspections? **From 1 to 3 · 10^4.**
- How big is a code? **From 0 to 2^30 − 1.** It fits in an `int`.
- Are the wagons numbered from 0? **Yes,** and `0 ≤ l ≤ r ≤ n − 1`.
- Can an inspection be 1 wagon? **Yes,** `l = r`. Then there is exactly 1 stretch.

### Questions about the output

- How many lines? **1 per inspection, with 2 numbers each.**
- Can a count be 0? **Yes.** If every code has an even popcount, every stretch passes and the fail count is 0.
- How big can a count be? At most the number of stretches inside the range. For `r − l + 1 = 2 · 10^5` that is `200000 · 200001 / 2 = 20000100000`, about `2 · 10^10`. **That needs 64 bits:** `long long` in C++, `long` in Java. The counts we multiply on the way are larger still, so the products must be 64-bit too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few by hand.

**Example 1:** Sample 1, codes `7 2 5 4`, inspections `(0, 3)`, `(1, 2)`, `(3, 3)` → `4 6`, `1 2`, `0 1`.

**Why this example?** The codes mix odd and even popcounts, the 3 inspections cover the whole train, a middle piece and 1 wagon, and the stretch `7 ^ 2 ^ 5 = 0` shows a popcount of 0 counting as even.

**Example 2:** codes `0 0 0 0`, inspection `(0, 3)` → `10 0`.

**Why this example?** Every XOR is 0, so every stretch passes. It is the shape of the largest answer, and the fail count is 0, which must still be printed.

**Example 3:** codes `1 1`, inspection `(0, 1)` → `1 2`.

**Why this example?** It is the trap in its smallest form. Each code alone has 1 bit and fails. Together their XOR is `1 ^ 1 = 0`, which passes. But their **sum** is `1 + 1 = 2 = 10` in binary, which has 1 bit. A solution that adds the codes instead of XORing them gets this stretch wrong.

**Example 4:** codes `1 1 1 1 1`, inspection `(0, 4)` → `6 9`.

**Why this example?** Every code is odd. A stretch of length `L` then has an XOR whose popcount has the parity of `L`, so the stretches of even length pass: 4 of length 2 and 2 of length 4, 6 in all. The other 9 fail. Length decides everything here.

Let's do Example 1, inspection `(0, 3)`, the slow way, from wagon 0. For each start, keep a running XOR and look at its popcount.

- Start 0: `7` (3, fail), `7 ^ 2 = 5` (2, pass), `5 ^ 5 = 0` (0, pass), `0 ^ 4 = 4` (1, fail).
- Start 1: `2` (1, fail), `2 ^ 5 = 7` (3, fail), `7 ^ 4 = 3` (2, pass).
- Start 2: `5` (2, pass), `5 ^ 4 = 1` (1, fail).
- Start 3: `4` (1, fail).

Pass: 4. Fail: 6. Good, we have numbers to trust.

Now look at the parities only. In the table above, the parity column is odd, odd, even, odd. The stretch 0 to 1 is odd + odd, and it passed (even). The stretch 1 to 2 is odd + even, and it failed (odd). The stretch 1 to 3 is odd + even + odd, and it passed. It looks like **the parity of the XOR's popcount is the XOR of the codes' parities**. Let's see why.

**Why the parities combine by XOR.** Take 2 codes `x` and `y` and look at 1 bit position. If the bit is 1 in exactly 1 of them, it is 1 in `x ^ y`: it adds 1 to `popcount(x)` + `popcount(y)` and 1 to `popcount(x ^ y)`. If it is 1 in both, it is 0 in `x ^ y`: it adds 2 to the first count and 0 to the second. If it is 1 in neither, it adds 0 to both. So the 2 counts differ only by a multiple of 2:

```
popcount(x ^ y) = popcount(x) + popcount(y) − 2 · popcount(x & y)
```

Subtracting an even number does not change parity. So `popcount(x ^ y)` is even exactly when `popcount(x) + popcount(y)` is even, that is, when the 2 parities are equal. Applying this again and again, the parity of the popcount of a whole stretch's XOR is the XOR of the parities of its codes.

So we can replace every code by **1 bit**: `bit[i] = popcount(a[i]) mod 2`. The stretch passes when the XOR of its bits is 0.

**And now prefixes.** Let `p[0] = 0` (the empty prefix, before wagon 0) and `p[i + 1] = p[i] ^ bit[i]`. Then the XOR of the bits of the stretch `x..y` is `p[y + 1] ^ p[x]`, because the bits before `x` appear in both prefixes and cancel. So:

- the stretch `x..y` **passes** exactly when `p[x] = p[y + 1]`;
- it **fails** exactly when `p[x] ≠ p[y + 1]`.

For Example 1 the bits are `1, 1, 0, 1` and the prefixes are `p = 0, 1, 0, 0, 1`.

Observations:

- **Each code collapses to 1 bit.** The popcount parity of a XOR is the XOR of popcount parities.
- **A stretch is a pair of prefixes.** The stretch `x..y` is the pair `(x, y + 1)` with `x < y + 1`, and every such pair is 1 stretch.
- **Passing means "equal prefixes".** And the prefixes are only 0 or 1. So counting passing stretches is counting pairs of equal values in a list of 0s and 1s.
- **The empty prefix is a real member of the list.** The stretch that starts at wagon `x` uses `p[x]`; for `x = 0` that is `p[0] = 0`, the empty prefix.

Let's count Example 1, inspection `(0, 3)`. The stretches inside are the pairs among `p[0..4] = 0, 1, 0, 0, 1`. There are `z = 3` zeros and `o = 2` ones. Equal pairs: `3 · 2 / 2 = 3` pairs of zeros and `2 · 1 / 2 = 1` pair of ones, 4 in all. Unequal pairs: `3 · 2 = 6`. That is `4 6`, matching the slow count, without looking at a single stretch.

**Which prefixes belong to an inspection?** A stretch inside `l..r` has `l ≤ x` and `y ≤ r`, so its 2 prefixes `p[x]` and `p[y + 1]` both lie in `p[l..r + 1]`. That is `r − l + 2` prefixes, and every pair of them is exactly 1 stretch inside the range. For `(1, 2)`: `p[1..3] = 1, 0, 0`, so `z = 2`, `o = 1`, pass `1 + 0 = 1`, fail `2`. Matches.

**A wrong turn first.** Someone reads "the number of 1 bits of the combined codes" and builds prefix **sums**: `S[x..y] = pre[y + 1] − pre[x]`, then counts the bits of that sum. On Example 3, codes `1 1`, the stretch 0 to 1 has sum 2, which has 1 bit, so they mark it as failing. **But this gives the wrong answer!** The checker XORs the codes, and `1 ^ 1 = 0` has 0 bits: it passes. Addition carries: 2 ones in the same column become a 1 in the next column. XOR never carries, and that is exactly why its popcount parity splits so cleanly. **Lesson: XOR is addition without carries. A trick that works for XOR, like "parity of the popcount combines", does not work for sums.**

**A second wrong turn.** With the prefix idea, someone takes the prefixes for an inspection as `p[l + 1..r + 1]`, "the prefixes that end inside the range". On Example 1, inspection `(3, 3)`, that is just `p[4] = 1`: 1 prefix, no pairs, so `0 0`. **But this gives the wrong answer!** The answer is `0 1`: wagon 3 alone is a stretch and it fails. Its start prefix is `p[3]`, which ends just **before** the range. **Lesson: a stretch `x..y` uses the prefix before `x`. For a range starting at `l`, include `p[l]`, the prefix just before wagon `l`, just as a whole-array count includes the empty prefix `p[0]`.**

### Brute force

The plain way is exactly the slow hand run, done for each inspection.

```
for each inspection (l, r):
    pass = fail = 0
    for x = l .. r:
        cur = 0
        for y = x .. r:
            cur ^= a[y]
            if popcount(cur) is even: pass++ else fail++
    print pass, fail
```

It is clearly correct: every stretch inside the range is visited once, and its XOR is built correctly.

How slow is it? 1 inspection over the whole train visits `2 · 10^10` stretches. With `3 · 10^4` inspections, most of them long, the total is far beyond anything that fits in a second. Even 1 long inspection takes more than 10 seconds in C++. It is fine for small tests.

Where is the waste? Twice over. Inside 1 inspection, every stretch is looked at, although only the counts of 0s and 1s among the prefixes matter. Across inspections, the same prefixes are rebuilt again and again.

### Optimal

**Step 1: the parity bits and prefixes.** For each wagon, `bit = popcount(a[i]) & 1`, and `p[i + 1] = p[i] ^ bit`, with `p[0] = 0`.

**Step 2: a prefix count of zeros.** Let `cz[i]` be the number of zeros among `p[0..i − 1]`. Then `cz[0] = 0`, `cz[1] = 1` (because `p[0] = 0`), and `cz[i + 2] = cz[i + 1] + (1 − p[i + 1])`. The number of zeros among `p[l..r + 1]` is `cz[r + 2] − cz[l]`. This is the ordinary prefix sum of the chapter on prefix sums, applied to "is this prefix 0?".

**Step 3: each inspection.** Let `m = r − l + 2`, `z = cz[r + 2] − cz[l]` and `o = m − z`. Then

```
pass = z(z − 1) / 2 + o(o − 1) / 2
fail = z · o
```

Let's run Example 1. The prefixes are `p = 0, 1, 0, 0, 1` and `cz = 0, 1, 1, 2, 3, 3`.

- `(0, 3)`: `m = 5`, `z = cz[5] − cz[0] = 3`, `o = 2`. Pass `3 + 1 = 4`, fail `6`.
- `(1, 2)`: `m = 3`, `z = cz[4] − cz[1] = 3 − 1 = 2`, `o = 1`. Pass `1 + 0 = 1`, fail `2`.
- `(3, 3)`: `m = 2`, `z = cz[5] − cz[3] = 3 − 2 = 1`, `o = 1`. Pass `0`, fail `1`.

All 3 match.

**A check that always holds.** `pass + fail = z(z − 1) / 2 + o(o − 1) / 2 + z · o = m(m − 1) / 2`, the number of pairs among `m` prefixes, which is `(r − l + 2)(r − l + 1) / 2`, the number of stretches in the range. If your 2 numbers do not add up to that, something is off.

Let's also run Example 4, codes `1 1 1 1 1`, inspection `(0, 4)`. Every bit is 1, so the prefixes flip at every wagon: `p = 0, 1, 0, 1, 0, 1`. Among these 6 prefixes there are `z = 3` zeros and `o = 3` ones. Pass `3 + 3 = 6`, fail `3 · 3 = 9`, and `6 + 9 = 15 = 5 · 6 / 2`. Equal prefixes sit an even distance apart, which is the "even length passes" rule seen from the prefix side.

**Why not a map per inspection?** Walking each inspection with `seen[0] = 1` and 2 counters is correct, but it costs `O(r − l + 1)` per inspection. With `3 · 10^4` inspections that each cover most of `2 · 10^5` wagons, that is about `6 · 10^9` steps. The prefix count `cz` does the walking once, for all inspections together.

> **Note:** For the whole train the same count can be made with the map trick of the hashing chapter: walk the wagons with `seen[0] = 1` for the empty prefix, add `seen[p]` to the pass count, then `seen[p]++`. With only 2 possible prefix values, the map is just 2 counters. The prefix count `cz` is what lets us do the same for any range in O(1).

**C++.**

```cpp
vector<int> p(n + 1, 0);
vector<long long> cz(n + 2, 0);
cz[1] = 1;
for (int i = 0; i < n; i++) {
    int bit = __builtin_popcountll(a[i]) & 1;
    p[i + 1] = p[i] ^ bit;
    cz[i + 2] = cz[i + 1] + (1 - p[i + 1]);
}
// for each inspection (l, r):
long long m = r - l + 2;
long long z = cz[r + 2] - cz[l];
long long o = m - z;
long long even = z * (z - 1) / 2 + o * (o - 1) / 2;
long long odd = z * o;
```

`__builtin_popcountll` counts the 1 bits of a 64-bit value in 1 instruction on most machines. `z`, `o` and `m` are `long long` before they are multiplied, so `z * (z - 1)`, up to about `4 · 10^10`, is a 64-bit product.

**Java.**

```java
int[] p = new int[n + 1];
long[] cz = new long[n + 2];
cz[1] = 1;
for (int i = 0; i < n; i++) {
    int bit = Integer.bitCount(a[i]) & 1;
    p[i + 1] = p[i] ^ bit;
    cz[i + 2] = cz[i + 1] + (1 - p[i + 1]);
}
// for each inspection (l, r):
long m = r - l + 2;
long z = cz[r + 2] - cz[l];
long o = m - z;
long even = z * (z - 1) / 2 + o * (o - 1) / 2;
long odd = z * o;
```

`Integer.bitCount` is Java's popcount. `cz` is a `long[]`, so `z` is a `long` and the products are 64-bit. With `int` counts, a range of 2 · 10^5 wagons makes `z * (z - 1)` wrap around.

**Why is it correct?** Every stretch `x..y` inside `l..r` matches exactly 1 pair of positions `x < y + 1` in `l..r + 1`, and the other way round. The stretch passes exactly when `p[x] = p[y + 1]`, by the parity rule and the prefix cancellation. Among `m` values that are each 0 or 1, the equal pairs are the pairs of zeros plus the pairs of ones, `z(z − 1) / 2 + o(o − 1) / 2`, and the unequal pairs are 1 zero with 1 one, `z · o`. And `cz` gives `z` exactly, by the usual prefix-sum subtraction.

**Complexity boxes.** The brute force is `O(q · n^2)`. Preparing the bits, prefixes and counts is `O(n)`, each inspection is `O(1)`, so the total is `O(n + q)`. Nothing faster is possible: we must read all the codes and all the inspections.

## Writing The Solution

Sanity checks first:

- Is each code turned into `popcount & 1`, and are the bits combined with XOR, not added?
- Is `p[0] = 0` the empty prefix, and is `cz[1] = 1` because of it?
- Does an inspection use the prefixes `p[l..r + 1]`, so `m = r − l + 2` and `z = cz[r + 2] − cz[l]`?
- Are `z`, `o` and the products 64-bit?
- Do `pass + fail` add up to `(r − l + 1)(r − l + 2) / 2`?
- Are the 2 numbers printed on 1 line, pass first?

**About popcount.** C++ has `__builtin_popcount` (for `int`) and `__builtin_popcountll` (for `long long`); C++20 adds `std::popcount`. Java has `Integer.bitCount` and `Long.bitCount`. Python has `bin(x).count("1")`, and from Python 3.10 also `x.bit_count()`. In JavaScript the reference uses the loop `x &= x − 1`, which clears the lowest 1 bit each time and flips a parity flag; it runs once per 1 bit.

**Another way to get the parity.** You can fold a code onto itself: `x ^= x >> 16; x ^= x >> 8; x ^= x >> 4; x ^= x >> 2; x ^= x >> 1;` and then `x & 1` is the parity of the original popcount. Each fold XORs the top half onto the bottom half, which keeps the parity, until 1 bit is left. It is the same rule again: XOR combines parities.

**What the overflow looks like.** For the inspection `(0, 199999)` on 2 · 10^5 zero codes, every prefix is 0, so `z = 200001` and `o = 0`. The pass count is `200001 · 200000 / 2 = 20000100000`. In 32-bit `int`, `200001 · 200000 = 40000200000` wraps to `40000200000 − 9 · 4294967296 = 1345494336`, and half of it is `672747168`, a wrong answer that looks perfectly reasonable. No crash, no warning.

**Test it against the brute force.** Random tests with codes 0 to 3 are the best stress tests: 1 and 2 are odd, 0 and 3 are even, so the bits are random and the counts are balanced. Codes 1 and 3 only make sums carry a lot while XORs stay simple, which separates XOR from addition. Inspections of 1 wagon and inspections that start at wagon 0 or in the middle check the prefix range.

[[code-tabs]]

The C++ and Java code match step by step: turn each code into its parity bit, build the prefix parities and the prefix count of zeros, then answer each inspection with 1 subtraction and 2 small formulas in 64-bit. The C version keeps only the running parity and the counts. In JavaScript the counts stay below `2^53`, so plain numbers hold them exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch each code turn into its parity bit and the prefix parities grow, then each inspection read its zeros and ones.

[[visual:seal-parity-dry-run]]

The prefix parities are 0, 1, 0, 0, 1. The inspections see 3 zeros and 2 ones, 2 zeros and 1 one, and 1 zero and 1 one, and print `4 6`, `1 2` and `0 1`.

**Time complexity:** `O(n + q)`: 1 pass over the codes, then `O(1)` per inspection. For `n = 2 · 10^5` and `q = 3 · 10^4` that is about `2.3 · 10^5` steps, against more than `10^10` for the brute force.

**Space complexity:** `O(n)` for the prefixes and the counts.

Interesting observations:

- **Parity is XOR.** `popcount(x ^ y) ≡ popcount(x) + popcount(y) (mod 2)`. A question about the parity of a popcount of a XOR is a question about 1 bit per value.
- **XOR is addition without carries.** That is why the rule holds for XOR and fails for sums.
- **With 2 prefix values, a map becomes 2 counters.** Counting equal pairs is `z(z − 1) / 2 + o(o − 1) / 2`.
- **Range questions need the prefix before the range.** For `l..r` the prefixes are `p[l..r + 1]`, `r − l + 2` of them.
- **A built-in check.** Pass plus fail is always the number of stretches.
- **The same idea counts stretches with an even sum.** The parity of a sum is the XOR of the parities of the values, so even-sum stretches are counted the same way.

How we tested it:

- The brute force checked every small test, with up to 300 wagons.
- Codes 1 and 1 (Sample 3) and codes made only of 1 and 3 catch the popcount of the sum.
- Inspections of 1 wagon and inspections starting in the middle catch a missing `p[l]`.
- 2 · 10^5 zero codes inspected as a whole give `20000100000 0` and break 32-bit products.
- Codes with all odd or all even popcounts check the cases where the length decides everything, or nothing fails.
- 2 · 10^5 wagons with long inspections make the per-stretch walk run out of time.

Common mistakes:

- Adding codes, or prefix sums, instead of XOR.
- Using `p[l + 1..r + 1]` instead of `p[l..r + 1]`.
- Forgetting the empty prefix `p[0] = 0`, so `cz[1]` is 0.
- Multiplying the counts in 32-bit `int`.
- Counting the full XOR's popcount for every pair, which is correct but slow.

Related problems in this chapter: `range-xor-of-readings` (prefix XOR for range XOR queries), `xor-pair-sum-total` (per-bit counting over all pairs) and `or-sum-of-stretches` (counting stretches per bit through runs).

Interview follow-ups:

- **What if a stretch passes when the popcount is a multiple of 3?** Parity no longer reduces things to 1 bit, because a bit that is 1 in both codes removes 2 from the count, which changes the count mod 3. You would need the actual XOR of each stretch, so it becomes much harder.
- **What if codes can change between inspections?** Keep the prefix parities in a Fenwick tree: changing a code's parity flips all later prefixes, and the zeros in a range can be counted with a range-flip structure such as a segment tree with lazy flips.
- **What if the question is the stretch with the most 1 bits in its XOR?** Parity no longer helps; that is a maximum-XOR problem, solved with a binary trie of prefix XORs, in a later stage.
- **What if you need the number of passing stretches of exactly length `k`?** A stretch `x..x + k − 1` passes when `p[x] = p[x + k]`; count the positions `x` with equal values at distance `k`, with a prefix count over those positions.
- **What if the codes are 64-bit?** Nothing changes except the popcount call: `__builtin_popcountll` or `Long.bitCount`.

**Revision card:** `parity(popcount(x ^ y)) = parity(x) ^ parity(y)`; bits → prefix parities with `p[0] = 0`; stretch `x..y` passes when `p[x] = p[y + 1]`; for `l..r` use `p[l..r + 1]`: `z` zeros, `o` ones, pass `z(z − 1) / 2 + o(o − 1) / 2`, fail `z · o`; prefix count of zeros; `O(n + q)`; 64-bit.

**When a question only asks for the parity of a count, ask how the parities combine: for XOR they combine by XOR, and a whole value shrinks to 1 bit.**
