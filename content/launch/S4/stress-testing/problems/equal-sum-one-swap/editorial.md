## Problem

**Given 2 lists of integers `a[1..n]` and `b[1..m]` (negatives allowed), swap exactly 1 element of `a` with exactly 1 element of `b` so that both lists have the same sum afterwards. Print any pair `i j` that works, or `-1` if none does.**

```
Input:
4 3
2 5 7 10
3 8 5

Output:
3 1
```

The totals are `SA = 24` and `SB = 16`. Swapping `a[3] = 7` with `b[1] = 3` gives `24 - 7 + 3 = 20` and `16 - 3 + 7 = 20`.

Any pair that works is accepted, and a **checker** tests your pair against the input. That changes how we test our own code too: 2 correct programs may print different pairs, so comparing outputs letter by letter is not enough. We will see how a stress test handles that, and how it catches the 4 tempting bugs of this problem, each of which passes all 3 samples.

## Understand The Problem

Let's not jump to code. A swap of `a[i]` and `b[j]` does 2 things at once: `a[i]` leaves A and goes to B, and `b[j]` leaves B and goes to A. So:

- the new total of A is `SA - a[i] + b[j]`;
- the new total of B is `SB - b[j] + a[i]`.

We want these 2 to be equal. **Exactly 1 swap is made**, always. Even if `SA = SB` already, the auditor still swaps 1 account each way, and then the totals stay equal only if the 2 balances she swaps are equal.

Balances can be negative. An overdrawn account of -4 rupees lowers its branch total by 4. Nothing else changes: the same formulas work.

The shape of the solution, before we know it:

```
read a and b -> compute SA, SB -> find the 1 number a[i] - b[j] must be -> look it up fast -> print i j or -1
```

> **Note:** The output is **positions in the input**, 1-based. If you sort a copy to search faster, you must remember where each value came from. A position in the sorted copy is a different number.

### Questions about the input

- How many accounts? **From 1 to 2 · 10^5 in each branch.**
- How big is a balance? **From -10^9 to 10^9.**
- Can balances repeat? **Yes,** in a branch and across branches.
- Are the lists sorted? **No.**

### Questions about the output

- What if several pairs work? **Print any one.** The checker accepts every correct pair.
- What if none works? **Print `-1`.**
- How big are the totals? Up to `2 · 10^5 · 10^9 = 2 · 10^14` in size. **They need 64 bits:** `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few by hand.

**Example 1:** `a = 2 5 7 10`, `b = 3 8 5` → `3 1`.

**Why this example?** It is the plain case: the totals differ by 8, and exactly 1 pair closes the gap.

**Example 2:** `a = 1 2`, `b = 4` → `-1`.

**Why this example?** The totals are 3 and 4. They differ by 1, an odd number. We will see that an odd gap can never be closed by a swap.

**Example 3:** `a = 5`, `b = 5` → `1 1`.

**Why this example?** The totals are already equal. A swap is still required, and swapping 5 with 5 keeps them equal. A program that says "already equal, print -1" is wrong here.

**Example 4:** `a = 0`, `b = 1` → `-1`.

**Why this example?** The gap is -1, odd again, but now `(SA - SB) // 2` in Python is `-1`, and `0 - 1 = -1`. A program that forgets the odd check finds the "pair" `1 1`, which gives totals 1 and 0.

Let's work out Example 1 from the formulas. We need `SA - a + b = SB - b + a`. Move the terms: `SA - SB = 2a - 2b`, so

```
a - b = (SA - SB) / 2 = d
```

For Example 1, `d = (24 - 16) / 2 = 4`. So we need a balance `a[i]` in A and a balance `b[j]` in B with `a[i] - b[j] = 4`. Go through A from the first position: `a[1] = 2` needs `b = -2`, not in B. `a[2] = 5` needs 1, not in B. `a[3] = 7` needs 3, and `b[1] = 3`. Found: `3 1`.

**The same fact from another side.** A swap never changes the money of the whole bank: `SA + SB` stays the same, because both balances only move. If the 2 branches end equal, each ends with `(SA + SB) / 2`. So `SA + SB` must be even, and `SA + SB` and `SA - SB` differ by `2 · SB`, an even number, so they are even or odd together. Both views say the same thing, and it is good to have 2 ways to see a fact you will build on. For Example 2, `SA + SB = 7` is odd, so no 2 equal totals can add up to it.

Observations:

- **Every working pair has the same difference `a[i] - b[j] = d`.** The problem is a search for 1 fixed difference.
- **`d` exists only when `SA - SB` is even.** A swap changes `SA - SB` by `2 · (b[j] - a[i])`, an even number, so an odd gap can never reach 0.
- **`d = 0` means equal balances.** When `SA = SB`, we need some `a[i] = b[j]`.
- **The search is "for each `a[i]`, is `a[i] - d` in B?".** That is a lookup in a set, which a hash map does in O(1) on average.

**A wrong turn first.** "We need `a - b = d`, so sort both lists and walk 2 pointers, like the classic pair-difference search." The search is right, and on Example 1 the sorted lists are `2 5 7 10` and `3 5 8`, the pointers stop at 7 and 3, and we print their positions `3 1`. That is correct, but only because A was already sorted and 3 was already first in B. Take `a = 1 0` and `b = -1`: `d = (1 - (-1)) / 2 = 1`, so we need `a[i] = 0`, which is `a[2]`. Sorted, A is `0 1`, and the pointers stop at position 1. Printing `1 1` swaps `a[1] = 1` and gives totals -1 and 1. **But this gives the wrong answer!** **Lesson: if you sort to search, carry the original positions along, or search without sorting.**

### Brute force

The brute force tries every pair and really does the swap in arithmetic:

```
for i = 1 .. n:
    for j = 1 .. m:
        if SA - a[i] + b[j] == SB - b[j] + a[i]: print i j; stop
print -1
```

It is correct by definition, and it needs no thinking about parity or `d`, which is exactly why it makes a good referee. Its time complexity is O(n · m): up to `4 · 10^10` pairs at the limits. In our hardest tests, `1.2 · 10^5` balances in each branch with no working pair or only the last one, it checks `1.44 · 10^10` pairs, and the C++ version runs more than 6 seconds against a 1 second limit.

Notice what the brute does **not** contain: no `d`, no parity, no division, no map. Every line is the statement read aloud. That is the point. If the brute used the same formula as the fast solution, a mistake in the formula would be in both, and the stress test would happily report "no difference". **A referee must reach the answer by a different, dumber road.** Do not speed it up with ideas from the fast solution; keep the tests small instead.

### Optimal

**Step 1: the parity check.** Compute `SA` and `SB` in 64 bits. If `SA - SB` is odd, print `-1`.

**Step 2: the target difference.** `d = (SA - SB) / 2`. It is exact, because `SA - SB` is even, so C++ and Java division (which rounds toward 0) and Python's `//` (which rounds down) agree here.

**Step 3: index B.** Put every balance of B into a hash map from value to its **first** position. Repeats keep the first one, which makes the output the same in every language; any position would be accepted.

**Step 4: search.** For `i = 1..n`, look up `a[i] - d`. The first hit gives the answer `i` and the stored position. If nothing hits, print `-1`.

Let's check it on Example 3: `SA = SB = 5`, `d = 0`, B's map is `{5: 1}`, and `a[1] - 0 = 5` is in the map: `1 1`. And Example 4: `SA - SB = -1` is odd, so we stop at Step 1 with `-1`, before any rounding can mislead us.

**Why is it correct?** If the program prints `i j`, then `a[i] - b[j] = d`, so `2a[i] - 2b[j] = SA - SB`, which rearranges to `SA - a[i] + b[j] = SB - b[j] + a[i]`: the totals are equal. If a working pair exists, then `SA - SB = 2(a[i] - b[j])` is even, so Step 1 does not stop us, and `b[j] = a[i] - d` is in the map, so Step 4 finds a hit at this `i` or at an earlier one. So the program prints `-1` only when no pair works.

Let's also run it on Sample 3, where negatives appear: `a = -4 4 2`, `b = -1 6 3`. `SA = 2` and `SB = 8`, so the gap is -6, even, and `d = -3`. The map of B is `{-1: 1, 6: 2, 3: 3}`. `a[1] = -4` needs `-4 - (-3) = -1`, which is at position 1: the answer is `1 1`. Check by swapping: A becomes `-1 4 2` with total 5, and B becomes `-4 6 3` with total 5. A negative `d` needs no special care: subtracting a negative number adds it, and the map does not care about signs.

**What does the map cost?** Each insert and each lookup is O(1) on average, so `2 · 10^5` of them take a few milliseconds. In C++, call `reserve` before filling an `unordered_map`, so that it does not rehash again and again as it grows; in Java, give the `HashMap` a starting capacity for the same reason. The references do both.

**Another way: sort with positions.** Sort the pairs (value, position) of A and of B, and walk 2 pointers: if `a - b < d`, move the A pointer up; if `a - b > d`, move the B pointer up; if equal, print the 2 **stored** positions. It is O((n + m) log(n + m)) and has no hashing at all. The bug in the wrong turn was only the printing.

Let's run the 2-pointer version, with positions, on the wrong-turn input `a = 1 0`, `b = -1`, where `d = 1`. The pairs sorted by value are `(0, 2), (1, 1)` for A and `(-1, 1)` for B. Start with both pointers at the first pair: `0 - (-1) = 1 = d`, a hit. Print the **stored** positions: `2 1`. Swapping `a[2] = 0` with `b[1] = -1` gives A the total `1 - 0 - 1 = 0` and B the total `-1 + 1 + 0 = 0`. Equal, as wanted. On Sample 1 the sorted pairs are `(2, 1), (5, 2), (7, 3), (10, 4)` and `(3, 1), (5, 3), (8, 2)`, with `d = 4`: `2 - 3 = -1 < 4`, move A; `5 - 3 = 2 < 4`, move A; `7 - 3 = 4`, a hit with stored positions `3 1`.

### How a stress test finds it

Here are the 4 tempting versions. Each passes all 3 samples:

- **(A) No parity check.** `d = (SA - SB) // 2` and search. On an odd gap the rounded `d` can find a pair that does not balance.
- **(B) `int` totals.** Perfect on small balances.
- **(C) Sorted positions.** The 2-pointer search with the positions of the sorted copies.
- **(D) "Already equal, print -1".** Treats `SA = SB` as "no swap needed".

There is a twist compared to other stress tests. Since any correct pair is accepted, the brute may print `1 2` while a correct fast program prints `3 1`. **So we do not compare the 2 outputs; we compare the verdicts.** If the brute says -1, the fast program must say -1 too. If the brute finds a pair, the fast program must print a pair that really balances the totals. The small function that decides this is your own little checker.

Here is the whole stress program in C++, with version (A) as `fast`:

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef vector<long long> V;

long long total(const V &v) { return accumulate(v.begin(), v.end(), 0LL); }

// brute: try every pair, really swap, compare the totals; {-1, -1} means no pair
pair<int, int> brute(const V &a, const V &b) {
    long long sa = total(a), sb = total(b);
    for (int i = 0; i < (int)a.size(); i++)
        for (int j = 0; j < (int)b.size(); j++)
            if (sa - a[i] + b[j] == sb - b[j] + a[i]) return {i + 1, j + 1};
    return {-1, -1};
}

// ok: does the pair (i, j) really balance the totals? (the job of the checker)
bool ok(const V &a, const V &b, pair<int, int> p) {
    if (p.first < 1 || p.first > (int)a.size() || p.second < 1 || p.second > (int)b.size()) return false;
    long long x = a[p.first - 1], y = b[p.second - 1];
    return total(a) - x + y == total(b) - y + x;
}

// fast: the solution under test (here: no check that SA - SB is even)
pair<int, int> fast(const V &a, const V &b) {
    long long diff = total(a) - total(b);
    long long d = diff >= 0 ? diff / 2 : -((-diff + 1) / 2);   // rounded down, like Python's //
    unordered_map<long long, int> first;
    for (int j = 0; j < (int)b.size(); j++) if (!first.count(b[j])) first[b[j]] = j + 1;
    for (int i = 0; i < (int)a.size(); i++) {
        auto it = first.find(a[i] - d);
        if (it != first.end()) return {i + 1, it->second};
    }
    return {-1, -1};
}

int main() {
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        int n = 1 + rng() % 5, m = 1 + rng() % 5;
        V a(n), b(m);
        for (auto &x : a) x = (long long)(rng() % 11) - 5;
        for (auto &x : b) x = (long long)(rng() % 11) - 5;
        pair<int, int> want = brute(a, b), got = fast(a, b);
        bool good = (want.first == -1) ? (got.first == -1) : ok(a, b, got);
        if (!good) {
            printf("seed %d\n%d %d\n", seed, n, m);
            for (int i = 0; i < n; i++) printf("%lld%c", a[i], i + 1 < n ? ' ' : '\n');
            for (int j = 0; j < m; j++) printf("%lld%c", b[j], j + 1 < m ? ' ' : '\n');
            printf("brute %d %d, fast %d %d\n", want.first, want.second, got.first, got.second);
            return 0;
        }
    }
    printf("no difference in 100000 tests\n");
}
```

And the same program in Java, with `java.util.Random`:

```java
import java.util.*;

public class Main {
    static long total(long[] v) { long s = 0; for (long x : v) s += x; return s; }

    // brute: try every pair, really swap, compare the totals; {-1, -1} means no pair
    static int[] brute(long[] a, long[] b) {
        long sa = total(a), sb = total(b);
        for (int i = 0; i < a.length; i++)
            for (int j = 0; j < b.length; j++)
                if (sa - a[i] + b[j] == sb - b[j] + a[i]) return new int[] {i + 1, j + 1};
        return new int[] {-1, -1};
    }

    // ok: does the pair (i, j) really balance the totals? (the job of the checker)
    static boolean ok(long[] a, long[] b, int[] p) {
        if (p[0] < 1 || p[0] > a.length || p[1] < 1 || p[1] > b.length) return false;
        long x = a[p[0] - 1], y = b[p[1] - 1];
        return total(a) - x + y == total(b) - y + x;
    }

    // fast: the solution under test (here: no check that SA - SB is even)
    static int[] fast(long[] a, long[] b) {
        long d = Math.floorDiv(total(a) - total(b), 2);   // rounded down, like Python's //
        HashMap<Long, Integer> first = new HashMap<>();
        for (int j = 0; j < b.length; j++) first.putIfAbsent(b[j], j + 1);
        for (int i = 0; i < a.length; i++) {
            Integer j = first.get(a[i] - d);
            if (j != null) return new int[] {i + 1, j};
        }
        return new int[] {-1, -1};
    }

    public static void main(String[] args) {
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            int n = 1 + rng.nextInt(5), m = 1 + rng.nextInt(5);
            long[] a = new long[n], b = new long[m];
            for (int i = 0; i < n; i++) a[i] = rng.nextInt(11) - 5;
            for (int j = 0; j < m; j++) b[j] = rng.nextInt(11) - 5;
            int[] want = brute(a, b), got = fast(a, b);
            boolean good = want[0] == -1 ? got[0] == -1 : ok(a, b, got);
            if (!good) {
                System.out.printf("seed %d%n%d %d%n%s%n%s%n", seed, n, m,
                    Arrays.toString(a).replaceAll("[\\[\\],]", ""), Arrays.toString(b).replaceAll("[\\[\\],]", ""));
                System.out.printf("brute %d %d, fast %d %d%n", want[0], want[1], got[0], got[1]);
                return;
            }
        }
        System.out.println("no difference in 100000 tests");
    }
}
```

The generator makes 1 to 5 balances per branch, each from -5 to 5. With such tiny numbers, equal totals, odd gaps, repeats and negatives all come up all the time, and the brute's at most 25 pairs cost nothing.

**What the loop finds for (A).** The C++ loop stops at seed 4:

```
seed 4
1 5
3
-3 -1 -2 -5 5
brute -1 -1, fast 1 2
```

`SA = 3` and `SB = -6`, so the gap is 9, odd: no swap can work. But `9 // 2 = 4`, and `3 - (-1) = 4`, so the fast version swaps 3 and -1 and gets totals -1 and -2. The Java loop stops at seed 2 with the same kind of failure: `4 3 4 -4` and `1 -2 -1`, a gap of 9, and the fake pair `2 3`. **Shrink it.** With 1 balance in each branch, the fake pair needs `a - b = (a - b) // 2`, which holds only for `a - b = 0` (a real answer) and `a - b = -1`. So the smallest failing test is `a = 0`, `b = 1`, which is Example 4: brute `-1`, fast `1 1`. The fix is Step 1.

**What the loop finds for (C).** The C++ loop stops at seed 2: `a = 0 5 -5 -3`, `b = 5 4 -4`, brute `1 2`, fast `3 2`. The gap is -8, `d = -4`, and the pair is `a[1] = 0` with `b[2] = 4`. In the sorted copies `-5 -3 0 5` and `-4 4 5`, the 0 sits at position 3, so the fast version prints `3 2`, which swaps -5 and 4 instead. Shrink: the smallest failing test is `a = 1 0`, `b = -1`: brute `2 1`, fast `1 1`. The fix: carry the original positions through the sort.

**What the loop finds for (D).** The C++ loop stops at seed 15: `a = 1 0 -2`, `b = -5 5 1 1 -3`. Both totals are -1. The brute swaps the 1 of A with the first 1 of B, `1 3`; the fast version says -1. Shrink: `a = 5`, `b = 5`, Example 3: brute `1 1`, fast `-1`. The fix: let `d = 0` go through the same search, which then looks for equal balances.

**How often does each bug show?** Let the loop run all 100000 seeds and count the failures: (A) fails on 26121 of them, (C) on 20296, and (D) on only 3101. (D) needs equal totals **and** an equal pair, which random lists rarely have, so about 1 test in 32 shows it. A handful of tests written by hand might never try equal totals at all. That is why the hidden tests do not rely on luck: they have a group where B is A shuffled, so every such test has equal totals and equal balances.

**What the loop cannot find: (B).** With balances from -5 to 5, the totals never pass 25 in size, so the `int` version runs 100000 tests without a single difference. Small random tests find wrong logic, not wrong sizes. For sizes, add tests at the limits on purpose, and know their answers by reasoning. Take `a = 10^9 10^9 10^9 10^9` and `b = -10^9 -10^9 10^9 10^9`: `SA = 4 · 10^9`, `SB = 0`, `d = 2 · 10^9`, and swapping `a[1]` with `b[1]` works, since `10^9 - (-10^9) = 2 · 10^9`. In `int`, `SA` wraps to -294967296, the version computes `d = -147483648`, finds no partner and prints `-1`. Notice that overflowing totals alone are not enough: if the true gap `SA - SB` still fits in `int`, the wrap cancels out in the subtraction and the `int` version is lucky. The hidden tests therefore plant a pair whose gap is about `3.6 · 10^9`.

**Running it in a contest.** You do not need 1 big file. Many people keep 3 programs, `brute`, `fast` and `gen` (which reads a seed from its command line), and a short shell loop: for each seed, make the input with `gen`, run both programs, and run your checker on the 2 outputs; stop and print the input at the first failure. The single-file version above is easier to show, and it has 1 real advantage: it needs no files and no shell, so it works the same in every judge's custom-run box. Either way, keep the loop running while you read the code again: if it finds nothing in 10 seconds, widen the generator (larger values, more elements) before you blame the judge.

> **Note:** When a problem accepts many answers, a stress test compares **validity**, not text. Write a `check(input, output)` function first. It is usually much simpler than the solution: here it is 1 line of arithmetic. The same function, with 1 more test for "-1 when a pair exists", is the checker the judge uses.

## Writing The Solution

Sanity checks before the code:

- Are `SA`, `SB`, the gap and `d` all 64-bit?
- Is the parity checked before `d` is used, so an odd gap prints `-1`?
- Does `d = 0` go through the same search, instead of a special case?
- Does the map store the position of the input, 1-based?
- Is the output 1 line: `i j` or `-1`?

**C++.**

```cpp
long long diff = accumulate(a.begin(), a.end(), 0LL) - accumulate(b.begin(), b.end(), 0LL);
string ans = "-1";
if (diff % 2 == 0) {
    long long d = diff / 2;
    unordered_map<long long, int> first;
    for (int j = 0; j < m; j++)
        if (!first.count(b[j])) first[b[j]] = j + 1;
    for (int i = 0; i < n; i++) {
        auto it = first.find(a[i] - d);
        if (it != first.end()) { ans = to_string(i + 1) + " " + to_string(it->second); break; }
    }
}
```

**Java.**

```java
long diff = sa - sb;
String ans = "-1";
if (diff % 2 == 0) {
    long d = diff / 2;
    HashMap<Long, Integer> first = new HashMap<>();
    for (int j = 0; j < m; j++)
        if (!first.containsKey(b[j])) first.put(b[j], j + 1);
    for (int i = 0; i < n; i++) {
        Integer j = first.get(a[i] - d);
        if (j != null) { ans = (i + 1) + " " + j; break; }
    }
}
```

Note `0LL` in `accumulate`: the running sum has the type of the start value. With a plain `0` it is an `int`, and every step converts back to `int`, even though the elements are `long long`. That is version (B) hiding inside a library call. In C++, `diff % 2` is -1 for a negative odd `diff`, not 1, so the test must be `diff % 2 == 0` (or `!= 0`), never `diff % 2 == 1`. Java's `%` behaves the same way.

[[code-tabs]]

The C++, Java and Python references are the code above with input and output. The C reference has no hash map, so it uses the other way: it sorts the balances of B together with their positions and binary searches each `a[i] - d`, taking the smallest position among equal balances so its output matches the others. JavaScript uses a `Map`, and plain numbers are exact because the totals stay below `2^53`.

## Testing / Reflection

Let's run the code on Sample 1. We watch B go into the map, then each `a[i]` look for its partner.

[[visual:one-swap-dry-run]]

`d = 4`. The balances 3, 8 and 5 of B are stored with positions 1, 2 and 3. Then `a[1] = 2` needs -2, `a[2] = 5` needs 1, and `a[3] = 7` needs 3, which is at position 1: the answer is `3 1`.

**Time complexity:** O(n + m) on average: 1 pass to sum, 1 pass to fill the map, 1 pass to search. The brute force is O(n · m), up to `4 · 10^10`.

**Space complexity:** O(m) for the map.

Interesting observations:

- **A 2-sided condition became 1 number.** "Equal totals after a swap" turned into "`a - b = d`". Writing the condition as an equation is often the whole trick.
- **Parity decides possibility before any search.** A swap moves the gap by an even amount.
- **`d = 0` is not special.** It is the same search, for equal values.
- **The checker is simpler than the solution.** It needs only arithmetic on 1 pair, plus 1 set lookup to confirm a `-1`.
- **Sorting loses positions.** If you sort for speed, sort pairs (value, position).

How we tested it:

- The pair-by-pair brute checked every small test, through the custom checker.
- Odd gaps with dense small balances catch the missing parity check: the rounded `d` almost always finds a fake pair.
- B as a shuffled copy of A, with equal totals, catches "-1 when already equal".
- Shuffled lists catch the positions of sorted copies.
- Planted pairs with balances near `±10^9` catch `int` totals.
- `1.2 · 10^5` balances per branch with no pair, or only the last pair, catch the O(n · m) search.

Common mistakes:

- Forgetting that `SA - SB` must be even.
- Keeping the totals in `int`, or starting `accumulate` with `0` instead of `0LL`.
- Printing positions of a sorted copy.
- Printing `-1`, or `0 0`, when the totals are already equal.
- Testing oddness with `% 2 == 1`, which fails for negative numbers in C++ and Java.

Interview follow-ups:

- **What if you may also make no swap?** Then `SA = SB` alone is enough, and the answer could be "0 swaps". Ask which output is wanted.
- **What if exactly 2 swaps are allowed?** The gap must be closed by `2(a1 - b1) + 2(a2 - b2)`. That is a 2-sum over all pair differences, which is far harder; with small values, a set of reachable single-swap differences helps.
- **What if the judge hacks `unordered_map`?** Inputs built to collide make it O(n) per lookup. Use a random-seeded hash, or the sorted 2-pointer method, which cannot be attacked.
- **What if you must print all pairs, or count them?** Count with a map from value to how many times it appears in B: the number of pairs is the sum over `i` of the count of `a[i] - d`. It can be about `4 · 10^10`, so 64 bits again.
- **What if the lists are huge and come as a stream, too big for memory?** Only B needs to be stored, as a set; A can be read once, 1 value at a time, after `d` is known. But `d` needs `SA`, so A must be read twice, or its sum must be given first. Ask what the input allows.

**Revision card:** `a[i] - b[j] = d = (SA - SB) / 2`; odd gap means `-1`; map B's values to their first positions and look up `a[i] - d`; 64-bit totals; `d = 0` needs equal balances; stress test with a validity check, not a text compare.

**When many answers are right, test the answer, not the text: write the small checker first, and let the brute and random tests tell you when the fast program prints something that does not hold.**
