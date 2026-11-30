## Problem

**`n` boxes stand in a row. Tempo A takes the boxes at odd places and tempo B the boxes at even places. Exactly 1 box is taken out first, and the boxes after it slide 1 place left. Count the boxes whose removal makes both tempos carry the same weight.**

```
Input:
5
3 4 6 8 5

Output:
2
```

Taking box 2 out leaves `3 6 8 5`, and the tempos get 3 + 8 = 11 and 6 + 5 = 11. Taking box 4 out leaves `3 4 6 5`, with 3 + 6 = 9 and 4 + 5 = 9. The other 3 removals are not fair, so the answer is 2.

## Understand The Problem

Let's not jump to code. This problem has one small sentence that changes everything: **"the boxes after it slide 1 place to the left"**. Let's take the statement apart slowly.

- **Places decide the tempo, not the boxes.** A box at place 1, 3, 5, ... goes to tempo A, a box at place 2, 4, 6, ... goes to tempo B.
- **The places are counted after the removal.** The row is closed up, so it has places 1 to `n - 1`.
- **So a box can change tempo.** Box 5 in a row of 5 sits at an odd place. If box 2 is taken out, box 5 moves to place 4, an even place, and goes to tempo B.
- **We try each of the `n` boxes as the one taken out,** separately. Each try starts from the full row again.
- **We print a count,** not the boxes.

Here is the row of the first sample after box 2 is taken out, with the new places written under it:

```
box (old place)   1  3  4  5
weight            3  6  8  5
new place         1  2  3  4
tempo             A  B  A  B
```

Box 3 was at an odd place and is now at place 2, so it moved from tempo A to tempo B. Box 4 moved from B to A, and box 5 from A to B. Box 1 did not move at all.

It is important to see that the removal does not just "subtract one weight". It also moves every later box to the other tempo. A program that forgets this looks right and is wrong on the very first sample.

The shape of the solution, before we know it:

```
read n and the weights
prepare something from the weights (once)
count = 0
for each box i:
    if removing box i makes A == B: count = count + 1
print count
```

We don't know how to test "A == B" fast yet, but we know the input, the output and the loop around the test.

> **Note:** In an interview, say the shift out loud before writing anything: "after removing box `i`, the box at place `i + 1` moves to place `i`, so its parity flips". Interviewers often build a problem around one such detail, to see if you catch it.

### Questions about the input

- How many boxes? **From 1 to 8 · 10^4.** 1 box is allowed.
- How heavy is a box? **From 1 to 10^9 grams.** Never 0, never negative.
- Can weights repeat? **Yes.** All boxes can weigh the same.
- Is the row in any order? **No.** The weights come in the order of the row, and we must not sort them, because the places are the whole point.

### Questions about the output

- What do we print? **1 integer, the number of fair removals,** from 0 to `n`.
- What if no box is left? **That happens only for `n = 1`. Both tempos carry 0, which is fair,** so the answer is 1.
- What if no removal is fair? **Print 0.**
- How big are the sums? **Up to 8 · 10^4 · 10^9 = 8 · 10^13 grams.** That is far above 2,147,483,647, so the sums need 64 bits: `long long` in C++, `long` in Java. The count itself is at most 8 · 10^4 and fits in an `int`.

Now we know the task. Let's find a fast way.

## Coming Up With The Solution

Let's try a few rows by hand.

**Example 1:** `3 4 6 8 5` → 2 (boxes 2 and 4).

**Why this example?** The weights are all different, so nothing is fair by symmetry. The 2 fair boxes are not next to each other, and both have boxes after them that change tempo. A program without the shift gets 0 here.

**Example 2:** `7 7 7` → 3.

**Why this example?** Every removal leaves 2 equal boxes, 1 per tempo, so every removal is fair. It shows that the answer can be `n`, and it is the smallest case where several fair boxes sit side by side.

**Example 3:** `5` → 1, and `4 4` → 0.

**Why this example?** These are the smallest rows. With 1 box, removing it leaves 2 empty tempos, 0 = 0, which is fair. With 2 boxes, 1 box is always left, alone at place 1, on tempo A, so tempo B carries 0 and nothing is fair. Both must come out of the same formula, with no special case.

Let's run Example 1 by hand, box by box, from box 1. We write the row after the removal and add the odd and even places.

- Remove box 1: the row is `4 6 8 5`. A = 4 + 8 = 12, B = 6 + 5 = 11. 12 ≠ 11.
- Remove box 2: the row is `3 6 8 5`. A = 3 + 8 = 11, B = 6 + 5 = 11. Fair.
- Remove box 3: the row is `3 4 8 5`. A = 3 + 8 = 11, B = 4 + 5 = 9. 11 ≠ 9.
- Remove box 4: the row is `3 4 6 5`. A = 3 + 6 = 9, B = 4 + 5 = 9. Fair.
- Remove box 5: the row is `3 4 6 8`. A = 3 + 6 = 9, B = 4 + 8 = 12. 9 ≠ 12.

Count 2. Now look at what really happened when we removed box 3. The boxes before it, 3 and 4, stayed at places 1 and 2: box 1 still went to A, box 2 still went to B. The boxes after it, 8 and 5, were at places 4 and 5 and moved to places 3 and 4. Box 4 (weight 8) went from B to A, and box 5 (weight 5) went from A to B. That is the whole effect of a removal.

Observations:

- **The boxes before `i` keep their places,** so their tempos do not change.
- **Box `i` is gone,** it counts for nobody.
- **Every box after `i` moves exactly 1 place left,** so it **swaps tempo**: odd becomes even, even becomes odd.
- **So tempo A after removing `i` = (odd places among boxes 1..i - 1) + (even places among boxes i + 1..n),** where "odd" and "even" mean the places in the original row. Tempo B is the other way round.
- **Each of these 4 pieces is a range sum** of either the odd-place weights or the even-place weights. That is a job for prefix sums.

### Brute force

The direct way does exactly what we did by hand.

```
count = 0
for each box i:
    rest = the row without box i
    A = sum of rest at places 1, 3, 5, ...
    B = sum of rest at places 2, 4, 6, ...
    if A == B: count = count + 1
print count
```

It is clearly correct: it builds the real row after each removal and adds it up by the definition.

How slow is it? Each removal builds a row of `n - 1` boxes and adds them up: about `n` steps. For all `n` boxes that is about `n^2` steps. With `n = 8 · 10^4`, `n^2 = 6.4 · 10^9`. C++ does roughly 10^9 simple steps per second, so this takes many seconds. On our machine the C++ version took about 9 seconds on one big test, 9 times the limit. It is our checker for small tests.

Which boxes could we land in? We must read all `n` weights, so O(n) is the floor.

- **O(n log n):** sorting or binary search. Sorting would destroy the places, which are the whole problem. No.
- **O(n):** a few passes, with O(1) work per box. That needs each "A after removing `i`" in O(1), which means range sums in O(1): prefix sums.

> **Note:** "Try every element as the special one, and for each try, compute something about everything else" is a strong signal for prefix sums, or for prefix and suffix arrays. The "everything else" is a prefix plus a suffix, and both can be read in O(1).

### Optimal

**Step 1: 2 prefix arrays, split by place.** Let `odd[0] = even[0] = 0`, and for `i = 1..n`:

- if `i` is odd: `odd[i] = odd[i - 1] + w[i]` and `even[i] = even[i - 1]`;
- if `i` is even: `even[i] = even[i - 1] + w[i]` and `odd[i] = odd[i - 1]`.

So `odd[i]` is the weight of the boxes at odd places among boxes 1 to `i`, and `even[i]` the same for even places. These are the "prefix counts by a condition" from the lesson, with weights instead of 1s.

For `3 4 6 8 5`:

```
i        0  1  2  3  4   5
w[i]     -  3  4  6  8   5
odd[i]   0  3  3  9  9   14
even[i]  0  0  4  4  12  12
```

**Step 2: the 4 pieces.** For box `i`:

- odd places before `i`: `odd[i - 1]`;
- even places before `i`: `even[i - 1]`;
- odd places after `i`: `odd[n] - odd[i]`;
- even places after `i`: `even[n] - even[i]`.

**Step 3: swap the suffix.** The boxes after `i` swap tempo, so:

```
A = odd[i - 1] + (even[n] - even[i])
B = even[i - 1] + (odd[n] - odd[i])
```

**Step 4:** count the `i` with `A == B`.

Let's check every box of Example 1 with the table:

- `i = 1`: A = 0 + (12 - 0) = 12, B = 0 + (14 - 3) = 11. Not fair.
- `i = 2`: A = 3 + (12 - 4) = 11, B = 0 + (14 - 3) = 11. Fair.
- `i = 3`: A = 3 + (12 - 4) = 11, B = 4 + (14 - 9) = 9. Not fair.
- `i = 4`: A = 9 + (12 - 12) = 9, B = 4 + (14 - 9) = 9. Fair.
- `i = 5`: A = 9 + (12 - 12) = 9, B = 12 + (14 - 14) = 12. Not fair.

These are exactly the numbers of our hand run, now each from 4 array reads. The count is 2.

**A self-check you get for free.** Every box except box `i` goes to exactly 1 tempo, so A + B must always equal the total weight minus `w[i]`. The total here is 3 + 4 + 6 + 8 + 5 = 26. For `i = 1`, 12 + 11 = 23 = 26 - 3. For `i = 2`, 11 + 11 = 22 = 26 - 4. For `i = 5`, 9 + 12 = 21 = 26 - 5. If your A and B do not add up this way, a box is counted twice or lost. It also tells us something: a fair removal needs A = B = (26 - `w[i]`) / 2, so the total minus `w[i]` must be even. Box 3 (26 - 6 = 20, even) passes this test and is still not fair, so the parity test is only a quick filter, not the answer.

**Why not suffix arrays?** You could also build `sufOdd[i]` and `sufEven[i]`, the sums of the odd-place and even-place weights from box `i` to box `n`, and read "after `i`" as `sufEven[i + 1]`. That works and is the same idea. But a suffix sum is just "the whole minus a prefix": `sufEven[i + 1] = even[n] - even[i]`. So the 2 prefix arrays already contain the suffix sums, and we save 2 arrays and 1 more pass. Remembering that **a suffix is a total minus a prefix** keeps many solutions short.

The small rows come out of the same formula. For `5` (n = 1): A = `odd[0] + (even[1] - even[1])` = 0 and B = `even[0] + (odd[1] - odd[1])` = 0, so it is fair and the answer is 1. For `4 4`, the arrays are `odd = 0 4 4` and `even = 0 0 4`. Removing box 1 gives A = `odd[0] + (even[2] - even[1])` = 0 + 4 = 4, B = `even[0] + (odd[2] - odd[1])` = 0 + 0 = 0. Not fair. Removing box 2 gives A = `odd[1] + 0` = 4 and B = `even[1] + 0` = 0. Not fair. The answer is 0, as expected.

**Why is it correct?** After removing box `i`, a box `j < i` stays at place `j`, so it goes to A exactly when `j` is odd. A box `j > i` moves to place `j - 1`, so it goes to A exactly when `j - 1` is odd, that is when `j` is even. So A is "odd `j` before `i`" plus "even `j` after `i`", which are the ranges `1..i - 1` of the odd-place weights and `i + 1..n` of the even-place weights. Prefix sums give each range exactly, so A is right, and B is right by the same argument. Box `i` itself is in neither range.

**A shorter form.** Let `D[i] = odd[i] - even[i]`, the prefix sums of `+w` at odd places and `-w` at even places. Then `A - B = D[i - 1] - (D[n] - D[i])`, so removing box `i` is fair exactly when **`D[i - 1] + D[i] = D[n]`**. For Example 1, `D = 0 3 -1 5 -3 2` and `D[n] = 2`. The sums of neighbours `D[i - 1] + D[i]` are 3, 2, 4, 2, -1, and 2 appears at `i = 2` and `i = 4`. This form needs only 1 array, and it explains Example 2: if box `i` is fair and box `i + 1` weighs the same, then `D[i + 1] = D[i - 1]`, so box `i + 1` is fair too. A run of equal weights next to a fair box is all fair, which is why `7 7 7` gives 3 and `1 4 4 4 1` gives 3.

Now the tempting wrong turns.

**Wrong turn 1: no swap.** "Removing box `i` just takes `w[i]` away from its own tempo." So A = (all odd places) minus `w[i]` if `i` is odd, and B the same for even. **But this gives the wrong answer!** For Example 1 it prints 0. It thinks removing box 2 leaves A = 14 and B = 8, but box 3, box 4 and box 5 have all moved and changed tempo. The lesson: **when an element is removed and the rest close the gap, every index after it changes. Ask what each changed index means.**

**Wrong turn 2: the swap starts 1 box too early.** You know the suffix swaps, and you write `A = odd[i - 1] + (even[n] - even[i - 1])`. That suffix starts at box `i`, not at box `i + 1`, so the removed box is still counted, and on the wrong tempo. For Example 1 it also prints 0, and for `5` it prints 0 instead of 1, because box 1 is counted for tempo B. The lesson: **"after `i`" is the range `i + 1..n`, and its prefix sum form is `pre[n] - pre[i]`. Write the range first, then translate it, exactly as the lesson did for `pre[r] - pre[l - 1]`.**

> **Note:** For any range `l..r`, the prefix form is `pre[r] - pre[l - 1]`. "Before `i`" is `1..i - 1`, so it is `pre[i - 1]`. "After `i`" is `i + 1..n`, so it is `pre[n] - pre[i]`. Writing the range in words before the formula removes most off-by-one bugs.

**Wrong turn 3: `int` sums.** The sums reach 8 · 10^13, so `int` overflows. This bug is sneaky here, and it is worth understanding why. In Java (and in practice in C++), `int` arithmetic wraps around: it keeps only the value modulo 2^32 = 4,294,967,296. Wrapping does not change whether 2 numbers are equal *if they really are equal*. If the true A equals the true B, the wrapped A equals the wrapped B. So an `int` program never misses a fair box. It goes wrong only when the true A and B differ by **exactly a multiple of 2^32**: then their wrapped values are equal, and the program counts a box that is not fair. Random tests almost never hit that, so the `int` program passes almost everything. We built a test on purpose: 11 boxes where, after removing the last box, tempo A carries exactly 4,294,967,296 grams more than tempo B. The `int` version counts that removal; the 64-bit version does not. The lesson: **an overflow bug can hide behind lucky tests. Decide the type from the limits (8 · 10^4 · 10^9), never from whether the tests pass.** (In C++, signed overflow is undefined behaviour, which is even worse: the compiler may assume it never happens.)

**Wrong turn 4: really rebuild the row.** It is the brute force, correct and O(n^2). It runs out of time on the big tests.

The plan as pseudocode:

```
odd[0] = even[0] = 0
for i = 1..n:
    odd[i] = odd[i - 1] + (w[i] if i is odd else 0)
    even[i] = even[i - 1] + (w[i] if i is even else 0)
count = 0
for i = 1..n:
    A = odd[i - 1] + (even[n] - even[i])
    B = even[i - 1] + (odd[n] - odd[i])
    if A == B: count = count + 1
print count
```

**C++:**

```cpp
vector<long long> odd(n + 1, 0), even(n + 1, 0);
for (int i = 1; i <= n; i++) {
    odd[i] = odd[i - 1] + (i % 2 == 1 ? w[i] : 0);
    even[i] = even[i - 1] + (i % 2 == 0 ? w[i] : 0);
}
int count = 0;
for (int i = 1; i <= n; i++) {
    long long newOdd = odd[i - 1] + (even[n] - even[i]);
    long long newEven = even[i - 1] + (odd[n] - odd[i]);
    if (newOdd == newEven) count++;
}
cout << count << '\n';
```

**Java:**

```java
long[] odd = new long[n + 1], even = new long[n + 1];
for (int i = 1; i <= n; i++) {
    odd[i] = odd[i - 1] + (i % 2 == 1 ? w[i] : 0);
    even[i] = even[i - 1] + (i % 2 == 0 ? w[i] : 0);
}
int count = 0;
for (int i = 1; i <= n; i++) {
    long newOdd = odd[i - 1] + (even[n] - even[i]);
    long newEven = even[i - 1] + (odd[n] - odd[i]);
    if (newOdd == newEven) count++;
}
System.out.println(count);
```

Both programs are the same line by line. Both arrays have `n + 1` slots, so `odd[i - 1]` for `i = 1` reads the 0 at index 0.

## Writing The Solution

If the examples and the pseudocode are clear, this part is short. Sanity checks first:

- Do both prefix arrays have `n + 1` slots, with 0 at index 0?
- Does each box go into exactly 1 of the 2 arrays, by its original place?
- Is the part before `i` read as `[i - 1]` and the part after `i` as `[n] - [i]`?
- Does A take the *odd* prefix and the *even* suffix, and B the other way round?
- Are the sums 64-bit?
- Does `n = 1` print 1 and `n = 2` print 0?
- Is the input read fast? 8 · 10^4 numbers of 10 digits is about 880 KB.

[[code-tabs]]

The C++ and Java references match step by step: 1 pass to build `odd` and `even`, 1 pass to count. Java reads with the `In` class (`BufferedReader` plus `StringTokenizer`), because `Scanner` would be slow on 880 KB. JavaScript keeps plain numbers: the largest sum, 8 · 10^13, is below 2^53, so it stays exact. Python's integers never overflow.

> **Note:** The code is about 15 lines. The real work was the observation that removing a box swaps the tempo of every box after it. Once that is said in words, the 4 range sums write themselves.

## Testing / Reflection

Let's run the reference on sample 1, `3 4 6 8 5`. We watch the 2 prefix arrays fill up, then each removal being checked with 4 array reads.

[[visual:fair-removal-dry-run]]

`odd` ends as `0 3 3 9 9 14` and `even` as `0 0 4 4 12 12`. The checks give (12, 11), (11, 11), (11, 9), (9, 9) and (9, 12), so boxes 2 and 4 are fair and the program prints 2.

**Time complexity:** 2 passes over the boxes with O(1) work each, so O(n). For `n = 8 · 10^4` that is about 1.6 · 10^5 steps, against 6.4 · 10^9 for the brute force. Reading the input takes longer than the computation.

**Space complexity:** O(n) for the 2 prefix arrays. The shorter form with `D` needs 1 array, and you can even do it with O(1) extra memory: compute `D[n]` in a first pass, then walk again keeping only `D[i - 1]` and `D[i]`.

Interesting observations:

- **Removing an element shifts every index after it.** Anything that depends on the index (parity, a multiplier, a position-based colour) changes for the whole suffix.
- **Prefix sums by a condition** (here "odd place" and "even place") are as easy as plain prefix sums, and they answer "sum over a range, of only the elements that meet the condition".
- **"Everything except `i`" is a prefix plus a suffix.** With prefix sums both are O(1), so trying all `n` choices costs O(n).
- **An alternating sum turns 2 arrays into 1.** `D[i] = odd[i] - even[i]` makes the fairness test `D[i - 1] + D[i] = D[n]`.
- **Equal neighbours spread fairness.** If box `i` is fair and box `i + 1` weighs the same, box `i + 1` is fair too.

How we tested it:

- The brute force, which really removes each box, checked every small test.
- Example 1 and rows with fair boxes only at the start, only at the end or only in the middle catch the "no swap" and "swap starts at `i`" bugs.
- `n = 1` (answer 1) and `n = 2` (answer 0) check the smallest rows.
- All-equal rows give `n` fair boxes when `n` is odd and 0 when `n` is even; runs of equal weights give blocks of fair boxes.
- A generator plants thousands of fair boxes in rows of 8 · 10^4, so the count is large and every check matters.
- Rows of 8 · 10^4 boxes of up to 10^9 grams make the O(n^2) rebuild run out of time.
- Rows where the 2 sides differ by exactly 2^32 catch `int` sums.

Common mistakes:

- Forgetting that the boxes after the removed one change tempo.
- Starting the swapped part at box `i` instead of `i + 1`.
- Mixing up which side takes the odd suffix and which takes the even suffix.
- Using `int` for sums that reach 8 · 10^13.
- Special-casing `n = 1` and getting it wrong; the formula already gives 1.
- Rebuilding the row for every removal.

Related problems in this chapter: `equal-weight-split-point` (a balance point with a prefix and a suffix), `even-readings-in-range` (prefix counts by a condition) and `split-zeros-ones-score` (try every split, score each with prefix sums).

Interview follow-ups:

- **Print the fair boxes, not just the count.** Collect each `i` with `A == B` in a list and print it; the work stays O(n).
- **What if 3 tempos take places by `place % 3`?** Keep 3 prefix arrays, one per remainder. After removing `i`, a box at remainder `r` after `i` moves to remainder `r - 1` (mod 3), so the suffix rotates instead of swapping.
- **What if the owner removes a block of `L` boxes in a row instead of 1?** The prefix before the block stays, and the suffix after it shifts by `L` places. If `L` is even nothing swaps; if `L` is odd everything swaps. Still O(1) per block with the same 2 arrays.
- **What if weights can be negative (say, a box of helium balloons)?** Nothing changes in the method; only the range of the sums changes.
- **What if boxes are added and removed many times?** You need sums by parity that update fast. A Fenwick tree or a segment tree that stores, for each segment, the sum at its odd and even offsets handles it in O(log n) per change.

**Revision card:** `odd[i]`, `even[i]` = prefix sums of the odd-place and even-place weights; removing `i`: A = `odd[i - 1] + (even[n] - even[i])`, B = `even[i - 1] + (odd[n] - odd[i])`; count A = B; O(n); 64-bit; or with `D = odd - even`: fair when `D[i - 1] + D[i] = D[n]`. Traps: no swap, swap from `i`, `int` sums equal mod 2^32, rebuilding the row.

**When removing an element shifts the rest, split the array into the part that stays and the part that moves, and give each part its own prefix sum.**
