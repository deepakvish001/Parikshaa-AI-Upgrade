## Problem

**Given `n` different integers `a[1..n]` in increasing order (some may be negative), one card on each seat from 1 to `n`, find the smallest seat `i` whose card is exactly `i`. If no seat matches, print -1.**

```
Input:
9
-4 -1 1 4 5 6 9 12 15

Output:
4
```

Seat 1 has -4, seat 2 has -1, seat 3 has 1: all of them are below their seat number. Seat 4 has 4, a match. Seats 5 and 6 match too, but the question asks for the smallest, so we print 4.

## Understand The Problem

Let's not jump to code. Let's first say exactly what we are looking for.

There are `n` seats, numbered **from 1**. Seat `i` holds the card `a[i]`. A seat is a **match** when `a[i] = i`: the card shows the seat's own number. We want the **smallest** such seat, or -1 when there is none.

The list has 2 promises, and both matter:

- **The cards are in increasing order.** `a[1] < a[2] < ... < a[n]`.
- **The cards are all different.** That is already inside "strictly increasing": no 2 cards are equal.

Because the cards are integers and all different, each card is **at least 1 more** than the card before it: `a[i + 1] ≥ a[i] + 1`. Keep this line in mind. The whole solution grows out of it.

The details that decide the output:

- **Cards can be negative or 0.** A quiz score can go below zero with minus marks. A negative card can never match, because seats start at 1, but it still takes a seat.
- **Seats start at 1, not 0.** A card 0 on the first seat is not a match. In a 0-based array the first seat is index 0, so the code must compare with `index + 1`, or keep the array 1-based.
- **Several seats can match.** In the example, seats 4, 5 and 6 all match. We print the smallest.
- **Maybe no seat matches.** Then we print -1.

The shape of the solution, before we know it:

```
read a[1..n] -> find the first seat i with a[i] = i -> print i, or -1 if there is none
```

### Questions about the input

- How many seats? **From 1 to 5 · 10^4.**
- How big is a card? **From -10^9 to 10^9.** It fits in a 32-bit `int`, and so does `a[i] - i`.
- Can 2 cards be equal? **No.** The list is strictly increasing.
- Is the list sorted? **Yes, always, in increasing order.** We never need to sort it.

### Questions about the output

- Is there always a match? **No.** Then the answer is -1.
- Can several seats match? **Yes,** and we want the smallest one.
- Is the seat 1-based? **Yes.** We print the seat number as the statement counts it.

These short answers already shape the code: 1-based seats, a check for "no match", and the word "smallest".

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 9`, cards `-4 -1 1 4 5 6 9 12 15` → `4`.

**Why this example?** It has a run of 3 matching seats, 4, 5 and 6, in the middle of the list. A search that stops at the first match it happens to land on can print 5 here. We need the smallest.

**Example 2:** `n = 5`, cards `-3 0 2 5 8` → `-1`.

**Why this example?** Seat 3 has the card 2, 1 too small. Seat 4 has the card 5, 1 too large. The cards **jump over** the seat numbers between seats 3 and 4, so no seat matches. A solution that finds "the first card that is not below its seat" and prints it without checking would print 4.

**Example 3:** `n = 6`, cards `1 2 3 4 5 6` → `1`.

**Why this example?** Every seat matches. The answer is the very first seat. It checks that the search can go all the way to the left end of the list.

Let's start from seat 1 on Example 1 and compare each card with its seat:

- Seat 1: card -4. Below 1.
- Seat 2: card -1. Below 2.
- Seat 3: card 1. Below 3.
- Seat 4: card 4. Equal. **Stop: the answer is 4.**

That walk is the brute force. Now let's write down the **gap** `d[i] = a[i] - i`, card minus seat, for every seat of Example 1:

```
seat i:     1   2   3   4   5   6   7   8   9
card a[i]: -4  -1   1   4   5   6   9  12  15
d = a - i: -5  -3  -2   0   0   0   2   4   6
```

The gaps **never go down**. They are negative first, then 0 for a while, then positive. A match is a seat where the gap is exactly 0.

Is that a lucky accident of this example? No. Take any 2 neighbouring seats. The cards are different integers in increasing order, so `a[i + 1] ≥ a[i] + 1`. Subtract `i + 1` from both sides: `a[i + 1] - (i + 1) ≥ a[i] - i`. That is `d[i + 1] ≥ d[i]`. **Moving 1 seat right, the card grows by at least 1 and the seat grows by exactly 1, so the gap can stay the same or grow, never shrink.**

Observations:

- **`d` is non-decreasing.** So the seats split into 2 blocks: first every seat with `d < 0`, then every seat with `d ≥ 0`. Either block may be empty.
- **The matches are a block too.** All seats with `d = 0` sit next to each other, at the start of the `d ≥ 0` block.
- **The smallest match, if any, is the first seat with `d ≥ 0`.** If that seat has `d = 0`, it is the answer. If it has `d > 0`, the gaps jumped over 0, and there is no match at all.
- **A question of the form "where does a sorted list first reach a value?" is exactly what binary search answers.** Here the sorted list is `d`, and the value is 0.

> **Note:** Binary search does not need the list you were given to be what you search. It needs **some** quantity that only goes one way as the index grows. Here it is `a[i] - i`, computed on the fly at the seat we look at. We never build `d` as an array.

### Brute force

The plain way walks the seats in order and stops at the first match.

```
for i = 1 to n:
    if a[i] == i: print i, stop
print -1
```

It is clearly correct: it looks at the seats from the smallest, so the first match it sees is the smallest one. It takes up to `n` steps, so O(n). With `n = 5 · 10^4` that is only 5 · 10^4 comparisons, fast enough for this problem.

So why do more? Because of what the scan **ignores**. It never uses the fact that the cards are sorted and different. With that fact we can answer after looking at about `log2(5 · 10^4) ≈ 16` seats instead of 5 · 10^4. Reading the input still costs O(n), but in real use the list is often already in memory and the question is asked many times, and then 16 looks against 50,000 is the whole story. It is also the follow-up every interviewer asks: "the list is sorted, can you do better than a scan?"

### Optimal

We search for the **first seat with `a[i] - i ≥ 0`**, with the chapter's closed template and an answer variable.

We keep 2 ends, `lo` and `hi`, an answer `ans`, and 1 promise, the **loop invariant**:

- The seats in `[lo, hi]` are not decided yet. Every seat left of `lo` has `d < 0`, and every seat right of `hi` has `d ≥ 0`.
- `ans` is the leftmost seat seen so far with `d ≥ 0`, or -1 if we have not seen one.

We start with `lo = 1`, `hi = n` and `ans = -1`. Nothing is decided yet, so the promise holds. Each round looks at the middle seat `mid = lo + (hi - lo) / 2`:

- If `a[mid] - mid ≥ 0`, seat `mid` is in the second block. It is the best candidate so far, so `ans = mid`. A smaller one can only be to its left, so `hi = mid - 1`.
- If `a[mid] - mid < 0`, seat `mid` and every seat before it are in the first block. The answer is to the right. So `lo = mid + 1`.

The loop runs while `lo ≤ hi`, that is, while some seat is still undecided. When it stops, `ans` is the first seat with `d ≥ 0`, or -1 if every gap is negative. Then 1 last check:

- If `ans ≠ -1` and `a[ans] = ans`, print `ans`.
- Otherwise print -1.

Let's walk Example 1. The gaps are `-5 -3 -2 0 0 0 2 4 6`.

- `lo = 1`, `hi = 9`. `mid = 1 + 8 / 2 = 5`. Card 5 on seat 5, gap 0, so `d ≥ 0`: `ans = 5`, `hi = 4`.
- `lo = 1`, `hi = 4`. `mid = 1 + 3 / 2 = 2`. Card -1 on seat 2, gap -3: `lo = 3`.
- `lo = 3`, `hi = 4`. `mid = 3 + 1 / 2 = 3`. Card 1 on seat 3, gap -2: `lo = 4`.
- `lo = 4`, `hi = 4`. `mid = 4`. Card 4 on seat 4, gap 0: `ans = 4`, `hi = 3`.
- `lo = 4 > hi = 3`. The loop stops with `ans = 4`. Card 4 on seat 4 is equal, so we print 4.

4 looks on 9 seats. On 5 · 10^4 seats it is about 16 looks against up to 5 · 10^4.

Notice the first look. It landed on seat 5, which **is** a match. We did not stop there. A match at `mid` only tells us "the answer is `mid` or to the left", so the search wrote 5 into `ans` and kept going left, until seat 4 replaced it.

Now Example 2, cards `-3 0 2 5 8`, gaps `-4 -2 -1 1 3`:

- `lo = 1`, `hi = 5`, `mid = 3`. Gap -1: `lo = 4`.
- `lo = 4`, `hi = 5`, `mid = 4`. Gap 1: `ans = 4`, `hi = 3`.
- `lo = 4 > hi = 3`. The loop stops with `ans = 4`, but card 5 on seat 4 is not equal. We print -1.

**Why is it correct?** The gaps are non-decreasing, so "`d ≥ 0`" is false for a first block of seats and true for the rest. When `mid` is true, every seat to its right is true too, so dropping them with `hi = mid - 1` loses nothing smaller, and `mid` itself is saved in `ans`. When `mid` is false, every seat to its left is false too, so `lo = mid + 1` drops only false seats. Each round removes at least 1 seat, so the loop ends. At the end every seat left of `lo` is false and every seat from `lo` on is true, and `ans` is the last `mid` that moved `hi`, which is exactly that first true seat; if `hi` never moved, no seat is true and `ans` stays -1. Every match has `d = 0 ≥ 0`, so no match can come before `ans`. If `ans` is not a match itself, its gap is above 0, every later gap is at least as big, and so no match exists anywhere.

Now the tempting wrong turns.

The first is the **plain "find x" search**: look at `mid`, return it if `a[mid] = mid`, go right if `a[mid] < mid`, go left otherwise. It is the lesson's template with `x` replaced by the seat number, so it feels like the search we already know. On Example 1 it looks at seat 5 first, sees card 5, and prints 5. **But this gives the wrong answer!** Seat 4 also matches, and it is smaller. That search is fine when the match is unique, but this problem can have a whole run of matches. The lesson: when the question says "smallest" or "first", do not return on the first hit. Save it in `ans` and keep searching left with `hi = mid - 1`.

The second wrong turn is to **forget the last check**. The search finds the first seat with `a[i] ≥ i`. It is tempting to print `ans` directly, since "the first seat where the card catches up" sounds like the answer. On Example 2 that prints 4, but seat 4 holds the card 5. The gaps went from -1 to 1 and **skipped 0**. A sorted list can step over any value, and so can `d`. The lesson: a "first seat with `≥`" search always needs 1 final "is it really equal?" check.

The third wrong turn is the **0-based slip**. In Python, Java or C++ it is natural to read the cards into a list from index 0 and compare `a[j]` with `j`. That asks "is the card equal to the seat number minus 1?", a different question. On the cards `0 2 4` it prints 0, because index 0 holds the card 0. But seat 1 holds 0, not 1, and the true answer is seat 2 with card 2. The fix: keep the array 1-based, as we do, or compare `a[j]` with `j + 1`.

> **Note:** Before you trust a binary search, try it on a list where the answer is the **first** element, one where it is the **last**, and one where there is **none**. Most bugs in `lo`, `hi`, `ans` and the final check show up on one of those 3.

A word on `mid` and on the loop. We write `mid = lo + (hi - lo) / 2`, not `(lo + hi) / 2`. Here `hi` is at most 50,000, so the sum could never overflow an `int`. But the habit costs nothing, and the next time `lo` and `hi` are values up to 2 · 10^9 or more, it saves you. Also look at why the loop cannot run forever: both updates move past `mid`, `hi = mid - 1` or `lo = mid + 1`, so every round removes at least 1 seat from `[lo, hi]`.

> **Note:** You may also meet the half-open form: `hi = n + 1`, `while (lo < hi)`, `hi = mid` on true, `lo = mid + 1` on false, and the answer is `lo` at the end, with no `ans`. It finds the same seat. Do not mix the 2 forms: `hi = mid` inside a `while (lo <= hi)` loop never ends once `lo = hi = mid` and the test is true.

**C++: the first seat with `a[i] - i ≥ 0`, then 1 check.**

```cpp
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid >= 0) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (ans != -1 && a[ans] != ans) ans = -1;
cout << ans << "\n";
```

The array `a` has `n + 1` boxes, with `a[0]` unused. `mid` is always between `lo` and `hi`, so between 1 and `n`, and `a[mid]` never goes out of range. Only the final check can meet `ans = -1`, and the `ans != -1` part stops it before `a[ans]` is read.

**Java: the same search.**

```java
int lo = 1, hi = n, ans = -1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] - mid >= 0) { ans = mid; hi = mid - 1; }
    else lo = mid + 1;
}
if (ans != -1 && a[ans] != ans) ans = -1;
System.out.println(ans);
```

In Java `&&` also stops early, so `a[ans]` is never read when `ans = -1`. Swap the 2 parts of the check and the program crashes with `ArrayIndexOutOfBoundsException` on every test where all cards are below their seats.

## Writing The Solution

If the gap idea is clear, the code is short. Sanity checks first:

- Is the array 1-based, so that seat `i` is `a[i]`?
- Do `lo`, `hi` and `ans` start at 1, `n` and -1, so "no seat has `a[i] ≥ i`" leaves `ans = -1`?
- On `a[mid] - mid ≥ 0`, is it `ans = mid` and then `hi = mid - 1`?
- On the other side, is it `lo = mid + 1`?
- Is `mid` written as `lo + (hi - lo) / 2`?
- After the loop, is there a check that `ans ≠ -1` **and** `a[ans] = ans`, in that order?

[[code-tabs]]

All 5 programs read the cards into a 1-based array, run the same search for the first seat with `a[i] - i ≥ 0`, and finish with the equality check. C++, Java and C store the cards as 64-bit numbers, which is more than needed here but keeps `a[mid] - mid` safe even if the limits grow. JavaScript numbers are exact far beyond 10^9. Java reads the input with the `In` reader, because `Scanner` is slow on 5 · 10^4 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the range `[lo, hi]` close in on seat 4.

[[visual:seat-dry-run]]

The first look lands on seat 5, a match: the search saves it in `ans` and moves left. The looks at seats 2 and 3 find cards that are too small, so `lo` moves right. The fourth look, at seat 4, replaces `ans` with 4, and the range closes.

**Time complexity:** O(log n) for the search, about 16 looks for `n = 5 · 10^4`. Reading the input is O(n), so the whole program is O(n), the same order as the scan. The search itself is what changes: 16 looks instead of up to 5 · 10^4.

**Space complexity:** O(n) to hold the cards. The search uses 3 extra variables.

Interesting observations:

- **Binary search can run on a quantity you compute, not only on the stored values.** `a[i] - i` is never stored, yet it is the sorted list we search.
- **"Strictly increasing integers" means "at least +1 per step".** That one fact turns a sorted list into a non-decreasing gap.
- **A match is a block, not a point.** With a run of equal gaps, "find any match" and "find the first match" give different answers.
- **"First with `≥`" plus "is it equal?" is a pattern.** It shows up again for first occurrences, insertion points and counts.
- **The answer can be "none", and `ans = -1` covers it** without any special case inside the loop.

How we tested it:

- The brute force, walking the seats in order, checked every small test.
- Tests with a long run of matches, up to 3 · 10^4 seats in a row, catch a search that stops at the first hit.
- Tests where the gaps jump from negative straight to positive catch a missing equality check.
- Tests where the card on a seat is 1 less than the seat, such as `0 2 4`, catch the 0-based comparison.
- Tests where every card is below its seat, or above it, leave `ans = -1` or stop at seat 1 with no match.
- Tests where only seat 1 or only seat `n` matches check both ends of the range.
- Large tests with `n = 5 · 10^4` and cards near ±10^9 check the limits.

Common mistakes:

- Returning the first match the search lands on instead of the smallest.
- Printing the first seat with `a[i] ≥ i` without checking `a[i] = i`.
- Comparing `a[j]` with a 0-based index `j`.
- Starting `hi` at `n + 1` in the closed loop, which reads `a[n + 1]`.
- Writing `hi = mid` inside `while (lo <= hi)`, which loops forever once `lo = hi`, or forgetting `ans = mid`, which loses the answer.
- Reading `a[ans]` before checking `ans ≠ -1`.

Related problems in this chapter: `roll-number-lookup` (the plain search for a value), `first-faulty-bulb-batch` (the same "first true" search on a G/B string), `missing-roll-in-sequence` (another search on `a[i]` compared with its own index) and `mountain-peak-index` (a search on the direction of a slope).

Interview follow-ups:

- **What if the cards may repeat?** Then `a[i + 1] ≥ a[i]` only, the gap can go down (`3 3 3` gives gaps 2, 1, 0), and the 2-block shape is lost. A search on the gap no longer works in general. You need a scan, or a cleverer recursive search that still may look at many seats.
- **What if you need the largest matching seat?** Search for the first seat with `a[i] - i ≥ 1`, then step 1 seat back and check it.
- **What if you need the number of matching seats?** The matches are a block: first seat with `d ≥ 1` minus first seat with `d ≥ 0`. 2 searches, O(log n).
- **What if the cards are in decreasing order instead?** Then `a[i + 1] ≤ a[i] - 1`, so `a[i] - i` drops by at least 2 per seat. At most 1 seat can match, and the same search works with the test flipped: the first seat with `a[i] - i ≤ 0`.
- **Why not `Arrays.binarySearch` or `lower_bound`?** They search the stored values for 1 fixed key. Our key changes with the seat, so we write the search ourselves. In C++ you could still use `partition_point` with the test `a[i] - i < 0`.

**Revision card:** strictly increasing integers mean `a[i + 1] ≥ a[i] + 1`, so `d[i] = a[i] - i` is non-decreasing; find the first seat with `d ≥ 0` using `lo = 1`, `hi = n`, `ans = -1`, `ans = mid; hi = mid - 1` on true, `lo = mid + 1` on false; then check `ans ≠ -1` and `a[ans] = ans`; O(log n) looks.

**When the list itself is not what you search, look for a quantity that only grows: a sorted list hides many monotone things, and each of them can be binary searched.**
