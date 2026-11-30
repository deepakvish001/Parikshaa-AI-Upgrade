## Problem

**Given a belt `s` of `0` (raw) and `1` (ripe) mangoes, put 1 divider so that both parts are non-empty and (raw mangoes on the left) + (ripe mangoes on the right) is as big as possible. Print that score and the smallest divider position `p` that reaches it.**

```
Input:
8
10010110

Output:
5 3
```

With `p = 3`, the pickle crate gets `100`, which has 2 raw mangoes, and the market crate gets `10110`, which has 3 ripe ones. The score is 2 + 3 = 5. `p = 5` also scores 5, but the statement asks for the smallest `p`, so the answer is `5 3`.

## Understand The Problem

Let's not jump to code. A system first: it leaves fewer places for a mistake to hide.

A divider is a number `p`: **the first `p` mangoes go left** (pickle crate), **the other `n - p` go right** (market crate). For one divider, the score has 2 parts:

- **Good on the left:** the number of `0`s among the first `p` characters.
- **Good on the right:** the number of `1`s among the last `n - p` characters.

A ripe mango on the left and a raw mango on the right are simply not counted. They are not minus points.

Now the 3 rules that decide the edges:

- **Both crates are non-empty.** So `p` runs from 1 to `n - 1`. The divider cannot sit before the first mango or after the last one. This is easy to forget, and it changes the answer on belts like `1111`.
- **We want the highest score.**
- **On a tie, the smallest `p`.** So we print the first divider, from the left, that reaches the best score.

The shape of the solution, before we know it:

```
read s -> for each divider p = 1 .. n - 1: score(p) -> keep the first p with the highest score -> print best and p
```

> **Note:** In an interview, say the rules back before you code: "Both parts must be non-empty, so p goes from 1 to n - 1, and on a tie I return the smallest p." 2 short sentences, and 2 of the most common wrong answers are gone.

### Questions about the input

- How long is the belt? **From 2 to 5 · 10^5 mangoes.** With 2 there is exactly 1 divider.
- Which characters? **Only `0` and `1`,** with no spaces between them.
- Can the belt be all `0` or all `1`? **Yes.** Those are exactly the belts where an empty crate would look tempting.

### Questions about the output

- What is printed? **2 integers on 1 line:** the best score, then `p`.
- How big can the score be? **From 0 to `n`.** It is `n` when all raw mangoes come before all ripe ones, as in `0011`, and it can be 0, as for `10`. An `int` holds it easily.
- Can the answer be unclear? **No.** The tie rule picks 1 `p`.

We know the task. Let's find the solution.

## Coming Up With The Solution

Let's score a few belts by hand.

**Example 1:** `s = 10010110` → `5 3`.

**Why this example?** It is a mixed belt with no clear pattern, it starts with a ripe mango, and its best score is reached at 2 dividers, `p = 3` and `p = 5`. A solution that keeps the last tie prints `5 5`.

**Example 2:** `s = 1111` → `3 1`.

**Why this example?** Every mango is ripe. If the pickle crate could be empty, all 4 ripe mangoes would go to market and the score would be 4. It cannot be empty, so the first mango goes to pickle as a "wasted" one, and the best is 3 at `p = 1`.

**Example 3:** `s = 0011` → `4 2`.

**Why this example?** The perfect belt: raw first, then ripe. The divider between them makes every mango good, so the score is `n`.

We pick Example 1 to think with. It is long enough to have a tie and short enough to keep in our heads, and its first mango is ripe, so it also shows that the left side can start with a "wasted" mango.

### Brute force

The plain way tries every divider and counts both crates from scratch. Let's start from the first divider of Example 1, `s = 1 0 0 1 0 1 1 0`:

- `p = 1`: left `1` has 0 raw; right `0010110` has 3 ripe; score 0 + 3 = 3.
- `p = 2`: left `10` has 1 raw; right `010110` has 3 ripe; score 4.
- `p = 3`: left `100` has 2 raw; right `10110` has 3 ripe; score 5.
- `p = 4`: left `1001` has 2 raw; right `0110` has 2 ripe; score 4.
- `p = 5`: left `10010` has 3 raw; right `110` has 2 ripe; score 5, a tie, so we keep `p = 3`.
- `p = 6`: left `100101` has 3 raw; right `10` has 1 ripe; score 4.
- `p = 7`: left `1001011` has 3 raw; right `0` has 0 ripe; score 3.

The best is 5, first reached at `p = 3`. In pseudocode:

```
best = -1
for p = 1 to n - 1:
    score = (count of '0' in s[1..p]) + (count of '1' in s[p+1..n])
    if score > best: best = score, bestCut = p
print best, bestCut
```

Starting `best` at -1 makes sure the first divider always becomes the best, even when its score is 0, as for `10`.

Is it fast enough? For each of the `n - 1` dividers we read all `n` mangoes, so about `n^2` steps. For `n = 5 · 10^5` that is 2.5 · 10^11. A computer does roughly 10^9 simple steps a second, so this takes minutes, and the limit is 1 second. The brute force is our checker for small belts, nothing more.

### Optimal

Look at the hand run again. From `p = 3` to `p = 4`, the left crate went from `100` to `1001`, and the right crate from `10110` to `0110`. **Only 1 mango moved:** mango 4, a ripe one, went from the right crate to the left. Everything else stayed where it was, and yet the brute force counted all of it again.

So let's keep the 2 counts and update them as the divider moves.

- Before any divider, imagine every mango on the right. `zerosLeft = 0`, and `onesRight` = the number of `1`s in the whole belt.
- Moving the divider from `p - 1` to `p` moves mango `p` from right to left:
  - if mango `p` is `0`, the left crate gains a good mango: `zerosLeft += 1`;
  - if mango `p` is `1`, the right crate loses a good mango: `onesRight -= 1`.
- After the move, `score(p) = zerosLeft + onesRight`.

These 2 numbers are exactly the counts from the lesson. `zerosLeft` after `p` steps is the **prefix count** of zeros, `zero[p]`. `onesRight` is a **suffix count** of ones: the ones in total minus the ones in the first `p`.

Let's run it on Example 1 from index 0. The belt has four `1`s, so we start with `zerosLeft = 0`, `onesRight = 4`:

- `p = 1`, mango `1`: `onesRight = 3`; score 0 + 3 = 3. Best 3 at 1.
- `p = 2`, mango `0`: `zerosLeft = 1`; score 1 + 3 = 4. Best 4 at 2.
- `p = 3`, mango `0`: `zerosLeft = 2`; score 2 + 3 = 5. Best 5 at 3.
- `p = 4`, mango `1`: `onesRight = 2`; score 2 + 2 = 4.
- `p = 5`, mango `0`: `zerosLeft = 3`; score 3 + 2 = 5. Not more than 5, so the best stays at 3.
- `p = 6`, mango `1`: `onesRight = 1`; score 4.
- `p = 7`, mango `1`: `onesRight = 0`; score 3.

The same scores as the brute force, 3 4 5 4 5 4 3, and the same answer `5 3`, with 1 update per divider instead of a full count.

**A formula, to see why it works.** With the prefix count `zero[p]` (the zeros among the first `p`), the ones among the first `p` are `p - zero[p]`. If the belt has `T` ones in all, then

```
score(p) = zero[p] + (T - (p - zero[p])) = T + 2 * zero[p] - p
```

For Example 1, `T = 4` and `zero[0..8] = 0 0 1 2 2 3 3 3 4`. At `p = 3`: 4 + 2 · 2 - 3 = 5. At `p = 7`: 4 + 2 · 3 - 7 = 3. The formula says something nice: `T` is fixed, so we want the `p` where `2 · zero[p] - p` = (zeros in the prefix) - (ones in the prefix) is biggest. Count `+1` for every raw mango and `-1` for every ripe one, and **the best divider is where this running balance peaks.** That is the balance idea from the lesson, and it is why the problem belongs in this chapter.

**Why is it correct?** Before the loop, `zerosLeft = zero[0] = 0` and `onesRight = T`, the counts for "everything on the right". Each step moves exactly mango `p` across the divider and changes the count of its own colour on its own side, so after step `p` the 2 variables are exactly the 2 counts of divider `p`. We look at every allowed divider, `p = 1 .. n - 1`, and we replace the best only on a strictly bigger score, so the first `p` with the highest score is the one we keep.

Now the tempting wrong turns.

**Wrong turn 1: letting a crate be empty.** It feels natural to let the loop run from `p = 0` to `p = n`, "to try everything". **But this gives the wrong answer!** On `1111`, `p = 0` sends all 4 ripe mangoes to market and scores 4. The statement says both crates get at least 1 mango, and the right answer is `3 1`. On `00000` the empty right crate, `p = 5`, would score 5 instead of the right `4 4`. Read the range of `p` from the statement, not from habit.

**Wrong turn 2: `≥` instead of `>`.** Writing `if (score >= best)` looks harmless. On Example 1 it lets `p = 5` replace `p = 3`, and it prints `5 5`. With `>`, a later tie never replaces an earlier one, so the smallest `p` stays. If the statement asked for the largest `p`, `≥` would be right. **The comparison sign is the tie rule.**

**Wrong turn 3: swapping the crates.** In a hurry it is easy to count `1`s on the left and `0`s on the right. On Example 1 that happens to print 5 too, but at `p = 1`, which is wrong. On `0011` it prints `1 1` instead of `4 2`. Write down which character is good on which side before you write the loop.

**Wrong turn 4: an index shift.** With a 0-based string, the mango that crosses the divider when it moves to `p` is `s[p - 1]`, not `s[p]`. Using `s[p]` moves the wrong mango, and the scores drift by 1 here and there. Check on `p = 1`: the first mango, `s[0]`, must move.

> **Note:** A loop with 2 running counts is a prefix array that you read only once, in order. You do not need to store `zero[0..n]`, because the loop asks for `zero[p]` only at step `p`. If you needed `zero[p]` in any order, for many questions, you would keep the whole array.

Recap of what we found:

1. `onesRight` = all the ones, `zerosLeft = 0`, `best = -1`.
2. For `p = 1 .. n - 1`: move mango `p` to the left by updating 1 count, then `score = zerosLeft + onesRight`.
3. Replace the best only if `score > best`.

Let's write it in C++:

```cpp
int onesRight = 0;
for (char c : s) onesRight += (c == '1');
int zerosLeft = 0, best = -1, bestCut = 0;
for (int p = 1; p < n; p++) {
    if (s[p - 1] == '0') zerosLeft++;
    else onesRight--;
    int score = zerosLeft + onesRight;
    if (score > best) { best = score; bestCut = p; }
}
cout << best << ' ' << bestCut << '\n';
```

And the same in Java:

```java
int onesRight = 0;
for (int i = 0; i < n; i++) if (s.charAt(i) == '1') onesRight++;
int zerosLeft = 0, best = -1, bestCut = 0;
for (int p = 1; p < n; p++) {
    if (s.charAt(p - 1) == '0') zerosLeft++;
    else onesRight--;
    int score = zerosLeft + onesRight;
    if (score > best) { best = score; bestCut = p; }
}
System.out.println(best + " " + bestCut);
```

The loop condition `p < n` is the non-empty rule: the last divider tried is `p = n - 1`, with exactly 1 mango on the right.

## Writing The Solution

If the hand run is clear, the code is short. Sanity checks first:

- Does `onesRight` start as the count of all `1`s, and `zerosLeft` at 0?
- Does `p` run from 1 to `n - 1`, never 0 and never `n`?
- Does step `p` move the character `s[p - 1]` of the 0-based string?
- Does a `0` raise `zerosLeft`, and a `1` lower `onesRight`?
- Is the best replaced only on `score > best`, with `best` starting at -1?
- Is the string read as 1 token, not character by character?

[[code-tabs]]

The 5 programs follow the same 2 passes: count the ones, then move the divider from left to right with 1 update per step. Counts stay below 5 · 10^5, so `int` is enough everywhere. C++ reads the whole belt with `cin >> s`, Java reads it as 1 token with the `In` reader, and C reads it with `scanf("%s")` into a buffer of 5 · 10^5 + 5 characters.

## Testing / Reflection

Let's run the code on Example 1. We watch the divider move and the 2 counts change, and we see the best update only when the score really grows.

[[visual:divider-dry-run]]

The scores are 3, 4, 5, 4, 5, 4, 3. The best becomes 3, then 4, then 5 at `p = 3`, and the second 5 at `p = 5` does not replace it. The output is `5 3`.

**Time complexity:** 1 pass to count the ones and 1 pass over the dividers, each step O(1), so O(n). For `n = 5 · 10^5` that is about 10^6 steps, against 2.5 · 10^11 for the brute force.

**Space complexity:** O(n) for the string itself. Apart from it, only 5 integers.

Interesting observations:

- **Moving a divider moves 1 element.** Whenever a split point slides by 1, ask what changed. Usually it is 1 element, so the score changes in O(1).
- **Left counts are prefix counts, right counts are suffix counts.** The suffix count is the total minus the prefix count, so 1 prefix idea gives both.
- **The score is a running balance.** `score(p) = T + 2 * zero[p] - p`, so the best divider is the peak of a +1/-1 walk.
- **The comparison sign encodes the tie rule.** `>` keeps the first best, `≥` keeps the last.
- **The allowed range is part of the problem.** `p = 1 .. n - 1` is a rule of the statement, and belts like `1111` and `00000` test it.

How we tested it:

- The brute force, counting each split from scratch, checked every small belt.
- Belts of only ripe or only raw mangoes catch a crate allowed to be empty.
- Alternating belts like `010101` and `101010` have many tied dividers and catch `≥`.
- Sorted belts (`0001111`), reversed belts (`1110000`) and belts made of long blocks check the score `n` and the worst order.
- Belts of 5 · 10^5 mangoes catch the recount-every-split brute force.
- `10` checks a best score of 0, and `000111` a best score of `n`.

Common mistakes:

- Trying `p = 0` or `p = n`, so a crate is empty.
- Using `≥`, so the last tied divider wins.
- Counting `1`s on the left and `0`s on the right.
- Moving `s[p]` instead of `s[p - 1]` in a 0-based string.
- Starting `best` at 0 and `bestCut` at 0, so a belt like `10` prints `0 0`, which is not a divider at all.
- Recounting both crates for every divider.

Related problems in this chapter: `equal-weight-split-point` (another best split, found with a prefix sum), `even-readings-in-range` (prefix counts answering range questions) and `min-flips-sorted-signal` (the same split idea, but counting the mangoes you would have to flip).

Interview follow-ups:

- **What if a crate may be empty?** Let `p` run from 0 to `n`. The same loop works; just start from `p = 0` with score `T`.
- **What if you want every best divider, not just the smallest?** Keep the loop, and collect each `p` whose score equals the final best in a second pass.
- **What if each mango has a weight, and the score adds weights instead of counting?** Replace the `+1` and `-1` with the mango's weight. The running sums are prefix sums of weights, and nothing else changes.
- **What if there are 2 dividers and 3 crates (pickle, juice, market)?** Score each split with prefix counts, and for the middle crate use a prefix maximum of the best first divider so far. It is still O(n).
- **What if the worker can also flip up to `k` mangoes?** Each flip on the wrong side adds 1 to the score, so the answer is `min(n, best + k)`, as long as there are that many mismatched mangoes.

**Revision card:** `onesRight` = all ones, `zerosLeft = 0`; for `p = 1 .. n - 1`: `s[p - 1]` is `0` ? `zerosLeft++` : `onesRight--`; `score = zerosLeft + onesRight`; update only on `>`; O(n). Traps: empty crate, `≥`, swapped crates, recounting.

**When a split point slides by 1, only 1 element changes sides: keep the left and right counts as prefix and suffix counts, and update them in O(1).**
