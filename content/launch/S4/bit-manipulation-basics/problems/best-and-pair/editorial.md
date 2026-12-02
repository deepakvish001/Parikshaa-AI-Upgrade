## Problem

**Given `n` values `a[i]` below `2^30`, print the largest `a[i] & a[j]` over all pairs `i < j`, and how many pairs `i < j` reach it.**

```
Input:
7
12 9 14 17 7 13 6

Output:
12 3
```

12, 14 and 13 are `1100`, `1110` and `1101` in binary. Any 2 of them share exactly `1100 = 12`, and no pair does better. So the best score is 12, and the 3 pairs `(12, 14)`, `(12, 13)` and `(14, 13)` reach it.

## Understand The Problem

Let's not jump to code. The question has 2 parts, a maximum and a count, and the count is where most solutions break. So let's read it slowly.

- **The input is `n` topic cards,** each a number below `2^30`. Bit `b` is 1 when the student knows topic `b`. Bits are numbered from 0, the lowest bit.
- **A pair's score is the AND of their 2 cards:** the topics both know, each worth `2^b` points.
- **We want the largest score over all pairs `i < j`.** A pair is 2 different positions. 2 students with the same card are still 2 students.
- **We also want how many pairs reach that largest score.** Every pair `i < j` with exactly that score counts once.

**Why is "topic `b` is worth `2^b`" the same as the number `a[i] & a[j]`?** Because a binary number is exactly the sum of `2^b` over its 1 bits. The AND keeps the bits both cards have, so its value is the sum of the points of the shared topics. This also gives the key fact of the whole problem: `2^b` is larger than `2^0 + 2^1 + ... + 2^(b - 1) = 2^b - 1`. **One higher topic beats all the lower topics together.**

> **Note:** In an interview, ask "do equal values at different positions count as different pairs?" and "what if no pair shares anything?" first. Here the answers are yes, and then the best score is 0 and every pair counts, `n(n - 1)/2` of them.

The shape of the solution, before we know it:

```
read n and a[1..n] -> find the best score without trying every pair -> count the pairs that reach it -> print 2 numbers
```

### Questions about the input

- How many students? **From 2 to 2 · 10^5.** So there is always at least 1 pair.
- How large is a card? **From 0 to `2^30 - 1 = 1073741823`.** It fits in an `int`.
- Can cards repeat? **Yes.** Many students can have the same card.
- Can a card be 0? **Yes.** That student knows no topic.

### Questions about the output

- What do we print? **2 numbers on 1 line:** the best score and the number of pairs.
- How large is the best score? **Below `2^30`,** because an AND is never larger than either card.
- How large is the count? **Up to `n(n - 1)/2`,** when every pair ties, for example when all cards are equal. For `n = 2 · 10^5` that is `19999900000`, about `2 · 10^10`. **That needs 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at some cases by hand.

**Example 1:** `12 9 14 17 7 13 6` → `12 3`.

**Why this example?** The largest card, 17, has a topic nobody else has, so it is useless. The best score comes from 3 cards that are all different but share the same 2 high bits, so 3 pairs tie.

**Example 2:** `8 7 6` → `6 1`.

**Why this example?** It breaks the most natural shortcut. The 2 largest cards, 8 and 7, share nothing: `1000 & 0111 = 0`. The best pair is `7 & 6 = 110 = 6`.

**Example 3:** `1 2 4 8 16` → `0 10`.

**Why this example?** No 2 cards share a bit, so the best score is 0 and every one of the `5 · 4 / 2 = 10` pairs reaches it. A count of 0 or 1 here would be wrong.

**Example 4:** `7 7 7 7` → `7 6`.

**Why this example?** All cards equal. Every pair scores 7, so the count is `4 · 3 / 2 = 6`. With `2 · 10^5` equal cards, this case gives the largest count of all.

**Example 5:** `12 13 14 15 4 4` → `14 1`.

**Why this example?** 4 cards share bits 3 and 2, but only 14 and 15 also share bit 1. The answer keeps narrowing down, and only 1 pair is left at the end.

Let's start with the plain way on Example 2, from index 0, trying every pair.

- `(0, 1)`: `8 & 7 = 1000 & 0111 = 0`. Best 0, count 1.
- `(0, 2)`: `8 & 6 = 1000 & 0110 = 0`. Equal to the best: count 2.
- `(1, 2)`: `7 & 6 = 0111 & 0110 = 0110 = 6`. Larger: best 6, count 1.

**The answer is `6 1`.** That is our brute force.

### Brute force

Try every pair `i < j`. Keep the best score so far and how many pairs reach it.

```
best = -1, count = 0
for i = 0 .. n - 1:
    for j = i + 1 .. n - 1:
        v = a[i] & a[j]
        if v > best: best = v, count = 1
        else if v == best: count = count + 1
print best, count
```

It is clearly correct: it looks at every pair once. Starting `best` at `-1` makes the first pair always win, even when its score is 0.

How slow is it? There are `n(n - 1)/2` pairs. For `n = 2 · 10^5` that is about `2 · 10^10`. On our machine the C++ version needs more than 10 seconds for that, against a 1 second limit. It is a fine checker for a few thousand cards.

**A wrong turn first.** The best score is a maximum, so the hand reaches for the largest cards: sort, and take the AND of the 2 largest. On Example 2 that is `8 & 7 = 0`. **But this gives the wrong answer!** The answer is 6. A large card is large because of its top bit, and if no other card has that top bit, the card is worthless in every pair. On Example 1 the same idea picks `17 & 14 = 0`. **Lesson: the AND of a pair is not ordered like the pair's values. What matters is which bits the 2 cards share, starting from the top.**

So let's think bit by bit, from the top, using the key fact: **one higher bit beats all the lower bits together.**

Look at Example 1 in binary:

| card | bit 4 | bit 3 | bit 2 | bit 1 | bit 0 |
|---|---|---|---|---|---|
| 12 | 0 | 1 | 1 | 0 | 0 |
| 9 | 0 | 1 | 0 | 0 | 1 |
| 14 | 0 | 1 | 1 | 1 | 0 |
| 17 | 1 | 0 | 0 | 0 | 1 |
| 7 | 0 | 0 | 1 | 1 | 1 |
| 13 | 0 | 1 | 1 | 0 | 1 |
| 6 | 0 | 0 | 1 | 1 | 0 |

- **Bit 4.** Only 17 has it. No pair can share it, so the answer does not have bit 4. Nothing changes.
- **Bit 3.** 12, 9, 14 and 13 have it: 4 cards. A pair of them scores at least `2^3 = 8`, and any pair without bit 3 scores at most `2^3 - 1 = 7`. So **the best pair must be 2 of these 4 cards,** and the answer has bit 3. From now on, only these 4 are candidates.
- **Bit 2.** Among the candidates, 12, 14 and 13 have it: 3 cards. The same argument: a pair of them scores at least `8 + 4 = 12`, more than any other pair of candidates can reach. The answer has bit 2, and the candidates are now 12, 14 and 13.
- **Bit 1.** Among the candidates, only 14 has it. 1 card cannot make a pair. The answer does not have bit 1, and the candidates stay as they are.
- **Bit 0.** Only 13 has it. The answer does not have bit 0.

The answer is `1100 = 12`, and the candidates are 12, 14 and 13.

Observations:

- **Decide the bits of the answer from the top.** A higher bit decides more than all the lower bits together, so we can never trade it away for lower bits.
- **Keep only the cards that can still be in the best pair.** Once the answer has a bit, a card without that bit is out for good.
- **A bit that fewer than 2 candidates have is simply skipped.** Skipping it does not remove anyone.
- **The candidate list never drops below 2 cards.** We only narrow it when at least 2 cards have the bit.

### Optimal

Here is the greedy:

```
ans = 0
cand = all cards
for b = 29 down to 0:
    withb = the cards in cand that have bit b
    if size of withb >= 2:
        cand = withb
        ans = ans | (1 << b)
c = size of cand
print ans, c * (c - 1) / 2
```

Now the count. **Why is it exactly `c(c - 1)/2`?** 2 facts make it work.

- **Fact 1: the final candidates are exactly the cards that contain every bit of `ans`.** A card leaves the list only at a bit `b` that goes into `ans`, and only if it lacks bit `b`. So every card left has every bit of `ans`. And a card that has every bit of `ans` is never removed, because it has each bit at the moment that bit is chosen.
- **Fact 2: every pair of final candidates scores exactly `ans`.** Both cards contain all bits of `ans`, so their AND contains all bits of `ans` too: as a number, it is at least `ans`. But `ans` is the largest score of any pair (we prove it below), so the AND cannot be larger. A number that contains all bits of `ans` and is not larger than `ans` is `ans` itself.

And the other way round: a pair with score exactly `ans` has 2 cards that both contain every bit of `ans`, so by Fact 1 both are candidates. So the pairs with the best score are exactly the pairs of candidates, and there are `c(c - 1)/2` of them.

**Why is `ans` really the largest score?** It is reached: the candidate list always has at least 2 cards, and any 2 of them score at least `ans`. And nothing beats it: suppose a pair `x, y` scored `v > ans`. Take the highest bit `b` where `v` and `ans` differ. Since `v > ans`, `v` has a 1 there and `ans` a 0. Above `b`, `v` and `ans` agree, so `x` and `y` contain every bit of `ans` above `b`, which means they were both still candidates when the greedy looked at bit `b`. And both have bit `b`, because `v = x & y` has it. So at least 2 candidates had bit `b`, and the greedy would have put bit `b` into `ans`. That is a contradiction. So no pair beats `ans`.

Check Example 5: `12 13 14 15 4 4`. Bit 3: 12, 13, 14, 15 have it, keep them, `ans = 8`. Bit 2: all 4 have it, `ans = 12`. Bit 1: 14 and 15 have it, keep them, `ans = 14`. Bit 0: only 15, skip. 2 candidates, `2 · 1 / 2 = 1` pair: `14 1`. And Example 3: no bit is shared by 2 cards, so no bit is ever taken and nobody is removed, the candidates are all 5 cards, `ans = 0`, and the count is `5 · 4 / 2 = 10`. The case "no pair shares anything" needs no special code.

And Example 2, `8 7 6`, the one that broke the shortcut. Bit 3: only 8 has it, so it is skipped and all 3 cards stay. Bit 2: 7 and 6 have it, so `ans = 4` and the candidates are 7 and 6; the largest card, 8, is now out. Bit 1: 7 and 6 both have it, `ans = 6`. Bit 0: only 7, skip. 2 candidates, 1 pair: `6 1`. The greedy never even looks at which cards are large. It looks at which bits are shared.

**Why exactly "at least 2"?** The rule has 2 halves, and each half guards against a different slip. If we took a bit that only 1 candidate has, `ans` would hold a bit that no pair shares, and no pair would reach it: on Example 1, taking bit 4 because 17 has it would make the answer at least 16, which is impossible. If instead we filtered the list down to that 1 card anyway, we would be left with a single card and no pair at all. So a bit with fewer than 2 candidates is skipped, and the list is left exactly as it was. Both halves come from the same sentence: a score belongs to a pair, so every decision must keep at least 2 cards alive.

**A second wrong turn.** With the greedy in hand, someone counts the pairs as "the cards equal to `ans`, choose 2". On Example 1 no card equals 12 except 12 itself, so the count is 0. **But this gives the wrong answer!** The answer is 3: 13 and 14 have extra bits, and `13 & 14 = 1101 & 1110 = 1100 = 12` still. **Lesson: a best pair needs cards that contain the answer, not cards equal to it. The extra bits of one card are cancelled by the other card.**

**A third trap: the size of the count.** `c(c - 1)` can reach about `4 · 10^10`. In C++ and Java, `int c` makes `c * (c - 1)` an `int` product, and it overflows long before that: at `c = 46342` already. In Java it wraps around silently; in C++ signed overflow is undefined behaviour. So `c` must be 64-bit before the multiplication: `long long kept` in C++ and `long kept` in Java.

> **Note:** The shift `1 << b` is safe in this problem, because `b ≤ 29` and `1 << 29` fits in an `int`. That is the opposite of the 64-bit problems in this chapter. The rule is not "always write `1LL`"; it is "know how far your shift can go". Here the shift is small and the count is the large number.

**Where does the loop start?** At bit 29, because every card is below `2^30`. Our C++, Java and Python references start at the top bit of the largest card instead, which skips bits that no card has, and keeps the dry run short. In C++ the top bit of a nonzero `mx` is `31 - __builtin_clz(mx)`; `__builtin_clz(0)` is undefined, so a largest card of 0 gets `-1` on its own. In Java, `31 - Integer.numberOfLeadingZeros(mx)` is `-1` for `mx = 0` by itself. Starting at 29 is just as correct.

**C++.**

```cpp
int ans = 0;
vector<int> cand = a;
long long kept = (long long)cand.size();
int mx = *max_element(a.begin(), a.end());
int top = mx > 0 ? 31 - __builtin_clz(mx) : -1;
for (int b = top; b >= 0; b--) {
    vector<int> withb;
    for (int x : cand)
        if ((x >> b) & 1) withb.push_back(x);
    if (withb.size() >= 2) {
        cand.swap(withb);
        ans |= 1 << b;   // b <= 29: an int shift is safe
    }
    kept = (long long)cand.size();
}
long long pairs = kept * (kept - 1) / 2;   // 64-bit before multiplying
```

**Java.**

```java
int ans = 0;
int[] cand = a;
int size = n;
long kept = size;
int top = 31 - Integer.numberOfLeadingZeros(mx);   // -1 when mx is 0
int[] withb = new int[n];
for (int b = top; b >= 0; b--) {
    int m = 0;
    for (int i = 0; i < size; i++)
        if (((cand[i] >> b) & 1) == 1) withb[m++] = cand[i];
    if (m >= 2) {
        int[] t = cand; cand = withb; withb = t;
        size = m;
        ans |= 1 << b;   // b <= 29: an int shift is safe
    }
    kept = size;
}
long pairs = kept * (kept - 1) / 2;   // a long before multiplying
```

The Java version keeps 2 arrays and swaps them, so it never allocates inside the loop. The C++ version builds a fresh `withb` each time; that is at most 30 small vectors, which is cheap.

**Complexity boxes.** The brute force is `O(n^2)`. Sorting gives the values in order, but we saw that the order of the values says little about their AND. What we need is a fixed number of passes over the cards: 30 bits, each a pass of `O(n)`, so `O(30 · n)`, about `6 · 10^6` steps at the limits. We cannot do better than `O(n)`, because every card can matter.

## Writing The Solution

If the candidate list and the 2 facts are clear, the code is short. Sanity checks first:

- Does the loop go from the top bit down to bit 0, not up?
- Is a bit taken only when **at least 2** candidates have it?
- When a bit is not taken, is the candidate list left unchanged?
- Is the count `c(c - 1)/2` over the final candidates, not over the cards equal to `ans`?
- Is `c` 64-bit before the multiplication?
- Does an all-zero input work (`top = -1`, no loop, answer `0` and `n(n - 1)/2`)?

**Test it against the brute force.** The all-pairs brute force is the perfect checker for a few hundred cards: it computes both numbers straight from the definition. Random cards rarely tie, so the count is usually 1, which hides counting bugs. So the tests also use few distinct values (many duplicates), cards with dense high bits, cards with 1 bit each, and all-equal cards. The `int` count needs a large test on purpose: only a candidate list of more than 46341 cards overflows it.

**What the int count looks like when it goes wrong.** Take `2 · 10^5` cards that are all 0. The answer is `0 19999900000`. In Java, `int pairs = size * (size - 1) / 2` multiplies `200000 · 199999 = 39999800000` in `int`, which wraps to `1345094336`, and halves it: the program prints `0 672547168`. Nothing crashes and nothing warns.

[[code-tabs]]

The C++ and Java code match step by step: read the cards, find the top bit, then for each bit from the top filter the candidates, take the bit when at least 2 have it, and finally count the pairs of candidates in 64 bits. Python does the same with list comprehensions. The C version starts at bit 29 and swaps 2 arrays like the Java one. In JavaScript the cards are below `2^30`, so its 32-bit bitwise operators are safe on them, and the count is at most about `2 · 10^10`, below `2^53`, so a plain `Number` holds it exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch each bit from the top: how many candidates have it, the answer so far, and the candidates that stay.

[[visual:best-and-dry-run]]

Bit 4 is on 1 card only, so it is skipped. Bit 3 is on 4 cards, so the answer becomes 8 and the candidates are 12, 9, 14, 13. Bit 2 is on 3 of them: the answer becomes 12 and 12, 14, 13 stay. Bits 1 and 0 are on 1 candidate each, so they are skipped. 3 candidates give `3 · 2 / 2 = 3` pairs.

**Time complexity:** 30 passes at most, each over the current candidates, so `O(30 · n)`. For `n = 2 · 10^5` that is about `6 · 10^6` simple steps, against about `2 · 10^10` pairs for the brute force.

**Space complexity:** `O(n)` for the candidate list (2 arrays in Java and C).

A quick hand check on Example 4, `7 7 7 7`: bits 2, 1 and 0 are on all 4 cards, so each one is taken and nobody leaves. The answer is 7, the candidates are all 4 cards, and the count is `4 · 3 / 2 = 6`. Equal cards are the case where the count is largest, and it is also the case that a solution counting only distinct values would get wrong: it would see 1 value and print 0 pairs.

Interesting observations:

- **A higher bit beats all the lower bits together.** That one fact makes the greedy safe: we never need to give up a high bit for lower ones.
- **The greedy builds the answer and the proof at the same time.** Each step says "the best pair must come from these cards".
- **The count comes for free.** The final candidates are exactly the cards that contain the answer, and every pair of them ties.
- **"Contains" is not "equals".** A card can have extra bits and still be part of a best pair.
- **Value order is not AND order.** The largest values can be the worst partners.
- **The candidate list only shrinks.** A card that leaves never comes back, and each bit is decided once, which is why 30 passes over the cards are enough.

How we tested it:

- The all-pairs brute force checked every small test.
- Example 2 and the trap tests, where the 2 largest cards share nothing, catch the "2 largest" shortcut.
- Example 1 and tests with dense high bits, where best pairs have extra bits, catch counting only equal cards.
- All-equal and all-zero inputs with `2 · 10^5` cards give counts near `2 · 10^10` and catch the `int` count.
- Cards with 1 bit each, and inputs where no 2 cards share a bit, check the answer 0 with every pair counted.
- `2 · 10^5` cards catch the `O(n^2)` brute force, which takes more than 6 times the limit.

Common mistakes:

- Taking the AND of the 2 largest values.
- Taking a bit when only 1 candidate has it.
- Removing cards when a bit is skipped.
- Counting only the cards equal to the answer.
- Computing `c(c - 1)/2` in an `int`.
- Calling `__builtin_clz(0)` when every card is 0.

Related problems in this chapter: `common-feature-flags` (the AND and the OR over all cards, and per-bit counts), `highest-bit-of-ids` (the top bit, used here to start the loop) and `thrice-seen-but-one` (another problem solved by looking at 1 bit column at a time).

Interview follow-ups:

- **What is the largest AND of `k` cards instead of 2?** The same greedy with "at least `k` candidates" in place of 2; the count becomes `C(c, k)`.
- **What is the largest OR of a pair?** A different problem: OR does not filter, and a greedy from the top does not work as simply. With values below `2^20` you can use a "best superset" table; in general it is much harder than AND.
- **What is the largest XOR of a pair?** Use a binary trie of the cards and, for each card, walk down choosing the opposite bit when it exists: `O(30 · n)`.
- **What if the cards are 64-bit?** Loop over 64 bits and use `1LL << b` (C++) or `1L << b` (Java) for the answer; the counting proof does not change.
- **What if you also need 1 best pair's positions?** Keep the positions with the cards in the candidate list, and print the first 2 that are left.

**Revision card:** from bit 29 down, if at least 2 candidates have bit `b`, set it and keep only them; the final candidates are the cards that contain the answer; every pair of them scores exactly the answer; count `c(c - 1)/2` in 64 bits; never the 2 largest values, never only the equal cards.

**When a pair's score is built from bits, decide the bits from the top: keep only the cards that can still reach the best, and the cards that are left tell you both the answer and how many pairs reach it.**
