## Problem

**Given `n` quality codes `a[i]` below `2^30` and a bundle size `k`, choose `k` different packets so that the bitwise AND of their codes is as large as possible, and print that AND.**

```
Input:
6 3
13 72 63 59 5 123

Output:
59
```

The codes 63, 59 and 123 all contain the bits of 59 (`111011` in binary), so a bundle of those 3 packets keeps the tests 0, 1, 3, 4 and 5 and has grade 59. No bundle of 3 packets does better.

## Understand The Problem

Let's not jump to code. The story has a few words that hide exact rules, so let's turn each one into bits.

- **A code is a set of passed tests.** Bit `b` of `a[i]` is 1 when packet `i` passed test `b`. Bits are numbered from 0, the lowest bit, so bit 0 is worth 1 rupee, bit 1 is worth 2, and bit 29 is worth `2^29`.
- **A bundle keeps a test only if every packet passed it.** That is exactly the bitwise AND: a bit of `x & y & z` is 1 only when it is 1 in all 3.
- **The grade is a number,** the sum of `2^b` over the kept tests. So "the best grade" means the largest AND as a number.
- **The bundle has exactly `k` packets,** different packets. Two packets can have the same code; they are still 2 packets.

Here is Sample 1 in binary, 7 bits wide (every code is below 128):

| packet | code | bit 6 | bit 5 | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|---|---|---|
| 1 | 13 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 2 | 72 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| 3 | 63 | 0 | 1 | 1 | 1 | 1 | 1 | 1 |
| 4 | 59 | 0 | 1 | 1 | 1 | 0 | 1 | 1 |
| 5 | 5 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| 6 | 123 | 1 | 1 | 1 | 1 | 0 | 1 | 1 |

The bundle `{63, 59, 123}` keeps a column exactly when all 3 rows have a 1 there: bits 5, 4, 3, 1 and 0. That is `32 + 16 + 8 + 2 + 1 = 59`.

**The key fact about the price.** Test `b` is worth `2^b`, and `2^b` is larger than `2^0 + 2^1 + ... + 2^(b - 1) = 2^b - 1`. So **1 higher test beats all the lower tests together.** A bundle with bit 5 and nothing else (grade 32) beats a bundle with bits 0 to 4 (grade 31). This is the fact the whole solution stands on.

> **Note:** In an interview, ask "can codes repeat?" and "is `k` at least 2?" before anything else. Here codes can repeat, and `k ≥ 2`. With `k = 1` the answer would just be the largest code, because the AND of 1 number is the number itself.

The shape of the solution, before we know it:

```
read n, k and the codes -> decide the bits of the answer from the top -> print 1 number
```

### Questions about the input

- How many packets? **From 2 to 5 · 10^4.**
- How large is `k`? **From 2 to `n`.** When `k = n`, the bundle must take every packet and the answer is the AND of all codes.
- How large is a code? **From 0 to `2^30 - 1 = 1073741823`.** It fits in a 32-bit `int`, and so does every AND of codes, because an AND is never larger than any of its inputs.
- Can a code be 0? **Yes.** That packet passed no test, and any bundle with it has grade 0.

### Questions about the output

- How many numbers? **1.** Only the grade, not the packets.
- Can it be 0? **Yes,** when no `k` packets share even 1 test. Sample 3 is such a case.
- How large can it be? **At most `2^30 - 1`,** when `k` packets passed all 30 tests.

**How is this different from the pair problem of the last chapter?** In `best-and-pair` the bundle was always 2 cards, and the task also asked for a count of pairs. Here the bundle size `k` is part of the input, from 2 up to all `n` packets. The greedy idea is the same family, but the test inside it changes from "at least 2 codes" to "at least `k` codes", and it has to look at all the kept bits together. We will see that the "together" part is where most wrong answers come from.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few cases by hand.

**Example 1:** Sample 1, `k = 3`, codes `13 72 63 59 5 123` → `59`.

**Why this example?** It has 2 traps in 1 input. The 2 largest codes are 123 and 72, and they share only bit 6 and bit 3, so "take the biggest codes" goes wrong. And bit 2 is held by 3 codes (13, 63, 5), bit 5 by 3 codes (63, 59, 123), but no 3 codes hold both, so "keep every bit that 3 codes have" also goes wrong.

**Example 2:** Sample 2, `k = 4`, codes `12 14 13 15` → `12`.

**Why this example?** Here `k = n`. There is no choice at all, and the answer is the AND of everything: `1100 & 1110 & 1101 & 1111 = 1100 = 12`. Any method must agree with this simple case.

**Example 3:** Sample 3, `k = 2`, codes `1 2 4 8 16` → `0`.

**Why this example?** Every code has a different single bit, so no 2 packets share a test. The answer is 0, and a method must be able to print 0 without breaking.

**Example 4:** `k = 2`, codes `3 5 6 0` → `4`.

**Why this example?** In binary these are `011`, `101`, `110` and `000`. Bit 0 is in 2 codes (3 and 5), bit 1 is in 2 codes (3 and 6), bit 2 is in 2 codes (5 and 6). Each bit alone is shared by a pair, but the 3 pairs are different pairs. The true answer is `5 & 6 = 4`, not 7.

Let's start from the top bit and work Example 1 by hand. The codes are below 128, so bits 29 down to 7 are 0 in every code, and no bundle can keep them. Then:

- **Bit 6 (64).** Which codes have it? 72 and 123. Only 2, and we need 3. So no bundle of 3 keeps bit 6. Bit 6 is out.
- **Bit 5 (32).** Codes with it: 63, 59, 123. That is 3. So a bundle with grade at least 32 exists. Is it worth taking bit 5 for sure? Yes: any bundle without bit 5 (and without bit 6, which is impossible anyway) has grade at most `31`, and 32 beats that. **Bit 5 is in.**
- **Bit 4 (16).** Now we need codes that have bit 5 **and** bit 4, that is, codes that contain `32 + 16 = 48`. 63 (`111111`), 59 (`111011`) and 123 (`1111011`) all do. 3 codes, so bit 4 is in. The answer so far is 48.
- **Bit 3 (8).** Codes that contain `56`: again 63, 59, 123. In. Answer 56.
- **Bit 2 (4).** Codes that contain `60`: only 63. 59 and 123 have bit 2 equal to 0. 1 code is not enough. Bit 2 is out, even though 3 codes in the whole list (13, 63, 5) have bit 2 on its own.
- **Bit 1 (2).** Codes that contain `58`: 63, 59, 123. In. Answer 58.
- **Bit 0 (1).** Codes that contain `59`: 63, 59, 123. In. Answer 59.

The answer is 59, and the bundle is the 3 codes that survived every check.

Observations:

- **The decision for a high bit never depends on the lower bits.** If bit 5 can be kept, we keep it, whatever happens below, because 32 beats any sum of lower bits.
- **Each check is about all the kept bits together.** At bit 2 we did not ask "do 3 codes have bit 2?" but "do 3 codes have bits 5, 4, 3 and 2 at once?". The first question has the answer yes; the second has the answer no.
- **"Code `v` contains `cand`" is a submask test.** It means every 1 bit of `cand` is also 1 in `v`, which is `(v & cand) == cand`.
- **The answer is built in 30 steps,** 1 per bit, and each step is 1 pass over the codes.

**A wrong turn first.** The quick idea is to look at each bit on its own: "if at least `k` codes have bit `b`, the answer gets bit `b`". On Example 4 every bit 0, 1 and 2 is held by 2 codes, so this prints `7`. **But this gives the wrong answer!** The true answer is 4. The 2 codes with bit 0 are 3 and 5, while the 2 codes with bit 1 are 3 and 6: different packets. A bundle is 1 set of `k` packets, and all its bits must come from that 1 set. **Lesson: when you build an AND, every new bit must be checked together with the bits you already chose, never alone.**

**A second wrong turn.** "A big code has many high bits, so take the `k` largest codes." On Example 1 the 3 largest are 123, 72 and 63. `123 & 72 & 63 = 8`. **But this gives the wrong answer!** The answer is 59. 72 is large only because of bit 6, and it shares almost nothing with the others. **Lesson: the size of 1 number says little about what it shares with others. AND rewards agreement, not size.**

### Brute force

The most direct idea tries every bundle: all `C(n, k)` ways to pick `k` packets, AND each, and keep the best. It is clearly correct. But `C(5 · 10^4, 2)` is already about `1.25 · 10^9`, and `C(5 · 10^4, 100)` is a number with hundreds of digits. It only works for tiny `n`, and that is how our checker for small tests works.

A smarter brute force turns the question around. Instead of picking packets, try grades. For a number `x`, count the codes that contain `x`. If at least `k` codes contain `x`, then those `k` codes form a bundle whose AND contains `x`, so the best grade is at least `x`. Now try `x = 2^30 - 1, 2^30 - 2, ...` downwards and stop at the first `x` with at least `k` codes.

```
for x = 2^30 - 1 down to 0:
    cnt = number of codes v with (v & x) == x
    if cnt >= k: print x and stop
```

**Why does the first such `x` equal the answer?** Let `A` be the true best grade, from some bundle `B`. Every code in `B` contains `A`, so `x = A` passes the test, and the scan stops at `A` or earlier. Could it stop earlier, at some `x > A`? Then `k` codes contain `x`, their AND contains `x`, so their AND is at least `x > A`. That contradicts `A` being the best. So the scan stops exactly at `A`.

It is correct, and it is very slow. The scan visits `2^30 - A` grades before it stops, and each visit reads all `n` codes. When the answer is small, that is about `10^9` grades times `5 · 10^4` codes, around `5 · 10^13` steps. Even a tiny input with answer 0 needs `10^9` grades. The C++ version of this idea runs out of time on every test, even on the samples.

Where is the waste? Most of those `x` values are hopeless for the same reason. If no `k` codes have bit 29, then every `x` with bit 29 fails, and that is half of all grades. The scan tests each of them one by one. We want to rule out such a whole half in 1 step.

### Optimal

Decide the answer **1 bit at a time, from bit 29 down to bit 0**, and keep the bits decided so far in `ans`.

At bit `b`, the higher bits of `ans` are already fixed. Try `cand = ans | (1 << b)`, the answer so far plus bit `b`. Count the codes that contain `cand`:

- If at least `k` codes contain `cand`, keep the bit: `ans = cand`.
- Otherwise drop it, and `ans` stays.

```
ans = 0
for b = 29 down to 0:
    cand = ans | (1 << b)
    cnt = number of codes v with (v & cand) == cand
    if cnt >= k: ans = cand
print ans
```

**Why is it correct?** We keep 1 promise: after the step for bit `b`, the bits of `ans` from 29 down to `b` are exactly the bits 29 to `b` of the true answer `A`.

Assume it holds before bit `b` (it does at the start: nothing is decided). Two cases:

- **The check passes.** `k` codes contain `cand`, so a bundle with grade at least `cand` exists. Any grade that agrees with `ans` above `b` but has bit `b` equal to 0 is at most `ans + 2^b - 1 < cand`. So the true answer must have bit `b` equal to 1. Keeping it is right.
- **The check fails.** Fewer than `k` codes contain `cand`. Any bundle whose grade has the higher bits of `ans` and bit `b` would need `k` codes that all contain `cand`. There are none. So the true answer has bit `b` equal to 0. Dropping it is right.

After bit 0 every bit is decided, so `ans = A`. The greedy takes a high bit whenever it can, and the price rule `2^b > 2^b - 1` is what makes that safe. With a different price, for example if low tests were worth more, the greedy would break.

Let's also run the greedy on Example 4, the input that fooled the "bits alone" idea: `k = 2`, codes `3 5 6 0`. Bits 29 down to 3 are in no code. At bit 2, `cand = 4`, and 5 and 6 contain it: 2 codes, so `ans = 4`. At bit 1, `cand = 6`: only the code 6 contains `110`, 1 code, dropped. At bit 0, `cand = 5`: only the code 5 contains `101`, dropped. The answer is 4, the true one. The greedy never adds bit 1 or bit 0, because it asks about them together with bit 2.

**A picture that helps.** Think of the codes as people in a hall. At each bit the hall shrinks: only the codes that contain `cand` may stay. If at least `k` people would still be in the hall, the bit is taken and the others leave. If fewer than `k` would be left, the bit is skipped and nobody leaves. At the end, every code still in the hall contains `ans`, and there are at least `k` of them, so any `k` of them make a best bundle. In Example 1 the hall goes from 6 codes to `{63, 59, 123}` at bit 5, and those 3 stay to the end.

This picture also gives a free speed-up: after a kept bit, the codes that do not contain `ans` can never matter again, so the next passes can skip them. It does not change the worst case, because the hall can stay full, but it is a nice touch.

> **Note:** In C++ and Java, `v & cand == cand` means `v & (cand == cand)`, because `==` binds tighter than `&` there. It compiles and gives nonsense. Always write `(v & cand) == cand`. In Python the order is the other way round and `v & cand == cand` happens to work, which makes the bug even easier to carry over when you switch languages.

**C++.**

```cpp
int ans = 0;
for (int b = 29; b >= 0; b--) {
    int cand = ans | (1 << b);
    int cnt = 0;
    for (int v : a)
        if ((v & cand) == cand) cnt++;
    if (cnt >= k) ans = cand;
}
```

`1 << 29` fits in an `int`, and every `cand` is below `2^30`. There is no overflow anywhere, so `int` is enough.

**Java.**

```java
int ans = 0;
for (int b = 29; b >= 0; b--) {
    int cand = ans | (1 << b);
    int cnt = 0;
    for (int v : a)
        if ((v & cand) == cand) cnt++;
    if (cnt >= k) ans = cand;
}
```

The loop condition is `b >= 0`. Writing `b > 0` is an easy slip that skips bit 0, and then every odd answer comes out 1 too small.

**How fast is it?** 30 bits, and for each bit 1 pass over `n` codes: `30 · 5 · 10^4 = 1.5 · 10^6` checks. That is nothing, even in Python.

**Complexity boxes.** The bundle brute force is `O(C(n, k) · k)`; the grade scan is `O(2^30 · n)`. Could sorting help? The order of the codes as numbers does not match what they share, as the second wrong turn showed. Could a hash map help? We would need to count supersets of `cand`, and a map of exact values does not give that directly. 30 passes of `O(n)` are simple and fast, and we must read all `n` codes anyway, so `O(30 · n)` is as good as we need.

## Writing The Solution

If the hall picture is clear, the code is 8 lines. Sanity checks first:

- Does the loop go from bit 29 **down** to bit 0, including 0?
- Is `cand` built from `ans`, so the check uses all kept bits, not bit `b` alone?
- Is the test `(v & cand) == cand`, with brackets?
- Is the comparison `cnt >= k`, not `cnt > k`? Exactly `k` codes are enough for a bundle.
- Is `ans` changed only when the check passes?
- Does the code print 0 when no bit is ever kept?

**About the input size.** The largest tests have `5 · 10^4` codes of up to 10 digits each, about 550 KB. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`; Java uses the small `In` class with a `BufferedReader`. The output is 1 number, so printing is no concern.

**Test it against the brute force.** A short stress loop helps a lot here. Make random inputs with `n` up to 10 and codes below 16, run the greedy and the "try every bundle" brute force, and compare. Small codes make collisions between bits likely, so the "bits alone" mistake shows up within a few tries. Use codes with only a few bits too, or the answer is almost always 0 and the test proves little.

[[code-tabs]]

The C++, Java and C versions match line by line. The JavaScript version uses the same loop: its bitwise operators work on 32-bit integers, and every code is below `2^30`, so `&`, `|` and `<<` are exact here. With codes up to `2^31` or more, JavaScript would need `BigInt` or a split into 2 halves.

## Testing / Reflection

Let's run the code on Sample 1. We watch only the bits that stay, because those are the steps that change `ans`.

[[visual:best-and-dry-run]]

The bits 5, 4, 3, 1 and 0 stay, and `ans` grows `32, 48, 56, 58, 59`. Bit 6 is dropped because only 2 codes have it, and bit 2 is dropped because only 1 code contains `60`.

**Time complexity:** O(30 · n), 30 passes over the codes, about `1.5 · 10^6` checks at the limits. The grade scan needs up to `5 · 10^13`.

**Space complexity:** O(n) for the codes, and O(1) more.

Interesting observations:

- **A higher bit beats all lower bits together.** This is why "take the bit if you can" is safe, and it is the base of every "best AND / best OR / best XOR from the top bit" greedy.
- **The check is a superset count.** "At least `k` codes contain `cand`" is the same as "there is a bundle whose AND contains `cand`". Turning "does a good bundle exist?" into "how many codes contain this mask?" is the main move.
- **The answer bundle comes for free.** Every code that contains the final `ans` can be in the bundle, and any `k` of them give exactly `ans`. Not more, because `ans` is the best.
- **AND only goes down.** Adding a packet to a bundle can only remove tests. So a bundle of exactly `k` is as good as "at least `k`", and the check `cnt >= k` is the right one.

How we tested it:

- The bundle brute force checked every small test.
- Codes where each bit is held by `k` codes, but by different codes, catch counting bits alone.
- Codes with 1 very large code that shares nothing catch "AND the `k` largest".
- Answers that are odd catch the loop that stops before bit 0.
- Answers with bit 29, and codes equal to `2^30 - 1`, check the top of the range.
- `k = n` checks the case with no choice, and single-bit codes check the answer 0.
- `5 · 10^4` codes with answers far below `2^30` catch the grade scan.

Common mistakes:

- Checking bit `b` alone instead of `ans | (1 << b)`.
- Writing `v & cand == cand` without brackets in C++ or Java.
- `cnt > k` instead of `cnt >= k`.
- Stopping the loop at `b > 0`, or starting it at bit 31 out of habit (in C++ `1 << 31` overflows an `int`).
- Sorting and ANDing the top `k` codes.

Related problems in this chapter: `xor-pair-sum-total` (per-bit counting, but for XOR over all pairs), `or-sum-of-stretches` (per-bit thinking for OR over stretches) and `closest-xor-pair` (an argument about the highest differing bit).

Interview follow-ups:

- **How many bundles reach the best grade?** Let `c` be the number of codes that contain the final `ans`. Every `k` of them give exactly `ans`, and no other bundle does, so the count is `C(c, k)`. For `k = 2` this is the pair count of `best-and-pair`.
- **What if we want the largest OR of `k` packets instead?** OR only grows when packets are added, and the greedy check changes: a bit can come from any 1 packet, so the high-bit idea needs a different test. It is a harder problem; for small `n` it becomes a bitmask search.
- **What if the bundle must be `k` packets next to each other on the shelf?** Then it is a stretch problem: the AND of each window of length `k`, kept with per-bit counts in a sliding window.
- **What if codes have 60 bits?** The same loop from bit 59, with 64-bit numbers (`long long`, `long`) and `1LL << b`.
- **Can it be faster than 30 passes?** With the hall trick each pass reads only the codes still in the hall. In the worst case it is still `O(30 · n)`, which is already linear for fixed bit width.

**Revision card:** for `b` from 29 to 0, `cand = ans | (1 << b)`; if at least `k` codes have `(v & cand) == cand`, set `ans = cand`; O(30 · n); never check a bit alone, never trust the largest codes.

**When a higher bit is worth more than all lower bits together, decide the answer from the top bit down, and test each new bit together with the bits you already kept.**
