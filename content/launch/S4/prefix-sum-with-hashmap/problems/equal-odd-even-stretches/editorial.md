## Problem

**Given `n` readings `a[1..n]` (some negative), count the stretches of readings in a row that have as many odd readings as even readings. A negative reading like -7 is odd; 0 and -4 are even.**

```
Input:
6
3 -4 -7 2 0 5

Output:
7
```

Mark each reading: 3 odd, -4 even, -7 odd, 2 even, 0 even, 5 odd. The balanced stretches are readings 1 to 2, 2 to 3, 3 to 4, 5 to 6 (one odd and one even each), 1 to 4 and 3 to 6 (two of each), and 1 to 6 (three of each). That is 7.

## Understand The Problem

Let's not jump to code. Let's first pin down what "odd" means for these readings, because the numbers can be negative, and then what we are counting.

A reading is **odd** if it is not a multiple of 2, and **even** if it is. In maths that is simple: -7 is odd because `-7 = 2 · (-4) + 1`, and -4 is even because `-4 = 2 · (-2)`. 0 is even. The sign plays no part. What we must be careful about is how a program asks the question, and we will come back to that.

Here is the reason, in short. When a language divides -7 by 2, it must pick a whole quotient. C++, Java, C and JavaScript cut toward 0: `-7 / 2` is -3, and then the remainder is `-7 - 2 · (-3) = -1`. Python rounds down: `-7 // 2` is -4, and the remainder is `-7 - 2 · (-4) = 1`. Both are honest answers to "what is left over", they just pick different quotients. For our question, "is anything left over?", both work, as long as we ask "is the remainder not 0?" and not "is the remainder 1?".

A **stretch** is readings `l` to `r` with `l ≤ r`. It is **balanced** if the number of odd readings in it equals the number of even readings. We count all balanced stretches.

The details that decide the output:

- **Only odd or even matters.** The size of a reading, 3 or 999999999, never changes the answer. So the problem is really about a list of two kinds of marks.
- **A balanced stretch has even length.** If it has `t` odd and `t` even readings, its length is `2t`. A single reading can never be balanced, and `t` must be at least 1, so the empty stretch does not count.
- **We count stretches, not readings.** The same reading belongs to many balanced stretches. In the example, reading 3 is in 5 of the 7.
- **The count can be huge.** With odd and even readings alternating, every stretch of even length is balanced. That is about `n^2 / 4` stretches, about 10^10 for `n = 2 · 10^5`, far above 2^31 - 1.

The shape of the solution, before we know it:

```
read n, a -> mark each reading odd or even -> for every stretch (l, r): odd count == even count? -> count the yes answers -> print
```

> **Note:** When a problem says "as many X as Y", write the condition as "(number of X) - (number of Y) = 0". A difference that must be 0 is a sum that must be 0, and sums of stretches are what prefix sums are for.

### Questions about the input

- How many readings? **From 1 to 2 · 10^5.**
- How big is a reading? **From -10^9 to 10^9.** Negative, zero and positive. Only the parity matters.
- Can all readings be odd, or all even? **Yes.** Then the answer is 0.

### Questions about the output

- Is there always an answer? **Yes,** a count, possibly 0.
- How big can it be? **About `n^2 / 4`, so 10^10.** It needs 64 bits: `long long` in C++, `long` in Java.
- Is it unique? **Yes.**

Short questions, but they fix two things: a careful odd test, and a 64-bit counter.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 6`, readings `3 -4 -7 2 0 5` → `7`.

**Why this example?** It has negative odd and negative even readings, and the zero reading, which is even. Balanced stretches of length 2, 4 and 6 all appear, and several of them overlap. It is small enough to list by hand and big enough to show a pattern.

**Example 2:** `n = 3`, readings `2 -4 0` → `0`.

**Why this example?** Every reading is even, so nothing is balanced. It checks that we print 0 and do not count empty stretches.

**Example 3:** `n = 4`, readings `1 2 3 4` → `4`.

**Why this example?** Odd and even alternate, the case with the most balanced stretches for its size. The stretches of length 2 (three of them) and the whole list are balanced: 4.

Let's start from index 0 on Example 1 and count stretch by stretch, by start. Write O for odd and E for even: `O E O E E O`.

- `l = 1`: lengths 2 (O E) yes, 4 (O E O E) yes, 6 (O E O E E O) yes. Odd lengths can never be balanced. **3 so far.**
- `l = 2`: length 2 (E O) yes, length 4 (E O E E) no: 1 odd, 3 even. **4 so far.**
- `l = 3`: length 2 (O E) yes, length 4 (O E E O) yes. **6 so far.**
- `l = 4`: length 2 (E E) no.
- `l = 5`: length 2 (E O) yes. **7.**

The answer is 7. We kept two running counts for each start. That is the brute force.

Observations:

- **Only the pattern of O and E matters.** We can replace each reading by its kind right after reading it.
- **"As many odd as even" is "(odd) - (even) = 0".** Give each odd reading +1 and each even reading -1. Then a stretch is balanced exactly when its sum is 0.
- **Sums of stretches are differences of prefixes.** With `bal[0] = 0` and `bal[i] = bal[i - 1] + (+1 or -1)`, the sum of `l..r` is `bal[r] - bal[l - 1]`.
- **The answer is a count of pairs,** about `n^2 / 4` at most. We must count pairs without listing them.

### Brute force

Try every start, extend the end, and keep the two counts, or just their difference.

```
ans = 0
for l = 1 to n:
    diff = 0
    for r = l to n:
        if a[r] is odd: diff = diff + 1 else: diff = diff - 1
        if diff == 0: ans = ans + 1
print ans
```

It is correct: every stretch is visited exactly once, and `diff` is the number of odd readings minus the number of even readings in it.

How slow is it? It visits all `n(n + 1) / 2` stretches: about **2 · 10^10** for `n = 2 · 10^5`. Each step is cheap, an add and a compare, but 2 · 10^10 of them still take close to 20 seconds in C++, and the limit is 1 second. On small tests it is our checker, `brute.py`.

The brute force already uses the +1/-1 idea in its `diff`. What it lacks is a way to count many stretches at once.

Two small speed-ups come to mind, and it is worth seeing why they are not enough. The first: skip odd lengths, since they can never be balanced. That halves the work to about 10^10 steps, still far too many. The second: precompute `odd[i]`, the number of odd readings among the first `i`, so that any stretch is checked in O(1) as `2 · (odd[r] - odd[l - 1]) = r - l + 1`. That is a nice formula, but it still checks the stretches one by one, and there are about 2 · 10^10 of them. Both ideas make each step cheaper; neither reduces the number of steps. The count itself can be 10^10, so any method that finds the balanced stretches one at a time is already too slow. We need to add many of them with one operation.

### Optimal

Let's follow the observations to the end. Turn each reading into `+1` (odd) or `-1` (even), and walk the running balance:

```
bal[0] = 0
bal[i] = bal[i - 1] + (a[i] is odd ? +1 : -1)
```

The stretch `l..r` is balanced when its sum is 0:

```
bal[r] - bal[l - 1] = 0   <=>   bal[l - 1] = bal[r]
```

So **a balanced stretch is a pair of equal balances**, one before the stretch and one at its end. Counting balanced stretches is counting pairs `(d, r)` with `d < r` and `bal[d] = bal[r]`, where `d = l - 1` runs over `0..n - 1`.

Picture the balance as a walk on a number line that starts at 0 and steps right on an odd reading and left on an even one. A balanced stretch is a part of the walk that ends where it started. Every time the walk comes back to a point it visited before, it closes one balanced stretch for each earlier visit.

Counting equal pairs is a map job. Walk `i = 1..n`. Keep `cnt`, a map from a balance to **how many earlier positions** (`bal[0..i - 1]`) had it. At position `i`, every earlier position with the same balance closes one balanced stretch ending at `i`. So `ans += cnt[bal]`, and then `cnt[bal] = cnt[bal] + 1` for the positions after it. The map starts as **`{0: 1}`**: before the first reading the balance is 0, and that position is the left side of every balanced stretch that starts at reading 1.

Let's walk Example 1. `cnt = {0: 1}`, `ans = 0`.

- Reading 1 is 3, odd: `bal = 1`. `cnt[1] = 0`, `ans = 0`. Now `cnt[1] = 1`.
- Reading 2 is -4, even: `bal = 0`. `cnt[0] = 1`, `ans = 1` (readings 1 to 2). Now `cnt[0] = 2`.
- Reading 3 is -7, odd: `bal = 1`. `cnt[1] = 1`, `ans = 2` (readings 2 to 3). Now `cnt[1] = 2`.
- Reading 4 is 2, even: `bal = 0`. `cnt[0] = 2`, `ans = 4` (readings 1 to 4 and 3 to 4). Now `cnt[0] = 3`.
- Reading 5 is 0, even: `bal = -1`. `cnt[-1] = 0`, `ans = 4`. Now `cnt[-1] = 1`.
- Reading 6 is 5, odd: `bal = 0`. `cnt[0] = 3`, `ans = 7` (readings 1 to 6, 3 to 6 and 5 to 6). Now `cnt[0] = 4`.

The answer is 7, the same 7 stretches as by hand, each counted once at its last reading.

> **Note:** In every "count stretches with a prefix map" loop the order inside the step is fixed: first add `cnt[key]` to the answer, then increase `cnt[key]`. Adding first means we pair the new position only with older ones. Increasing first would pair it with itself too, which is the empty stretch, and it would be counted once at every reading.

Example 3 is the walk that bounces: `1 2 3 4` gives balances `1, 0, 1, 0` after the starting 0. Position 0 is visited at indexes 0, 2 and 4, and position 1 at indexes 1 and 3. So the answer is `3 · 2 / 2 + 2 · 1 / 2 = 3 + 1 = 4`. In general, if a balance is visited `c` times, it gives `c(c - 1) / 2` balanced stretches, and the running map adds them up one visit at a time: `0 + 1 + 2 + ... + (c - 1)`.

How big can the map get? The balance moves by exactly 1 at each reading, so after `i` readings it lies between `-i` and `i`. Over the whole list there are at most `2n + 1` different balances, and often far fewer, because a walk that drifts one way never revisits most of its old spots. On Example 1 the map ends as `{-1: 1, 0: 4, 1: 2}`, and the values add up to 7, the number of positions `0..6`. That is a quick self-check for any run: the values in `cnt` always add up to the number of positions seen so far.

Now the tempting wrong turns.

The first is the odd test. Most of us learned "odd means `x % 2 == 1`". In Python that is right even for negatives, because `-7 % 2` is 1 there. **But in C++, Java, C and JavaScript, `-7 % 2` is -1.** These languages round the quotient toward 0, so the remainder takes the sign of the left side. Then `-7 % 2 == 1` is false, and -7 is counted as even. On Example 1, -7 becomes "even": the marks turn into `O E E E E O`, the balances into `1, 0, -1, -2, -3, -2`, and the program finds only 2 balanced stretches instead of 7. **This gives the wrong answer!** And nothing looks odd on a test with only positive readings. The lesson: test odd with **`x % 2 != 0`**, which is right in every language, because the remainder of an odd number is 1 or -1, never 0. Another safe test is `(x & 1) == 1`, which looks at the lowest bit; it works for negative numbers in two's complement.

> **Note:** In C++, Java, C and JavaScript, the sign of `x % 2` follows `x`. "Is it odd?" is `x % 2 != 0`. "Is it even?" is `x % 2 == 0`. Never compare a remainder with 1 when `x` can be negative.

The second wrong turn is to forget `{0: 1}`. Then the position before the first reading is not in the map, and every balanced stretch that starts at reading 1 is lost. On Example 1 those are readings 1 to 2, 1 to 4 and 1 to 6, and the program prints 4. The lesson is the same as in every counting problem of this chapter: the empty prefix is a real position.

The third wrong turn is an `int` counter. On the small examples nothing goes wrong. On 2 · 10^5 alternating readings the answer is exactly 10,000,000,000, and an `int` wraps around after 2,147,483,647. The balance itself is small, between `-n` and `n`, so an `int` is fine for the balance and for the map's values. Only `ans` must be 64-bit.

A fourth idea is a sliding window: "grow while odd and even are close, shrink otherwise". It has no rule that works. A stretch with 3 odd and 1 even can become balanced if 2 even readings follow, so we cannot drop it, and we cannot know in advance. Counting problems where the condition is an exact equality almost always want prefixes, not windows.

**Why is it correct?** At position `i`, `cnt[b]` is the number of positions `d` in `0..i - 1` with `bal[d] = b`. Each such `d` gives the stretch `d + 1..i`, whose sum `bal[i] - bal[d]` is 0, so it is balanced, and every balanced stretch ending at `i` has such a `d`. So `ans += cnt[bal[i]]` adds exactly the balanced stretches ending at `i`. Every stretch has one last reading, so the total counts each one exactly once.

**C++: `a % 2 != 0` for odd, an `int` balance, a 64-bit answer.**

```cpp
unordered_map<int, long long> cnt;
cnt[0] = 1;
int bal = 0;
long long ans = 0;
for (int i = 1; i <= n; i++) {
    bal += (a[i] % 2 != 0) ? 1 : -1;
    long long c = cnt[bal];
    ans += c;
    cnt[bal] = c + 1;
}
cout << ans << "\n";
```

`cnt[bal]` with a new key inserts 0 and returns it, which is exactly the count for a balance never seen before.

**Java: the same with `HashMap<Integer, Integer>`.**

```java
HashMap<Integer, Integer> cnt = new HashMap<>();
cnt.put(0, 1);
int bal = 0;
long ans = 0;
for (int i = 1; i <= n; i++) {
    bal += (a[i] % 2 != 0) ? 1 : -1;
    int c = cnt.getOrDefault(bal, 0);
    ans += c;
    cnt.put(bal, c + 1);
}
System.out.println(ans);
```

The balance is an `int`, so here the key type is `Integer`, and the start entry `cnt.put(0, 1)` matches it. A balance is seen at most `n + 1` times, so the map's values fit in `Integer`. Only `ans` is `long`.

Because the balance stays between `-n` and `n`, a plain array of size `2n + 1` can replace the map: store the count of balance `b` at index `b + n`. That is what our C solution does, and it is faster than any hash map. We still show the map version in C++ and Java, because it is the pattern of this chapter, and because it keeps working when the key is not a small number, as in `stretches-divisible-by-k`.

## Writing The Solution

If the +1/-1 walk is clear, this part is short. Sanity checks first:

- Is "odd" tested with `a % 2 != 0`, not `a % 2 == 1`?
- Does an odd reading add 1 and an even reading subtract 1?
- Does the map start with `{0: 1}`?
- Is the count of the current balance added before it is increased?
- Is the answer 64-bit?
- If you use an array, is the index shifted by `n` so a negative balance fits?

[[code-tabs]]

The Python, C++, Java and JavaScript programs walk the readings once with a map from balance to count. In JavaScript, `-7 % 2` is -1 as in C++, so it also tests `!== 0`, and the answer, at most about 10^10, is exact in a plain number. The C program uses an array of size `2n + 1` shifted by `n`. Java reads the input with the `In` reader.

## Testing / Reflection

Let's run the code on Example 1 and watch the walk return to its old spots.

[[visual:odd-even-dry-run]]

The balance goes 1, 0, 1, 0, -1, 0. Each step adds the number of earlier visits to the same spot: 0, 1, 1, 2, 0 and 3. The total is 7.

**Time complexity:** O(n) on average. Each reading costs one parity test, one addition and two map operations. For `n = 2 · 10^5` that is about 10^6 simple steps, against 2 · 10^10 for the brute force.

**Space complexity:** O(n): the balance takes at most `2n + 1` different values, so the map or the array holds at most that many counts.

Interesting observations:

- **"As many X as Y" is a sum of +1 and -1 equal to 0.** That one transform turns a counting condition into a prefix sum.
- **Equal prefixes close a stretch with sum 0.** Counting balanced stretches is counting returns of a walk to an earlier spot.
- **A balance visited `c` times gives `c(c - 1) / 2` stretches.** The running map adds them one visit at a time.
- **Parity of negatives is a language trap, not a maths one.** `x % 2 != 0` is the safe odd test everywhere.
- **Small keys allow an array.** The balance lives in `-n..n`, so an array shifted by `n` replaces the hash map.

How we tested it:

- The brute force, testing every stretch, checked every small test.
- Tests with many negative odd readings catch `a % 2 == 1`. The first sample has -7 for the same reason.
- Tests where a balanced stretch starts at reading 1 catch an empty starting map.
- Alternating odd and even readings, 2 · 10^5 of them, push the answer to 10^10 and catch an `int` counter.
- Tests with only odd or only even readings have answer 0.
- Tests with `n = 2 · 10^5` make the brute force run for about 19 seconds.

Two kinds of generated tests deserve a word. The "blocks" tests write runs of 1 to 20 odd readings, then runs of even readings, and so on. The walk then climbs and falls in long slopes, and balanced stretches nest inside each other, like the edge test `1 1 1 2 2 2`, whose balanced stretches are readings 3 to 4, 2 to 5 and 1 to 6. The "bias" tests make 60% of the readings odd, so the walk drifts away from 0 and rarely comes back; most balances are visited only a few times, and the answer is much smaller than for evenly mixed readings. Both shapes are easy to get wrong for a solution that only works on short or nicely mixed inputs.

One hidden test is good to walk by hand: `-5 -5 -5 -6 -6 -6`. The marks are `O O O E E E`, and the balances are `0, 1, 2, 3, 2, 1, 0`. The pairs of equal balances are `(0, 6)`, `(1, 5)` and `(2, 4)`, so the balanced stretches are readings 1 to 6, 2 to 5 and 3 to 4: nested around the middle. With `a % 2 == 1` in C++, every reading is "even", the balance only goes down, no two balances are equal, and the program prints 0 instead of 3.

Common mistakes:

- Testing odd with `a % 2 == 1` in C++, Java, C or JavaScript.
- Starting with an empty map.
- Counting the answer in an `int`.
- Increasing `cnt[bal]` before adding it, which counts an empty stretch at every reading.
- Using an array for the balance without shifting by `n`, so a negative balance becomes a negative index.
- Treating 0 as neither odd nor even. It is even.

Related problems in this chapter: `equal-vowel-consonant-stretches` (the same +1/-1 walk on letters), `longest-even-team-line` (the same balance, but the longest stretch with the first-occurrence map), and `stretches-divisible-by-k` (count equal remainders instead of equal balances).

Interview follow-ups:

- **What if you want the longest balanced stretch instead of the count?** Keep the first position of each balance, started as `{0: 0}`, and measure `i - first[bal]`.
- **What if "balanced" means at most 1 apart, not equal?** Count pairs with `bal[d]` equal to `bal[i]`, `bal[i] - 1` or `bal[i] + 1`: three lookups per position.
- **What if there are three kinds, say odd, even and zero, and all three counts must be equal?** Use a pair as the key, for example `(odd - even, even - zero)`, in a map.
- **What if you need the count for many query ranges `[L, R]`?** Each query is the same counting on a smaller piece; that needs more advanced tools, such as processing the queries offline.
- **What if the readings arrive one by one and you must print the count after each?** The running map already does that: print `ans` after every reading.
- **What if readings of exactly 0 should be ignored, counted neither as odd nor as even?** Give them a step of 0. The balance does not move on them, and the same map counts the stretches where the other readings are balanced. A stretch made only of zeros then counts too; if it must not, subtract those runs separately.

**Revision card:** odd (`a % 2 != 0`) → +1, even → -1; `cnt = {0: 1}`; each reading `bal += ±1`, `ans += cnt[bal]`, `cnt[bal]++`. O(n), 64-bit answer. Balanced stretch ⇔ equal balances before and after it.

**"As many odd as even" is a walk of +1 and -1 that returns to where it was: count the returns with a map, test odd with `!= 0`, and give the answer 64 bits.**
