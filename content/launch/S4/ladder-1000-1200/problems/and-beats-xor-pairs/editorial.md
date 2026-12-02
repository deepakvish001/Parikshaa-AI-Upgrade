## Problem

**Given `t` lists of fitness codes, count for each list the pairs `i < j` with `a[i] AND a[j] ≥ a[i] XOR a[j]`. A list can have up to `2 · 10^5` codes, each from 0 to 10^9.**

```
Input:
2
5
4 6 1 7 2
3
0 0 5

Output:
3
1
```

In list 1 the steady pairs are (4, 6), (4, 7) and (6, 7). In list 2 the only steady pair is the 2 zeros: `0 AND 0 = 0` and `0 XOR 0 = 0`, and "at least" allows equality.

## Understand The Problem

The statement is short, but it hides the whole problem inside 1 comparison. Before thinking about speed, let's make sure we can judge a single pair with our eyes, without a computer.

Write a few codes in binary:

```
4 = 100
6 = 110
1 = 001
7 = 111
2 = 010
```

`4 AND 6` keeps the bits that are 1 in both: `100`, which is 4. `4 XOR 6` keeps the bits that are 1 in exactly 1 of them: `010`, which is 2. Since 4 ≥ 2, the pair is steady.

`1 AND 2` is `000` = 0, and `1 XOR 2` is `011` = 3. Since 0 < 3, the pair is not steady.

So far it is just arithmetic. The real question is: **is there a simple rule that tells us, for any 2 codes, which side wins?** If there is, we may not need to look at pairs at all.

Some details that change the output:

- **Each list is separate.** We print 1 number per list, and the counts start again from 0 for every list.
- **Pairs are of positions, not of values.** If the code 5 appears twice, those are 2 players, and (5, 5) is a pair: `5 AND 5 = 5` and `5 XOR 5 = 0`, so it is steady.
- **The comparison is "≥", not ">".** When AND equals XOR, the pair counts.
- **0 is allowed as a code.** That looks like a small detail, but it is the one that breaks most first attempts. Keep it in mind.

The shape of the solution, before we know it:

```
for each list: read the codes -> count the steady pairs -> print the count
```

### Questions about the input

- How many lists? **Up to 10^4.** So any work we do "per list" must be small, not "per possible value".
- How long is a list? **Up to 2 · 10^5,** and all lists together also have at most 2 · 10^5 codes.
- How big is a code? **From 0 to 10^9.** That is less than 2^30 = 1073741824, so every code fits in 30 bits, and in an `int`.
- Can a code be 0? **Yes.** It needs its own thought.

### Questions about the output

- How big can a count get? **If all 2 · 10^5 codes are steady with each other, the count is `2 · 10^5 · (2 · 10^5 - 1) / 2`, about 2 · 10^10.** That does not fit in a 32-bit `int` (its limit is about 2.1 · 10^9). We need `long long` in C++ and `long` in Java.
- What if a list has 1 player? **Then there is no pair, and we print 0.**

> **Note:** A count of pairs is about `n^2 / 2`. Whenever `n` can pass about 65000, that count can pass the `int` limit, even when every input number is small. Decide the type of the answer from the answer's size, not from the input's size.

Now we know the task. Let's find the rule.

## Coming Up With The Solution

The statement never says what kind of tool this is. The clues are in the statement itself: **2 bitwise operations compared with each other**, **values up to 10^9 (30 bits)** and **`n` up to 2 · 10^5 with a count of pairs**. A count of pairs with `n = 2 · 10^5` says "do not loop over pairs". Bitwise operations compared by size say "look at the highest bit, because the highest bit decides which number is bigger". Those 2 clues together point to the tools of the S4 chapter on bit manipulation basics: finding the highest set bit, and then counting.

Let's work out examples first.

**Example 1:** `4 6 1 7 2` → 3.

**Why this example?** It mixes codes with different lengths in binary (1 bit, 2 bits, 3 bits). The 3 steady pairs are all among the 3-bit codes 4, 6 and 7. That is the pattern we want to discover.

**Example 2:** `1 2 4 8` → 0.

**Why this example?** Every code is a different power of two. Every AND is 0 and every XOR is positive, so nothing is steady. A rule that groups codes by something like "number of 1 bits" would wrongly pair them all, since each has exactly 1 one bit.

**Example 3:** `0 0 5` → 1.

**Why this example?** It has the code 0 twice. `0 AND 0 = 0 = 0 XOR 0`, so equality makes the pair steady. And `0` with `5` is not steady. Any rule we find must handle 0 correctly.

Let's start from index 0 on Example 1 and check all 10 pairs by hand, writing the AND and the XOR:

- (4, 6): AND 4, XOR 2. Steady.
- (4, 1): AND 0, XOR 5. Not steady.
- (4, 7): AND 4, XOR 3. Steady.
- (4, 2): AND 0, XOR 6. Not steady.
- (6, 1): AND 0, XOR 7. Not steady.
- (6, 7): AND 6, XOR 1. Steady.
- (6, 2): AND 2, XOR 4. Not steady.
- (1, 7): AND 1, XOR 6. Not steady.
- (1, 2): AND 0, XOR 3. Not steady.
- (7, 2): AND 2, XOR 5. Not steady.

3 steady pairs. Look at (6, 2): they share a 1 bit (`110` and `010` share the middle bit), and still the pair is not steady. So "sharing some bit" is not the rule. What do 4, 6 and 7 have in common that 1 and 2 do not? **They all have their leftmost 1 in the same place, the bit worth 4.**

Observations:

- **The leftmost 1 of a number decides its size first.** A number whose leftmost 1 is at bit `k` is at least `2^k` and less than `2^(k+1)`.
- **If 2 codes have their leftmost 1 at the same bit `k`,** the AND has that bit (both have it), and the XOR does not (it is 1 in both, so XOR gives 0). The AND is at least `2^k`. The XOR has only lower bits, so it is less than `2^k`. **The AND wins.**
- **If the leftmost 1s are at different bits, say `k` for one code and lower for the other,** the XOR has bit `k` (only 1 code has it), so the XOR is at least `2^k`. The AND cannot have bit `k` or anything above it, so it is less than `2^k`. **The XOR wins.**
- **The code 0 has no 1 at all.** With another 0: AND 0, XOR 0, equal, steady. With any positive code: AND 0, XOR that code, not steady. So 0 behaves like a group of its own.

So the rule is: **a pair is steady exactly when both codes have the same bit length**, where the bit length of 0 is 0. The bit length is the number of binary digits up to and including the leftmost 1: 1 has length 1, 2 and 3 have length 2, 4 to 7 have length 3, and so on.

### Brute force

The plain way checks every pair.

```
for each list:
    ans = 0
    for i = 0 to n - 1:
        for j = i + 1 to n - 1:
            if (a[i] & a[j]) >= (a[i] ^ a[j]): ans = ans + 1
    print ans
```

It is clearly correct: it applies the statement's comparison to every pair once. There is 1 trap even here: in C++ and Java, `&` and `^` have **lower precedence** than `>=`. Writing `a[i] & a[j] >= a[i] ^ a[j]` without brackets means `a[i] & (a[j] >= a[i]) ^ a[j]`, which is nonsense. The brackets are required.

How slow is it? A list of `n` codes has `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about **2 · 10^10 pair checks**. Even at 10^9 simple steps per second, that is 20 seconds, and the limit is 1 second. Our tests have a single list with 2 · 10^5 codes, so the brute force really fails there. On small lists it is our checker, `brute.py`.

### Optimal

With the rule, we never need to look at a pair. We only need to know, for each bit length, how many codes have it. If `c` codes share a bit length, every pair among them is steady and no pair with an outside code is. They give `c · (c - 1) / 2` steady pairs.

There are only 31 possible bit lengths here: 0 (for the code 0) up to 30 (codes below 2^30). So an array `cnt` of size 32 is enough.

There are 2 equal ways to finish:

1. Count first, then add `c · (c - 1) / 2` for every group.
2. Walk the codes once. For each new code with bit length `b`, it makes a steady pair with every earlier code of length `b`, which is `cnt[b]` pairs. So do `ans += cnt[b]`, then `cnt[b]++`.

Both give the same total, because `0 + 1 + 2 + ... + (c - 1) = c · (c - 1) / 2`. We use the second one in the code, since it never multiplies and it shows the counting step by step.

Let's walk Example 1 with the second way. `cnt` starts as all zeros, `ans = 0`.

- Code 4, binary `100`, bit length 3. `cnt[3]` is 0, so `ans` stays 0. Now `cnt[3] = 1`.
- Code 6, `110`, length 3. `cnt[3]` is 1: 6 pairs with 4. `ans = 1`, `cnt[3] = 2`.
- Code 1, `1`, length 1. `cnt[1]` is 0. `ans = 1`, `cnt[1] = 1`.
- Code 7, `111`, length 3. `cnt[3]` is 2: 7 pairs with 4 and 6. `ans = 3`, `cnt[3] = 3`.
- Code 2, `10`, length 2. `cnt[2]` is 0. `ans = 3`, `cnt[2] = 1`.

We print 3, the same as the hand check of all 10 pairs.

Then Example 3, the list `0 0 5`:

- Code 0, length 0. `cnt[0]` is 0. `ans = 0`, `cnt[0] = 1`.
- Code 0, length 0. `cnt[0]` is 1: the 2 zeros are steady. `ans = 1`.
- Code 5, `101`, length 3. `cnt[3]` is 0 (a new list starts with a new `cnt`). `ans = 1`.

We print 1.

**How do we find the bit length?** Every language has a fast way:

- Python: `x.bit_length()`, and `(0).bit_length()` is 0.
- Java: `32 - Integer.numberOfLeadingZeros(x)`, which is 0 for `x = 0`, because `numberOfLeadingZeros(0)` is 32.
- C++: `32 - __builtin_clz(x)` for `x > 0`. **`__builtin_clz(0)` is undefined behaviour**, so 0 must be handled with an `if` first.
- Any language: shift right until the number becomes 0, and count the shifts. At most 30 shifts per code.

**Why is it correct?** We proved above that a pair is steady exactly when both codes have the same bit length (with 0 as its own length). So the steady pairs are exactly the pairs inside the groups of equal length. When code `i` is processed, `cnt[b]` holds the number of earlier codes in its group, and adding it counts each pair inside the group exactly once, at the moment its second member arrives. Every pair is counted once, and only steady pairs are counted.

Now the tempting wrong turns.

The first is the zero. A very common way to find the highest bit is to scan from the top:

```
for b = 29 down to 0:
    if bit b of x is 1: cnt[b]++, stop
```

On Example 1 this works. **But this gives the wrong answer!** On Example 3, the code 0 has no bit set, so the scan never stops on anything, and 0 is put in no group at all. The 2 zeros are never counted, and the program prints 0 instead of 1. The lesson: when your method looks for "the first 1", ask what happens when there is no 1. Here 0 needs its own group, and that group is real, because `0 ≥ 0`.

The second wrong turn is the type. After grouping, a learner writes `int c = cnt[b]; ans += c * (c - 1) / 2;`. With `ans` as `long`, it looks safe. But `c * (c - 1)` is computed in `int` before it is added. With `c = 2 · 10^5`, the product is about 4 · 10^10, far above 2.1 · 10^9, and it wraps around to a wrong number. The fix is to make the multiplication 64-bit: `(long) c * (c - 1) / 2`, or store `cnt` as `long`, or use the "add as you go" way, which only adds.

> **Note:** In Java and C++, `long ans = c * (c - 1)` does **not** make the multiplication 64-bit. The right side is computed in `int` first, and only the wrapped result is widened. Put the cast on a factor: `(long) c * (c - 1)`.

The third wrong turn is grouping by the wrong thing. "Number of 1 bits" (popcount) looks like a natural guess. Example 2 kills it: 1, 2, 4 and 8 all have 1 one bit, yet no pair is steady. Testing a guessed rule on a handful of pairs, as we did above, is the fastest way to catch this.

**C++: count per bit length, 64-bit answer, 0 handled before `__builtin_clz`.**

```cpp
long long cnt[32] = {0};
long long ans = 0;
for (int i = 0; i < n; i++) {
    unsigned int x = (unsigned int)a[i];
    int b = (x == 0) ? 0 : 32 - __builtin_clz(x);
    ans += cnt[b];
    cnt[b]++;
}
cout << ans << "\n";
```

The array `cnt` is declared inside the loop over lists, so every list starts from zeros. If you declare it once outside, you must clear it for every list, or pairs from different lists get mixed.

**Java: the same with `long`.**

```java
long[] cnt = new long[33];
long ans = 0;
for (int i = 0; i < n; i++) {
    int x = a[i];
    int b = 32 - Integer.numberOfLeadingZeros(x);
    ans += cnt[b];
    cnt[b]++;
}
out.append(ans).append('\n');
```

In Java no `if` is needed: `Integer.numberOfLeadingZeros(0)` is 32, so the code 0 gets `b = 0`, its own group.

## Writing The Solution

Sanity checks first:

- Is the answer a 64-bit integer, `long long` or `long`?
- Does the code 0 get its own group, and is that group counted?
- Is `cnt` fresh (all zeros) for every list?
- Is the bit length of 0 computed without `__builtin_clz(0)`?
- Do we print 1 line per list, even for a list with 1 player?

[[code-tabs]]

All 5 programs read every list, compute the bit length of each code, and add the number of earlier codes with the same length. C++ and C use `long long`, Java uses `long`. The C version finds the bit length by shifting right, which needs no special case for 0. JavaScript uses `Math.clz32`, and its numbers stay exact up to 2^53, far above 2 · 10^10. Java reads with the `In` reader, because 2 · 10^5 numbers through `Scanner` can be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the groups fill.

[[visual:steady-pairs-dry-run]]

In list 1, only the codes of bit length 3 (4, 6 and 7) add anything: 0, then 1, then 2. In list 2 the second 0 adds 1, and 5 adds nothing.

**Time complexity:** O(n) per list, plus O(1) work to find each bit length (O(30) with the shifting loop). Over all lists that is about 2 · 10^5 steps, against 2 · 10^10 for the brute force.

**Space complexity:** O(1) besides the input: 32 counters.

Interesting observations:

- **The highest bit decides comparisons.** Whenever 2 bitwise results are compared by size, look at the highest bit where they can differ.
- **Same top bit means AND wins, different top bit means XOR wins.** There is no third case, except both codes being 0.
- **A count of pairs inside groups is `c · (c - 1) / 2`, or "add the group's count so far".** The second form never multiplies, so it never overflows in the multiplication.
- **0 is a real group here.** A method that looks for "the first 1" silently drops it.

How we tested it:

- The brute force, checking every pair, verified every small test.
- Lists made only of zeros, or with zeros mixed with 1s, catch the skipped zero.
- A single list of 2 · 10^5 codes all with the same bit length makes the answer about 2 · 10^10, which catches an `int` count and the `int` product `c * (c - 1)`.
- The same list makes the pair loop do about 2 · 10^10 checks, so it times out.
- Powers of two catch a popcount rule. Codes like 536870911 and 536870912 check the edge of a bit length.
- 10^4 short lists in 1 input check that every list starts from a fresh `cnt` and prints its own line.

Common mistakes:

- **Dropping the code 0.** A top-down scan for the first 1 never places it. This is a bit-manipulation-basics trap: always ask what your bit trick does for 0.
- **Overflow.** The count, or `c * (c - 1)`, in 32 bits. This is the first of the stage's 10 common mistakes, and the `(long) a * b` placement mistake: the cast must be on a factor, not on the result.
- **`__builtin_clz(0)` in C++.** It is undefined, so test `x == 0` first.
- **Missing brackets.** `a & b >= a ^ b` compares first and ANDs later.
- **Reusing `cnt` across lists** without clearing it.
- **Guessing the rule from 1 example.** Popcount looks right on some lists and fails on powers of two.

Related problems in this ladder: `double-triple-equal-scores` (another problem where you strip numbers down to a core part and compare) and `same-parity-coach-split` (where a parity check, a 1-bit question, decides everything).

Interview follow-ups:

- **What if the rule were AND > XOR, strictly?** Then the zero group gives no pairs, because `0 > 0` is false. Every other group stays the same.
- **What if you had to count pairs with AND ≤ XOR?** That is every pair minus the steady ones, plus the pairs where both are equal (only the zero pairs). Total pairs are `n · (n - 1) / 2`.
- **What about OR against XOR?** `a OR b ≥ a XOR b` is always true, since OR has every bit that XOR has. The answer is all pairs.
- **What if the codes were 64-bit?** The same rule, with 65 groups. Use `64 - __builtin_clzll(x)` in C++ and `Long.numberOfLeadingZeros` in Java.
- **What if you also had to print 1 steady pair?** Keep the first index seen in each group. The first group that reaches 2 codes gives a pair.

**Revision card:** steady ⇔ same bit length; 0 is its own group and pairs with 0; count per length, add `cnt[b]` before `cnt[b]++`; 64-bit answer; O(n).

**When 2 bitwise results are compared by size, the highest bit decides: find it, group by it, and count pairs inside the groups.**
