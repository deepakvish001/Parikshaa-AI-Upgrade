## Problem

**Given a strip of `n` lights, `0` for red and `1` for green, find the fewest lights to repaint so that the strip becomes some red lights followed by some green lights. Either part may be empty. Answer this for `t` strips.**

```
Input:
2
4
0101
4
1100

Output:
1
2
```

For `0101`, repainting 1 light is enough: light 1 turns red and we get `0001`, or light 2 turns green and we get `0111`. For `1100`, every shape with both colours costs 3 or 4, but painting the whole strip red costs 2 (the two `1`s), and so does painting it all green. So the answers are 1 and 2.

## Understand The Problem

Let's not jump to code. A clear picture of what a "correct strip" is makes the rest easy.

A correct strip is **a block of `0`s, then a block of `1`s**. So it is fully described by 1 number: **where the red block ends**. Call it the **cut** `c`. Lights `0` to `c - 1` are red, and lights `c` to `n - 1` are green.

- `c = 0` means no red light at all: the strip is all green, `111...1`.
- `c = n` means no green light at all: the strip is all red, `000...0`.
- Any `c` in between gives both colours, like `c = 3` for `0001111` when `n = 7`.

So a strip of `n` lights has exactly **`n + 1` correct shapes**, one for each cut from 0 to `n`. For `n = 4` they are `1111`, `0111`, `0011`, `0001` and `0000`.

Now the cost. For 1 fixed target shape, a light must be repainted exactly when it differs from the target. Nothing else matters: repainting a light 2 times is never useful, and lights do not affect each other. So **the cost of a target is the number of positions where the strip and the target differ**, and the answer is the smallest such cost over the `n + 1` targets.

> **Note:** Before coding, ask what the answer is made of. Here it is "the best of a small family of targets". Once you can list the family (the `n + 1` cuts) and price 1 member quickly, the problem is solved.

The shape of the solution, before we know it:

```
read t; for each strip: read n and s -> price every cut c = 0..n -> print the smallest price
```

### Questions about the input

- How many strips? **From 1 to 10^4.**
- How long is 1 strip? **From 1 to 8 · 10^5 lights.**
- How long are all strips together? **At most 8 · 10^5 lights.** So the total work must be about linear in the total length.
- Which characters? **Only `0` and `1`.** No spaces inside a strip.
- Can a strip have 1 light? **Yes.** Then it is already correct: `0` is all red and `1` is all green.

### Questions about the output

- How many lines? **1 per strip, `t` lines.**
- What range? **From 0 to `n / 2`, rounded down.** Painting all lights one colour costs `min(zeros, ones)`, and that is never more than half of `n`. So the answer fits easily in an `int`.
- Can the answer be unclear? **No.** It is 1 number, the minimum, and a minimum is unique even when several cuts reach it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's price a few strips by hand.

**Example 1:** `0101` → `1`.

**Why this example?** It is short, and its best cuts are in the middle (cut 1 gives `0111`, cut 3 gives `0001`). Painting everything one colour would cost 2. So a solution that only tries "all red" and "all green" fails here.

**Example 2:** `1100` → `2`.

**Why this example?** It is the opposite order, green first. Every middle cut is worse than the ends: the best targets are `0000` and `1111`, cut 4 and cut 0. A solution that tries only the cuts 1 to `n - 1` prints 3 here.

**Example 3:** `000` → `0`, and `100001` → `1`.

**Why this example?** `000` is already correct with an empty green part, so the answer must be 0, and only cut `n = 3` gives 0. In `100001` the first light is the only problem if we keep the last light green: the best target is `000001`, cut 5. A rule like "cut at the first `1`" would choose cut 0 and pay 4.

**Example 4:** `001101011` → `2`.

**Why this example?** It is long enough that you cannot see the answer at a glance. The best cut is 2: the left part `00` is fine, and the right part `1101011` has 2 red lights to fix. Painting it all one colour would cost 4 (zeros) or 5 (ones).

Let's start from index 0 and price every cut of Example 1, `s = 0101`, by comparing with the target, light by light:

- Cut 0, target `1111`: light 0 is `0` (differs), light 1 is `1` (same), light 2 is `0` (differs), light 3 is `1` (same). Cost 2.
- Cut 1, target `0111`: only light 2 differs. Cost 1.
- Cut 2, target `0011`: light 1 differs (`1` where red is wanted) and light 2 differs (`0` where green is wanted). Cost 2.
- Cut 3, target `0001`: only light 1 differs. Cost 1.
- Cut 4, target `0000`: lights 1 and 3 differ. Cost 2.

The smallest is 1. Look at what "differs" meant in each line. On the left of the cut, a light differs when it is `1`. On the right of the cut, a light differs when it is `0`. So:

```
cost(c) = (number of '1' in s[0..c-1]) + (number of '0' in s[c..n-1])
```

Observations:

- **There are only `n + 1` candidates.** Every correct strip is fixed by its cut, so trying all cuts is complete: nothing can be missed.
- **The cost splits into 2 counts.** Ones on the left plus zeros on the right. Both are counts over a range, and counting over a range is what prefix sums are for.
- **The answer is at least 0 and at most `min(ones, zeros)`.** Cut 0 costs the number of zeros and cut `n` costs the number of ones, so those 2 give an easy upper bound.
- **The ends are real candidates.** Cut 0 and cut `n` are the "one part is empty" cases. The statement allows them, and Examples 2 and 3 need them.

**A wrong turn first.** It is tempting to decide the cut greedily: "the red part should end where the first green light is". So in `100001`, the first `1` is at index 0, we cut at 0, and we repaint every `0` after it: 4 repaints. **But this gives the wrong answer!** The answer is 1: repaint that first `1` and cut at 5. One early green light pulled the cut to the very front. **Lesson: when the choice is "where to split", 1 light can mislead a greedy rule; price every split, it is cheap once each price costs O(1).**

A second tempting shortcut is "paint the whole strip in the colour that needs fewer repaints", which is `min(zeros, ones)`. It works on `1100` and on `100001`, so it looks right for a while. On `0101` it gives 2, but `0111` costs only 1. The shortcut tries only 2 of the `n + 1` cuts.

### Brute force

The plain way is exactly the hand method: for every cut, walk the strip and count.

```
best = n
for c in 0..n:
    cost = 0
    for i in 0..c-1:   if s[i] == '1': cost += 1
    for i in c..n-1:   if s[i] == '0': cost += 1
    best = min(best, cost)
print best
```

It is clearly correct, because it prices every correct shape by its definition.

But each cut walks the whole strip, `n` steps, and there are `n + 1` cuts. For 1 strip of `n = 8 · 10^5` lights that is about `8 · 10^5 · 8 · 10^5 = 6.4 · 10^11` steps. Even at 10^9 simple steps per second, that is more than 10 minutes, and the limit is 1 second. It is a fine checker for short strips, and we use it as one.

Where is the waste? Cut 3 and cut 4 share almost everything: their left parts differ by 1 light. Yet the brute force counts the left part of cut 4 from scratch. The counts for neighbouring cuts are nearly the same, so we should not count again.

### Optimal

Count the ones once, as a prefix count.

**Step 1: the prefix count.** Let `pre[c]` be the number of `1` among the first `c` lights, `s[0..c-1]`. Then `pre[0] = 0`, and

```
pre[i + 1] = pre[i] + (s[i] == '1' ? 1 : 0)
```

The array has `n + 1` entries, `pre[0]` to `pre[n]`, one for each cut. `pre[n]` is the number of ones in the whole strip; call it `ones`.

**Step 2: the 2 counts of a cut in O(1).**

- Ones on the left of cut `c`: that is exactly `pre[c]`.
- Zeros on the right: the right part `s[c..n-1]` has `n - c` lights. Of them, `ones - pre[c]` are ones (all ones minus the ones on the left). The rest are zeros: `(n - c) - (ones - pre[c])`.

So

```
cost(c) = pre[c] + (n - c) - (ones - pre[c])
```

**Step 3: the minimum.** Walk `c` from 0 to `n`, keep the smallest cost, print it.

Let's walk Example 1, `s = 0101`, `n = 4`:

| c | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| pre[c] | 0 | 0 | 1 | 1 | 2 |
| ones on the left | 0 | 0 | 1 | 1 | 2 |
| zeros on the right | 2 | 1 | 1 | 0 | 0 |
| cost | 2 | 1 | 2 | 1 | 2 |

`ones = pre[4] = 2`. For cut 2, the right part has `4 - 2 = 2` lights, `2 - 1 = 1` of them is a one, so `2 - 1 = 1` is a zero, and the cost is `1 + 1 = 2`. The minimum over the row is 1, as we found by hand.

And Example 2, `s = 1100`: `pre = 0 1 2 2 2`, `ones = 2`. The costs are `0 + 2 = 2`, `1 + 2 = 3`, `2 + 2 = 4`, `2 + 1 = 3` and `2 + 0 = 2`. The minimum is 2, and it sits at both ends, cut 0 and cut 4. A loop from 1 to `n - 1` would never see it.

Now Example 4, `s = 001101011`, `n = 9`, where the best cut hides in the middle. `pre = 0 0 0 1 2 2 3 3 4 5` and `ones = 5`, so the strip has `9 - 5 = 4` zeros.

| c | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| pre[c] | 0 | 0 | 0 | 1 | 2 | 2 | 3 | 3 | 4 | 5 |
| cost | 4 | 3 | 2 | 3 | 4 | 3 | 4 | 3 | 4 | 5 |

The costs go down while the cut passes the first 2 zeros, then jump up and down by 1 at every light. The smallest is 2, at cut 2, and the ends give 4 and 5. Notice that the costs are not "first falling, then rising": they wobble, with several local dips (cut 5 and cut 7 cost 3). So we cannot stop at the first dip, or binary search on the cut. We must look at all of them, and with O(1) per cut that is cheap.

There is a neat way to see the formula. Expand it: `pre[c] + (n - c) - (ones - pre[c]) = 2 · pre[c] - c + (n - ones)`. The last part, the number of zeros, is the same for every cut. So **the best cut is the one with the smallest `2 · pre[c] - c`**. In words: every `1` before the cut costs 1 to fix, and every `0` before the cut saves 1 that we would otherwise pay on the right. For Example 4, `2 · pre[c] - c` is 0, -1, -2, -1, 0, -1, 0, -1, 0, 1, and its minimum -2 plus the 4 zeros gives 2 again.

> **Note:** With `pre` of size `n + 1`, the index `c` means "the first `c` lights", so `pre[c]` covers `s[0..c-1]`. That is why the cuts run from 0 to `n` inclusive, and why the loop is `c <= n`, not `c < n`. Mixing "the first `c` lights" with "up to index `c`" is the classic off-by-one of this chapter.

**C++.**

```cpp
vector<int> pre(n + 1, 0);
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s[i] == '1');
int ones = pre[n];
int best = n;
for (int c = 0; c <= n; c++) {
    int leftOnes = pre[c];
    int rightZeros = (n - c) - (ones - pre[c]);
    best = min(best, leftOnes + rightZeros);
}
```

In C++, `(s[i] == '1')` is a `bool`, and adding it to an `int` adds 1 or 0. `best` starts at `n`: no cut can cost more than `n` repaints, so the first cut already gives a real value.

**Java.**

```java
int[] pre = new int[n + 1];
for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + (s.charAt(i) == '1' ? 1 : 0);
int ones = pre[n];
int best = n;
for (int c = 0; c <= n; c++) {
    int leftOnes = pre[c];
    int rightZeros = (n - c) - (ones - pre[c]);
    best = Math.min(best, leftOnes + rightZeros);
}
```

Java does not add a `boolean` to an `int`, so we write `? 1 : 0`. `new int[n + 1]` is filled with zeros, so `pre[0] = 0` comes for free.

**Why is it correct?** Every correct strip is "red up to some cut, green after it", and the loop visits every cut from 0 to `n`, so every correct strip is priced. For a fixed cut, the lights to repaint are exactly the ones on the left and the zeros on the right, and the formula counts exactly those: `pre[c]` is the ones on the left by definition, and the zeros on the right are the right length minus the ones on the right. The minimum over all candidates is the answer.

**An even lighter version.** Look at how the cost changes from cut `c` to cut `c + 1`. Light `c` moves from the right part to the left part. If it is `1`, it was fine on the right and is now wrong on the left: the cost goes up by 1. If it is `0`, it was wrong on the right and is now fine on the left: the cost goes down by 1. So start with `cost(0) = zeros`, and walk the strip adding `+1` for each `1` and `-1` for each `0`, keeping the minimum. This needs no array at all, only 2 numbers. It is the same idea: a prefix sum of `+1` and `-1` values. We keep the `pre` array in the code because it shows the 2 counts clearly, and both are O(n).

Now the other wrong turns, the ones that look almost right.

**Counting the wrong digit.** Someone builds a prefix count of zeros and writes "zeros on the left plus ones on the right". **But this gives the wrong answer!** That formula prices the strip `1...10...0`, green first. On `0101` it gives 2 instead of 1, and on `1100` it gives 0, because `1100` is already "green then red". Our answer there is 2. **Lesson: before writing the formula, say in words which lights are wrong on each side: on the red side the green ones, on the green side the red ones.**

**Forgetting the ends.** Writing `for (int c = 1; c < n; c++)` feels natural, because "a cut is between 2 lights". But the statement says either part may be empty. On `1100` this loop gives 3 instead of 2, and on a strip of 1 light the loop does not run at all and prints the starting value. Cut 0 and cut `n` are part of the family.

> **Note:** "Either part may be empty" in a statement is a strong hint to check `c = 0` and `c = n` by hand. Many split problems hide their trickiest test in the empty part.

**Complexity boxes.** The brute force is O(n^2) per strip. What would be better? O(n log n) would mean sorting or a binary search, but the lights must stay in their order, so sorting destroys the problem. O(n) means 1 pass with O(1) work per cut, and that is exactly what the prefix count gives. We cannot do better than O(n), because every light can change the answer, so every light must be read.

## Writing The Solution

If the formula and the hand run are clear, the code is short. Sanity checks first:

- Is `pre` of size `n + 1`, with `pre[0] = 0`?
- Does `pre[c]` mean the ones among the first `c` lights, `s[0..c-1]`?
- Does the cut loop run from 0 to `n` inclusive?
- Are the zeros on the right `(n - c) - (ones - pre[c])`, not `n - pre[c]` or something close?
- Is `best` started at a value at least as large as every cost (`n` works)?
- Is each strip read as 1 token, and are all answers collected in 1 output string?

**Many strips in 1 input.** Each strip is a fresh problem, so everything that belongs to a strip is created inside the loop: `pre`, `ones` and `best`. A `best` kept from the previous strip, or a `pre` array that is reused without resetting `pre[0]`, gives wrong answers only on the second or later strip, and Sample 1 has 2 strips for exactly that reason. Making a new `pre` of size `n + 1` for each strip is fine: the lengths add up to at most 8 · 10^5, so all the arrays together are at most 8 · 10^5 + 10^4 entries. That is what the "sum of n" limit promises. Without it, 10^4 strips of 8 · 10^5 lights each would be 8 · 10^9 lights, far too many to even read.

[[code-tabs]]

The C++ and Java code match step by step: read `t`, and for each strip read `n` and the string, build `pre`, price every cut, and append the smallest price to the output. C++ reads with `cin` after `ios::sync_with_stdio(false)`, and Java reads with the small `In` class (a `BufferedReader` and a `StringTokenizer`), because a slow reader on 8 · 10^5 characters and 10^4 strips wastes time. The C version keeps 1 buffer for the longest strip and reuses it for every strip.

## Testing / Reflection

Let's run the code on Sample 1, the strips `0101` and `1100`. We watch every cut being priced, and the answer of each strip.

[[visual:cuts-dry-run]]

For `0101` the costs of the cuts 0 to 4 are 2, 1, 2, 1, 2, so the answer is 1. For `1100` they are 2, 3, 4, 3, 2, so the answer is 2, found at the 2 ends. The output is `1` and `2`.

**Time complexity:** building `pre` takes O(n) and pricing the `n + 1` cuts takes O(n), so each strip costs O(n). Over all strips that is O(sum of n), about 1.6 · 10^6 simple steps for 8 · 10^5 lights.

**Space complexity:** O(n) for `pre` (O(1) with the running-cost version).

Interesting observations:

- **"Some of A, then some of B" means "try every cut".** The family of targets is small, `n + 1` members, so we can price each one.
- **A prefix count turns each price into O(1).** Ones on the left come straight from `pre`; zeros on the right come from the length minus the ones on the right.
- **Neighbouring cuts differ by 1 light.** That is why the cost changes by exactly +1 or -1, and why a running value is enough.
- **The ends matter.** All red and all green are correct strips, and some strips need them.
- **There is a built-in self-check.** For the same cut, the cost of "red then green" plus the cost of "green then red" is exactly `n`, because every light is wrong in exactly 1 of the 2 targets. If your 2 formulas do not add up to `n`, one of them is wrong.

How we tested it:

- The brute force, counting each cut from scratch, checked every small test.
- Strips that are all red or all green, and strips like `1110000`, catch a loop that skips cut 0 or cut `n`.
- Strips like `0101` and noisy sorted strips catch "paint everything one colour".
- Strips with green first catch the swapped formula, zeros on the left and ones on the right.
- 1 strip of 8 · 10^5 lights catches the O(n^2) recount, and 10^4 short strips check that nothing is left over from the previous strip.
- Strips of 1 light check the smallest case.

Common mistakes:

- A cut loop from 1 to `n - 1`, which forgets the empty parts.
- Counting zeros on the left and ones on the right, the opposite order.
- Using `pre[c]` as "ones up to and including index `c`" and then being 1 light off.
- Recounting the left and right parts for every cut.
- Starting `best` at 0, so the minimum never changes.

Related problems in this chapter: `split-zeros-ones-score` (the same kind of split, scored the other way: zeros on the left plus ones on the right, maximised), `equal-weight-split-point` (a split point found with a prefix sum and the total) and `even-readings-in-range` (prefix counts of a yes/no property).

Interview follow-ups:

- **Can you do it without an extra array?** Yes: keep a running cost, start at the number of zeros, add 1 for each `1` and subtract 1 for each `0` as the cut moves right, and keep the minimum.
- **What if repainting red to green costs `a` and green to red costs `b`?** The left part repaints its ones to red, at `b` each, and the right part repaints its zeros to green, at `a` each. So `cost(c) = b · pre[c] + a · zerosRight(c)`, still O(1) per cut. Use 64-bit if `a`, `b` and `n` are large.
- **What if you must also print the final strip?** Remember the cut with the smallest cost, then print `c` zeros and `n - c` ones.
- **What if there are 3 colours that must come in the order 0, 1, 2?** Now there are 2 cuts. Fix the second cut and keep the best first cut with prefix counts of each colour, or use a small DP with 3 states (the colour we are in), which is O(n).
- **What if the strip is circular?** Then a correct strip is 1 block of each colour around the circle. Double the strip and try every window of length `n` with prefix counts.

**Revision card:** try every cut `c = 0..n`; `cost(c) = pre[c] + (n - c) - (pre[n] - pre[c])`; answer = the minimum; O(n) per strip; do not skip `c = 0` and `c = n`, do not swap the digits, do not recount for every cut.

**When the answer is "the best place to split", list every split and make each price O(1): a prefix count does exactly that.**
