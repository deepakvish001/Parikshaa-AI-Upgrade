## Problem

**Given `n` positive prices `p[1..n]` in a row and a budget `b`, find the longest group of neighbouring boxes whose price never drops from left to right and whose total is at most `b`. Print its length, or 0 if no box fits.**

```
Input:
6 10
2 3 3 1 4 6

Output:
3
```

Boxes 1 to 3 cost `2, 3, 3`: the price never drops, and the total 8 is within 10. Box 4 costs 1, a drop, so no set can hold both box 3 and box 4. Boxes 5 and 6 cost exactly 10, a set of 2. The longest set has 3 boxes.

## Understand The Problem

This is a ladder problem, so the statement only tells a story. Let's list the rules exactly, then look for the tool.

A **set** is a group of neighbouring boxes `l..r`. 2 conditions must hold at the same time:

1. **The staircase rule:** `p[l] ≤ p[l + 1] ≤ ... ≤ p[r]`. Equal neighbours are fine; a drop is not.
2. **The budget rule:** `p[l] + p[l + 1] + ... + p[r] ≤ b`.

We want the largest `r - l + 1` over all sets that satisfy both.

The details that decide the output:

- **"Never drops" means `≤`, not `<`.** In sample 1, the boxes `3 3` stand together. A solution that wants a strict rise cuts them apart.
- **"At most `b`" includes a total equal to `b`.** Boxes 5 and 6 in sample 1 cost exactly 10 and they fit.
- **A single box is always a staircase**, so the answer is at least 1 whenever some box costs at most `b`.
- **The answer can be 0**, when every box costs more than `b` (sample 3).

The shape of the solution, before we know it:

```
read p, b -> look at groups of neighbours -> keep those with no drop and total <= b -> print the longest length
```

### Questions about the input

- How many boxes? **From 1 to 2 · 10^5.**
- How big is a price? **From 1 to 10^9. Always positive.** This will matter a lot.
- How big is the budget? **Up to 10^15.** That is far beyond an `int`; even reading `b` needs `long long` / `long`.
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14`.** Also 64-bit.

### Questions about the output

- Is there always an answer? **Yes,** at least 0.
- Can several sets be the longest? **Yes,** but we only print the length, so it does not matter which one we find.

> **Note:** A problem with 2 rules at once is easier when you ask, for each rule alone: "If a group breaks this rule, does every larger group that contains it break it too?" Here the answer is yes for both rules. That is the sign that a window which only grows on the right and shrinks on the left can work.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `b = 10`, prices `2 3 3 1 4 6` → `3`.

**Why this example?** It has both kinds of limits. The first piece `2 3 3` is cut by a drop. In the second piece `1 4 6` the budget cuts it, and we must drop box 4 from the left. It also has equal neighbours.

**Example 2:** `b = 7`, prices `1 2 3 4 5` → `3`.

**Why this example?** The price never drops anywhere, so only the budget matters. It shows the window sliding: `1 2 3` (6), then `3 4` (7), then `5` alone.

**Example 3:** `b = 3`, prices `5 4 9 8` → `0`.

**Why this example?** No box fits at all. The answer must be 0, and the code must not report a set of length 1 just because "a single box is always a staircase".

Let's start from index 0 on Example 1 and try every first box `l` by hand:

- `l = 1`: `2` (2), `2 3` (5), `2 3 3` (8). Next is 1, a drop. Longest: 3.
- `l = 2`: `3`, `3 3` (6). Then the drop. Longest: 2.
- `l = 3`: `3`. Then the drop. Longest: 1.
- `l = 4`: `1`, `1 4` (5), `1 4 6` is 11 > 10. Longest: 2.
- `l = 5`: `4`, `4 6` (10). Longest: 2.
- `l = 6`: `6`. Longest: 1.

The answer is 3. That is the brute force. Notice 2 things in this hand run.

First, **no set ever crosses the drop between box 3 and box 4.** So the row splits at every drop into pieces where the price never drops: `2 3 3 | 1 4 6`. Inside a piece, the staircase rule is automatic. Only the budget is left.

Second, **inside a piece, every price is positive.** So a longer set always costs more. If `l..r` is over budget, then `l..r + 1` is over budget too, and if `l..r` fits, then `l + 1..r` fits too. This is exactly the clue that points to the **variable-size sliding window** from the chapter "Sliding window of variable size: grow right, shrink left": positive values, neighbours, a sum limit, and "longest".

Observations:

- **A drop at box `r` (`p[r] < p[r - 1]`) cuts the row.** No set contains both `r - 1` and `r`.
- **Inside a piece, the total grows with every box,** because prices are positive.
- **For each right end `r`, the best left end is the smallest `l` that keeps the total within `b`**, and that `l` only moves right as `r` moves right.
- **The answer is the longest `r - l + 1` seen.**

### Brute force

The plain way tries every first box and extends it.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        if r > l and p[r] < p[r - 1]: stop
        total = total + p[r]
        if total > b: stop
        best = max(best, r - l + 1)
print best
```

It is correct: it tries every set, and both stopping rules are safe because a longer set breaks the same rule. How slow is it? The bad case is a row that never drops and a huge budget, for example `n = 2 · 10^5` sorted prices with `b = 10^15`. Then the inner loop runs to the end for every `l`: about `n^2 / 2 = 2 · 10^10` steps. That is about 20 seconds in fast C++, against a limit of 1 second. Our `brute.py` is this idea, used only on small tests.

### Optimal

Keep 1 window `l..r` and its `total`. Move `r` over every box, from left to right:

1. **If the price drops at `r`** (`r > 0` and `p[r] < p[r - 1]`), no set can hold `r - 1` and `r`. Start a new window: `l = r`, `total = 0`.
2. **Add box `r`:** `total += p[r]`.
3. **While `total > b`,** remove box `l`: `total -= p[l]`, `l++`.
4. The window `l..r` is now the longest set that ends at `r`. Update `best` with `r - l + 1`.

If box `r` alone costs more than `b`, step 3 removes it too, so `l = r + 1`, `total = 0`, and the length is `r - l + 1 = 0`. That is correct: no set ends at `r`. The next box simply joins the empty window.

Let's walk Example 1 in 0-based indices (boxes are `r + 1`):

- `r = 0`: add 2, `total = 2`. Window boxes 1..1, length 1. `best = 1`.
- `r = 1`: no drop (3 ≥ 2). Add 3, `total = 5`. Length 2. `best = 2`.
- `r = 2`: no drop (3 ≥ 3, equal is fine). Add 3, `total = 8`. Length 3. `best = 3`.
- `r = 3`: drop (1 < 3). New window: `l = 3`, `total = 0`. Add 1, `total = 1`. Length 1.
- `r = 4`: no drop. Add 4, `total = 5`. Length 2.
- `r = 5`: no drop. Add 6, `total = 11 > 10`. Remove box 4 (price 1): `total = 10`, `l = 4`. Length 2.

We print 3. Each box was added once and removed at most once.

And Example 2, `1 2 3 4 5` with `b = 7`, where only the budget acts:

- Add 1, 2, 3: totals 1, 3, 6, lengths 1, 2, 3. `best = 3`.
- Add 4: `total = 10 > 7`. Remove 1 (9), remove 2 (7). Window `3 4`, length 2.
- Add 5: `total = 12 > 7`. Remove 3 (9), remove 4 (5). Window `5`, length 1.

We print 3.

**Why is it correct?** Fix a right end `r`. Every valid set ending at `r` lies inside the piece that contains `r` (no drop inside), and among those, the ones that fit the budget are exactly `l'..r` for `l'` from some smallest value up to `r`, because removing boxes from the left only lowers the total. Our loop keeps `l` as that smallest value: it never moves `l` past a box that could still start a valid set ending at `r`, since it removes boxes only while the total is over `b`, and a set that is over budget at `r` stays over budget for every larger `r` in the same piece. So `r - l + 1` is the longest set ending at `r`, and the best over all `r` is the answer.

Now the tempting wrong turns.

The first is to forget the staircase rule and treat this as "the longest group with total at most `b`". That window is famous, and the budget part of our code is the same. On Example 1 it lets the window run across the drop: `2 3 3 1` costs 9, within 10, length 4. **But this gives the wrong answer!** Box 4 is cheaper than box 3, so `2 3 3 1` is not a staircase. The lesson: a familiar pattern can hide an extra rule. Read every condition of the statement, and give each one a line of code.

The second wrong turn is the comparison at the drop. "The price never drops" can be misread as "the price goes up every time", and then the code restarts on `p[r] <= p[r - 1]`. On Example 1 that splits `3 3`, and the first piece becomes `2 3`, length 2. The answer printed is 2. When the statement says "never drops", the restart condition is a **strict** drop, `p[r] < p[r - 1]`. Equal prices stay together. It is the same family of bug as the "comparator with `<=`" item in this stage's list of 10 common mistakes: 1 character decides what happens on ties.

The third wrong turn is a half reset. At a drop you move `l` to `r`, but you forget to set `total` back to 0. Then the window believes it still holds the old boxes. On `3 1 1 1` with `b = 5`: after the drop, `total` is `3 + 1 = 4` instead of 1, then 5, then 6 > 5, so the loop removes box 2 (price 1) while the 3 is still counted. It prints 2 instead of 3. The lesson: when you restart a window, reset **every** piece of its state together: `l` and `total`.

> **Note:** A window has a state: its ends and whatever you keep about its contents (here the total). Every time you move an end, ask: "Did I update the state for exactly the boxes that came in and went out?" A restart is a move of `l` by many steps at once, so the state must restart too.

The fourth trap is the type. The budget goes up to 10^15, so it must be read as `long long` / `long`. And the total must be 64-bit too: if you read `b` as a `long` but keep `total` in an `int`, 3 boxes of 10^9 make the total wrap past `2^31 - 1`. On 10 boxes of 10^9 with `b = 5 · 10^9`, the wrapped total stays "small", the shrink loop never runs, and the program prints 6 instead of 5. This is mistake 1 of this stage's 10 common mistakes: overflow.

**C++: one window, reset at every drop, 64-bit total.**

```cpp
int l = 0, best = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    if (r > 0 && p[r] < p[r - 1]) { l = r; total = 0; }
    total += p[r];
    while (total > b) { total -= p[l]; l++; }
    best = max(best, r - l + 1);
}
cout << best << "\n";
```

When box `r` alone is too dear, the while loop ends with `l = r + 1` and `total = 0`; it cannot run past that, because a total of 0 is never above `b`. So `p[l]` is never read out of range.

**Java: the same with `long`.**

```java
int l = 0, best = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    if (r > 0 && p[r] < p[r - 1]) { l = r; total = 0; }
    total += p[r];
    while (total > b) { total -= p[l]; l++; }
    best = Math.max(best, r - l + 1);
}
System.out.println(best);
```

Read `b` with `in.nextLong()` and store the prices in a `long[]`.

## Writing The Solution

If the walk is clear, the code is short. Sanity checks first:

- Are `b` and `total` 64-bit?
- Is the restart condition a strict drop, `p[r] < p[r - 1]`?
- Does the restart set both `l = r` and `total = 0`?
- Is the shrink condition `total > b`, so a total equal to `b` is kept?
- Does a box that costs more than `b` alone give length 0, not 1?

[[code-tabs]]

All 5 programs move the right end over every box, restart at each drop, add the price, shrink from the left while over budget, and keep the longest window. C, C++ and Java keep `b` and the total in 64 bits. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so `b = 10^15` and totals of 2 · 10^14 are safe.

## Testing / Reflection

Let's run the code on Example 1 and watch the window grow, restart and shrink.

[[visual:staircase-dry-run]]

The window grows to `2 3 3` with total 8, restarts at the drop to 1, grows to `1 4 6` with total 11, and drops box 4 to get `4 6` with total 10. The best stays 3.

**Time complexity:** O(n). The right end visits every box once, and the left end only moves right, at most `n` times in total, so the inner while loop does at most `n` removals over the whole run. For `n = 2 · 10^5` that is about 4 · 10^5 steps, against 2 · 10^10 for the brute force.

**Space complexity:** O(n) for the prices. The window itself needs only `l`, `total` and `best`.

Interesting observations:

- **A "never drops" rule cuts the array into independent pieces.** A window simply restarts at each cut.
- **Positive values make a sum limit monotone:** shrinking from the left can only help, growing can only hurt. That is why 1 window is enough.
- **The left end never moves back**, which is where the O(n) comes from.
- **Length 0 is a real answer** when a single item is over budget.

How we tested it:

- The brute force, extending every first box, checked every small test.
- Rows of random prices have many short pieces; there the budget-only solution finds much longer "sets" across drops.
- Rows with long runs of 1 repeated price catch the `<=` restart.
- `3 1 1 1` with `b = 5`, and many restarts in random rows, catch the forgotten total reset.
- Long runs of prices near 10^9 with budgets of a few times 10^9 catch an `int` total.
- Sorted rows with `b = 10^15` make the whole row 1 set of 2 · 10^5 boxes, and make the brute force do about 2 · 10^10 steps.

Common mistakes (the tool is from the S4 chapter "Sliding window of variable size: grow right, shrink left"):

- Checking only the budget and ignoring the staircase rule.
- Restarting on `p[r] <= p[r - 1]`, which splits equal prices.
- Moving `l` at a drop but not resetting `total`.
- Keeping `total` or `b` in an `int` (overflow, mistake 1 of this stage's list).
- Shrinking on `total >= b`, which throws away sets that cost exactly `b`.

Related problems in this chapter: `equal-ends-donation-boxes` (2 pointers that move from both ends), `march-past-house-pattern` (a window of fixed length), and `three-tents-close` (a left end that follows a right end on a sorted line).

Interview follow-ups:

- **What if we want the most boxes in any staircase set, with no budget?** Then the answer is just the longest piece between drops, 1 pass with a run counter.
- **What if we want the largest total within the budget, not the longest set?** The same window works: for each `r`, the window `l..r` is the dearest set ending at `r` that still fits, so take the largest `total` instead of the largest length.
- **What if the set may be any boxes, not neighbours?** Then the order rule is about a subsequence, and the problem becomes much harder (a longest non-decreasing subsequence with a weight limit), outside this stage.
- **What if prices can be 0?** Nothing changes: 0 never pushes the total over `b`, and the window just grows. Negative prices would break the "shrinking only helps" fact, and the window idea with it.
- **How many staircase sets fit the budget?** For each `r`, every left end from `l` to `r` works, so add `r - l + 1` to a 64-bit counter.

**Revision card:** restart at a strict drop (`l = r`, `total = 0`); add `p[r]`; while `total > b`, remove `p[l]`; best = max length; 64-bit `b` and total; O(n).

**When the values are positive and the rule is "a limit on the sum of neighbours", grow on the right and shrink on the left; when the statement adds a rule that cuts the array, restart the whole window at every cut.**
