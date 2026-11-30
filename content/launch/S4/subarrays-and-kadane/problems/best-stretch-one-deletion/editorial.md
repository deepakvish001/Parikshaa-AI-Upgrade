## Problem

**Given the scores `a[1..n]` of `n` songs in a row, choose a block of consecutive songs and cut at most 1 song from inside it, so that at least 1 song is left. Print the largest possible sum of the songs that are left.**

```
Input:
5
3 -1 4 -9 6

Output:
12
```

Take all 5 songs and cut the song with score -9. What is left is `3 - 1 + 4 + 6 = 12`. Without the cut, the best block is only 6: either `3 - 1 + 4` or the last song alone.

## Understand The Problem

This is the maximum subarray sum of the lesson with one new rule: **1 song may be cut out of the block**. Before we write anything, let's be sure what is allowed and what is not, because this problem is mostly about the small print.

- **The block is consecutive.** We pick a start song `l` and an end song `r`, and the block is every song from `l` to `r`. We cannot pick songs 1, 3 and 5 and skip the rest. That would be a subsequence, not a subarray.
- **The cut is inside the block.** After we pick `l..r`, we may remove 1 song `k` with `l ≤ k ≤ r`. The songs on both sides of `k` stay in the highlight. So a cut glues 2 pieces of the concert together.
- **The cut is optional.** If the block has no bad song, we keep all of it.
- **At least 1 song is left.** A block of 1 song cannot lose that song, so the highlight is never empty. This rule decides the answer when every score is negative.

Here is Sample 1 as a table, with the indexes we will use in the code (0-based, so song 1 is index 0):

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a | 3 | -1 | 4 | -9 | 6 |

A few candidate highlights and their values:

- Block `0..2` with no cut: `3 - 1 + 4 = 6`.
- Block `0..2` with index 1 cut: `3 + 4 = 7`.
- Block `0..4` with index 3 cut: `3 - 1 + 4 + 6 = 12`.
- Block `2..4` with index 3 cut: `4 + 6 = 10`.

The best is 12. Notice that the winning block contains a bad song we keep (the -1) and a bad song we cut (the -9). One cut can only remove one song, so it goes to the worst song that stands between good runs.

> **Note:** "Delete at most 1 element" problems hide 2 traps in the word "at most". It means 0 deletions are allowed, so the plain answer is still a candidate. And it never means the block may become empty: say out loud in an interview, "the result keeps at least 1 element", and check that your code agrees.

The shape of the solution, before we know it:

```
read n and a[0..n-1] -> a few passes over the array -> print 1 number
```

### Questions about the input

- How many songs? **From 1 to 10^5.** A concert of 1 song is allowed, and then nothing can be cut.
- How big is a score? **From -10^4 to 10^4.** It can be 0, and it can be negative.
- Can every score be negative? **Yes.** Then the answer is negative too.
- Are the scores sorted in any way? **No.** They come in the order she sang them, and that order must stay.

### Questions about the output

- What do we print? **1 number, the value.** Not the block, not the cut song.
- Can the answer be 0? **Yes,** for example when every score is 0.
- Can it be negative? **Yes.** With scores `-5 -2 -7` the answer is -2. Printing 0 there is the classic mistake: 0 would be the value of an empty highlight, and an empty highlight is not allowed.
- How big can it get? At most `10^4 · 10^5 = 10^9`, which fits in a 32-bit `int` (up to `2,147,483,647`). We still use `long long` in C++ and `long` in Java, because it costs nothing and keeps sums like `fwd[i - 1] + bwd[i + 1]` safe if the limits ever grow.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand first.

**Example 1:** `3 -1 4 -9 6` → `12`.

**Why this example?** It has 2 bad songs, and only 1 of them is worth cutting. The -9 splits the concert into 2 good parts, `3 -1 4` (value 6) and `6`. Cutting it glues them into 12. Cutting the -1 instead gives only 7. So the example shows that the cut joins 2 pieces, and that the piece on the left may still keep a bad song.

**Example 2:** `-5 -2 -7` → `-2`.

**Why this example?** Every song fell flat. The best highlight is the single song with -2. A cut never helps: cutting from a block of 2 songs leaves 1 song, which is no better than taking that 1 song as the block. And the answer is not 0, because the highlight must keep a song.

**Example 3:** `2 3 1 4` → `10`.

**Why this example?** There is nothing bad to cut, so the best is the whole concert with no cut. It checks that we do not force a cut. A solution that always removes the smallest song would print `10 - 1 = 9`.

**Example 4:** `5 -1 -1 5` → `9`.

**Why this example?** There are 2 bad songs between the good ones, and we have only 1 cut. Cutting 1 of the -1 songs gives `5 - 1 + 5 = 9`. The plain block without a cut gives 8. So the cut helps even when it cannot remove every bad song in the gap.

Let's work Example 1 by hand, the slow and honest way. For every block `l..r` we ask: what is its best value? If we cut nothing, it is the sum. If we cut 1 song, we should cut the smallest score in the block, and only if that score is negative. So the best value of a block is "sum, minus the smallest score if it is negative and the block has 2 or more songs".

- `0..0`: sum 3. Value 3.
- `0..1`: sum 2, smallest -1. Value 3.
- `0..2`: sum 6, smallest -1. Value 7.
- `0..3`: sum -3, smallest -9. Value 6.
- `0..4`: sum 3, smallest -9. Value 12.
- `2..4`: sum 1, smallest -9. Value 10.
- `4..4`: sum 6. Value 6.

The other blocks are smaller. The best is 12, from block `0..4` with -9 cut.

Observations:

- **For a fixed block, the best cut is its smallest negative score.** That makes the brute force easy: try every block and keep its sum and its minimum.
- **A cut at index `k` splits the highlight into a left piece that ends at `k - 1` and a right piece that starts at `k + 1`.** The 2 pieces do not affect each other. To make the total as big as possible, each piece should be as big as possible on its own.
- **"The best block that ends at `k - 1`" is exactly what Kadane computes.** It is the `cur` value of the lesson at index `k - 1`.
- **"The best block that starts at `k + 1`" is Kadane run from the right.** Same rule, the other direction.

**A wrong turn first.** The lesson's Kadane finds the best block in 1 pass. A natural idea is: find that block, then cut its smallest score. On Example 1, Kadane finds the block `0..2` with value 6 (or the single 6 at index 4, also 6). Cutting the -1 from `0..2` gives 7. **But this gives the wrong answer!** The answer is 12. The best block with a cut, `0..4`, has value 3 without the cut, so Kadane never even looks at it as a candidate. **Lesson: the best block without a cut and the best block with a cut can be completely different blocks. A rule that changes the value of a block has to be part of the search, not a repair done afterwards.**

**A second wrong turn.** Someone writes a 1-pass version with 2 running values, `keep` (best block ending here, no cut) and `drop` (best block ending here, 1 song cut), and starts `drop` at 0 for the first song, reasoning "if the first song is cut, the sum is 0". On Example 2 it prints 0. **But this gives the wrong answer!** The answer is -2. A block of 1 song with its only song cut is an empty highlight, and the statement forbids it. **Lesson: when you start a running value, ask what real choice it stands for. If no real choice gives that value, the start is wrong.** We come back to the correct start for this 1-pass version at the end.

### Brute force

Try every block, as in the hand run. For a fixed start `l`, move `r` to the right and keep 2 running values: the sum of `a[l..r]` and the smallest score in `a[l..r]`. Each step updates both in O(1).

```
best = a[0]
for l = 0 .. n-1:
    sum = 0, low = +infinity
    for r = l .. n-1:
        sum += a[r]
        low = min(low, a[r])
        cand = sum
        if r > l and low < 0: cand = sum - low
        best = max(best, cand)
print best
```

The check `r > l` is the "at least 1 song is left" rule: a block of 1 song is never cut. The check `low < 0` is "the cut is optional": we only cut a song that lowers the total. `best` starts at a real value, `a[0]`, not at 0.

Is it correct? Every highlight is some block `l..r` with at most 1 song cut, and for that block we take the best possible cut. So we look at every legal highlight in its best form.

How slow is it? There are `n(n + 1) / 2` blocks. For `n = 10^5` that is about `5 · 10^9` blocks, each with a few operations. On our machine the C++ version takes about 4.6 seconds on the largest tests, against a 1 second limit. It is still a fine checker for small tests, and it is what we compare against.

Where is the waste? For every start `l` we walk the whole rest of the concert again. Most of those blocks are hopeless, and the blocks that matter share their pieces. We need a way to look at each cut position once.

### Optimal

Turn the problem around. Instead of "pick a block, then pick a cut", say **"pick the cut first"**.

**Case 1: no cut.** Then the highlight is a plain block, and the best one is plain Kadane. Let `fwd[i]` be the best sum of a block that **ends at index `i`**:

```
fwd[0] = a[0]
fwd[i] = max(a[i], fwd[i - 1] + a[i])
```

This is the "start fresh or extend" rule of the lesson. The best block with no cut is the largest `fwd[i]`.

**Case 2: cut index `k`.** The highlight is a left piece `a[l..k-1]` and a right piece `a[k+1..r]`. If the cut is at the edge of the block (`k = l` or `k = r`), one piece is empty, and the highlight is really a plain block that Case 1 already covers. So we only need cuts with both pieces non-empty, which means `1 ≤ k ≤ n - 2`.

The left piece must end at `k - 1`, and the best such piece has value `fwd[k - 1]`. The right piece must start at `k + 1`. Let `bwd[i]` be the best sum of a block that **starts at index `i`**, which is Kadane run from the right end:

```
bwd[n - 1] = a[n - 1]
bwd[i] = max(a[i], bwd[i + 1] + a[i])
```

The 2 pieces are chosen independently, so the best highlight with cut `k` is `fwd[k - 1] + bwd[k + 1]`.

**The answer** is the largest of all of these:

```
answer = max( max over i of fwd[i],  max over 1 ≤ k ≤ n - 2 of fwd[k - 1] + bwd[k + 1] )
```

Let's walk Example 1 with the table:

| index | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| a | 3 | -1 | 4 | -9 | 6 |
| fwd | 3 | 2 | 6 | -3 | 6 |
| bwd | 6 | 3 | 4 | -3 | 6 |

How each value comes:

- `fwd[1] = max(-1, 3 - 1) = 2`: extend. `fwd[2] = max(4, 2 + 4) = 6`: extend. `fwd[3] = max(-9, 6 - 9) = -3`: extend, even though the result is negative, because -3 is better than -9 alone. `fwd[4] = max(6, -3 + 6) = 6`: here both are equal, and starting fresh is as good as extending.
- From the right: `bwd[4] = 6`, `bwd[3] = max(-9, -9 + 6) = -3`, `bwd[2] = max(4, 4 - 3) = 4`: start fresh, the -3 behind it would only hurt. `bwd[1] = max(-1, -1 + 4) = 3`, `bwd[0] = max(3, 3 + 3) = 6`.

The cuts:

- Cut index 1: `fwd[0] + bwd[2] = 3 + 4 = 7`.
- Cut index 2: `fwd[1] + bwd[3] = 2 + (-3) = -1`. Cutting a good song is a bad idea, and the formula shows it.
- Cut index 3: `fwd[2] + bwd[4] = 6 + 6 = 12`.

The largest `fwd[i]` is 6, and the largest cut value is 12. The answer is 12, as in the hand run.

Example 2, `-5 -2 -7`: `fwd = -5 -2 -7`, `bwd = -5 -2 -7`. The only inner cut is index 1: `fwd[0] + bwd[2] = -5 + (-7) = -12`. The largest `fwd[i]` is -2. The answer is -2. Because every value comes from a real block, the answer can never be the 0 of an empty highlight.

Example 4, `5 -1 -1 5`: `fwd = 5 4 3 8` and `bwd = 8 3 4 5`. Cut index 1: `fwd[0] + bwd[2] = 5 + 4 = 9`. Cut index 2: `fwd[1] + bwd[3] = 4 + 5 = 9`. The largest `fwd[i]` is 8. The answer is 9. Both cuts tie, and the statement only asks for the value, so the tie does not matter.

> **Note:** We never check whether `a[k]` is negative before trying the cut at `k`. We do not need to. If `a[k] ≥ 0`, then `fwd[k - 1] + bwd[k + 1]` is at most `fwd[k - 1] + a[k] + bwd[k + 1]`, which is the value of a plain block, and plain blocks are already in Case 1. A useless cut can never win, so the formula filters it out by itself.

**Why is it correct?** We need 2 directions.

1. **Every value we compute is a real highlight.** `fwd[i]` is the sum of an actual block ending at `i`. `fwd[k - 1] + bwd[k + 1]` is the sum of an actual block ending at `k - 1`, then the song `k`, then an actual block starting at `k + 1`. Together they form 1 consecutive block with song `k` cut, and at least 2 songs are left. So the answer is never too big.
2. **The best highlight is among the values we compute.** Take the best highlight. If it has no cut, it is a block ending at some `i`, and its value is at most `fwd[i]`. If it has a cut at `k` with both pieces non-empty, its left piece ends at `k - 1` and is at most `fwd[k - 1]`, and its right piece starts at `k + 1` and is at most `bwd[k + 1]`. If the cut is at an edge, it is a plain block. So the answer is never too small.

Both directions together give exactly the answer.

**A picture that helps.** Think of the concert as a road with potholes. `fwd` is a driver coming from the left who, at every point, remembers the best stretch of road that ends exactly here. `bwd` is a driver coming from the right, doing the same thing. The cut is a bridge over 1 pothole. For every pothole, ask the left driver "best stretch that ends just before it" and the right driver "best stretch that starts just after it", and add the 2 answers.

**Complexity boxes.** The brute force is O(n^2). Can sorting help? No: the songs must stay in concert order, so sorting destroys the problem. Can a single pass of Kadane do it? A single pass knows only the best block ending here, so on its own it cannot see what comes after a cut. Our solution makes 3 passes: left to right for `fwd`, right to left for `bwd`, and 1 pass over the cuts. That is O(n), and we cannot do better, because we must at least read every score.

## Writing The Solution

The plan is short, so let's go through the sanity checks before the code:

- Does `fwd[0]` start at `a[0]` and `bwd[n - 1]` at `a[n - 1]`, not at 0?
- Does `best` start at a real block value, `a[0]`, not at 0?
- Does the cut loop run only over `1 ≤ i ≤ n - 2`, so `fwd[i - 1]` and `bwd[i + 1]` both exist? For `n = 1` or `n = 2` the loop does nothing.
- Is the no-cut case included in `best`, not only the cut values?
- Are the values 64-bit, so the sum of 2 pieces cannot overflow?

Here is the C++ program, the same one as in the code tabs:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<long long> fwd(n), bwd(n);
    fwd[0] = a[0];
    long long best = a[0];
    for (int i = 1; i < n; i++) {
        fwd[i] = max(a[i], fwd[i - 1] + a[i]);
        best = max(best, fwd[i]);
    }
    bwd[n - 1] = a[n - 1];
    for (int i = n - 2; i >= 0; i--) {
        bwd[i] = max(a[i], bwd[i + 1] + a[i]);
    }
    for (int i = 1; i + 1 < n; i++) {
        long long joined = fwd[i - 1] + bwd[i + 1];
        best = max(best, joined);
    }
    cout << best << '\n';
    return 0;
}
```

The loop condition `i + 1 < n` is the same as `i ≤ n - 2`. It is written this way so it reads as "there is a song after `i`".

And the Java program, line for line the same:

```java
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        long[] fwd = new long[n], bwd = new long[n];
        fwd[0] = a[0];
        long best = a[0];
        for (int i = 1; i < n; i++) {
            fwd[i] = Math.max(a[i], fwd[i - 1] + a[i]);
            best = Math.max(best, fwd[i]);
        }
        bwd[n - 1] = a[n - 1];
        for (int i = n - 2; i >= 0; i--) {
            bwd[i] = Math.max(a[i], bwd[i + 1] + a[i]);
        }
        for (int i = 1; i + 1 < n; i++) {
            long joined = fwd[i - 1] + bwd[i + 1];
            best = Math.max(best, joined);
        }
        System.out.println(best);
    }
}
```

The `In` class at the bottom of the full Java program reads numbers with a `BufferedReader` and a `StringTokenizer`. With `10^5` numbers, `Scanner` would also work, but it is slow enough to matter on bigger inputs, so we keep the habit.

[[code-tabs]]

All 5 versions follow the same 3 passes. The Python one builds `fwd` and `bwd` as lists and uses `max` with 2 arguments; at `10^5` songs it runs in well under 100 ms. The C version writes a tiny `max2` helper, because C has no `max` for `long long`. The JavaScript version uses plain numbers, which are exact for every whole number up to about `9 · 10^15`, far above our largest total of `10^9`.

**About memory.** We keep 3 arrays of `n` values. That is about 2.4 MB for `n = 10^5` with 64-bit values, far below the limit. You can drop `fwd` as an array by doing the cut pass inside the `bwd` loop with a saved copy of the left values, but the 3-pass version is easier to check by eye, and the limit gives us room.

## Testing / Reflection

Let's run the code on Sample 1. We watch `fwd` fill from the left, `bwd` fill from the right, and then every cut add a left piece to a right piece.

[[visual:one-cut-dry-run]]

`fwd` becomes 3, 2, 6, -3, 6 and `bwd` becomes 6, 3, 4, -3, 6. The cuts give 7, -1 and 12, and the program prints 12.

**Time complexity:** O(n). There are 3 passes of `n` steps each, with O(1) work per step. For `n = 10^5` that is about `3 · 10^5` simple steps, against about `5 · 10^9` for the brute force.

**Space complexity:** O(n) for `a`, `fwd` and `bwd`.

Interesting observations:

- **"Cut 1 element" becomes "join a prefix piece and a suffix piece".** The cut position is the seam. Many "remove 1 thing" problems turn into "best thing that ends just before + best thing that starts just after".
- **Kadane from the right is the same rule in a mirror.** `bwd[i] = max(a[i], bwd[i + 1] + a[i])` reads exactly like `fwd`, with `i + 1` in place of `i - 1`.
- **A cut at the edge of a block is no cut at all.** That is why the cut loop skips index 0 and index `n - 1`, and why `n ≤ 2` needs no cut loop.
- **A useless cut filters itself out.** Cutting a non-negative score never beats keeping it, so the formula needs no `if (a[k] < 0)`.
- **The empty highlight is the whole difficulty of Example 2.** Every value we compute is a real block, so 0 can only appear when a real block sums to 0.

How we tested it:

- The brute force, trying every block with its sum and minimum, checked every small test.
- Concerts of 1 and 2 songs check the "at least 1 song is left" rule and an empty cut loop.
- Concerts where every score is negative, including `-10^4` for all `10^5` songs, catch the 0 start.
- "Good runs split by 1 or 2 bad songs" tests, small and at `10^5` songs, catch "Kadane first, then cut its smallest".
- A test with 2 strong runs far apart, joined by 1 very bad song, makes the best highlight a block whose plain sum is small.
- `10^5` songs with random scores catch the O(n^2) brute force: it runs about 4.6 seconds against the 1 second limit.
- All scores at `10^4` give the largest answer, `10^9`.

Common mistakes:

- Starting `best`, `fwd[0]` or a running "cut" value at 0. It prints 0 when every score is negative.
- Running plain Kadane, then cutting the smallest score of the block it found.
- Forgetting the no-cut case and taking only the largest `fwd[k - 1] + bwd[k + 1]`. On `2 3 1 4` that cuts a good song and prints 9.
- Reading `fwd[-1]` or `bwd[n]` by letting the cut loop run from 0 to `n - 1`.
- Always cutting a song, even when the block has none worth cutting.

**The 1-pass version, and its trap.** You can also keep 2 running values while you go left to right: `keep`, the best block ending here with no cut, and `drop`, the best block ending here with exactly 1 song cut. The update is:

```
drop = max(drop + a[i], keep)    // cut an earlier song, or cut song i itself
keep = max(a[i], keep + a[i])    // plain Kadane
best = max(best, keep, drop)
```

The order matters: `drop` must use the old `keep`, the best block that ends at `i - 1`, because cutting song `i` keeps exactly that block. The real question is the start. At the first song there is no legal `drop` at all: cutting the only song leaves nothing. So `drop` must start as "impossible", not as 0. In C++ you may want `LLONG_MIN` for "impossible", but then `drop + a[i]` overflows. Use a safe sentinel like `-10^18` instead, or start the loop so that `drop` is first set from `keep` at index 1. The fixed version gives the same answers as the 3 passes, with O(1) extra memory.

Related problems in this chapter: `best-stretch-min-length-k` (the best block with a length rule, again built from a running prefix value), `two-disjoint-best-stretches` (2 separate blocks, solved with the same left and right Kadane arrays) and `flip-one-block-total` (a different 1-time change to a block, solved by a minimum-sum Kadane).

Interview follow-ups:

- **What if you may cut up to `m` songs?** Keep `m + 1` running values, `best[j]` for "ends here with `j` cuts". Each step costs O(m), so O(n · m) in all.
- **What if the cut must be used?** Then a block of at least 2 songs is needed, and the no-cut case is not a candidate. Take only the cut values for blocks of 2 or more songs, and decide with the interviewer what to print when `n = 1`.
- **What if you must also print the block and the cut song?** Store, next to `fwd[i]`, where its block starts, and next to `bwd[i]`, where its block ends. The best cut `k` then gives the start from `fwd[k - 1]` and the end from `bwd[k + 1]`.
- **What if the concert is a circle, so the highlight may wrap from the last song to the first?** Combine this with the circular trick of the lesson: total minus the worst block, with care for the case where everything is taken.
- **What if the cut song is replaced by a fixed score `x` instead of removed?** The join becomes `fwd[k - 1] + x + bwd[k + 1]`, and it helps only when `x > a[k]`.

**Revision card:** `fwd[i]` = best block ending at `i`; `bwd[i]` = best block starting at `i`; answer = max of the largest `fwd[i]` and the largest `fwd[k - 1] + bwd[k + 1]` for inner `k`; O(n); start from real values, never 0.

**When a problem lets you remove 1 element from a block, stop searching for the block and search for the removed element instead: the best piece that ends just before it, plus the best piece that starts just after it.**
