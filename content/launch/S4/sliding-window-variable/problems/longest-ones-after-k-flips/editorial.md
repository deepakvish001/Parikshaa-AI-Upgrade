## Problem

**Given an attendance string `s` of `n` characters (`1` = present, `0` = absent) and a number `k`, you may change at most `k` of the `0`s into `1`s. Print the length of the longest run of `1`s in a row you can get.**

```
Input:
10 2
1101001110

Output:
6
```

Change the absent days 5 and 6. Then days 4 to 9 read `111111`, a run of 6. Every block of 7 days has at least 3 absent days, and 2 sessions cannot fill 3 gaps, so 6 is the best.

## Understand The Problem

Let's not jump to code. The statement talks about **changing** days, but the answer is about a **run**. Let's connect the two.

Suppose the final run of present days is days `l` to `r`. Every day in that block must be `1` at the end. The days that were already `1` cost nothing. Every day that was `0` needs 1 make-up session. So:

**Block `l..r` can be turned into a run of `1`s exactly when it contains at most `k` zeros.**

Changing a `0` outside the block is useless for this block, and the player does not have to use all `k` sessions. So the problem becomes:

**Find the longest block of the string with at most `k` zeros.**

That is a "longest valid window" problem, the same shape as `budget-longest-stretch`. There the window kept a total of costs; here it keeps a **count of zeros**. A `1` costs 0, a `0` costs 1, and the budget is `k`.

The details that decide the output:

- **`k` can be 0.** Then nothing changes, and the answer is the longest run of `1`s already in `s` (0 if there is none).
- **`k` can be bigger than the number of zeros.** Then every zero can be changed and the answer is `n`. Extra sessions do not create extra days.
- **The answer is never more than `n`.** It is the length of a block of the string.
- **We print a length,** not the changed days.

The shape of the solution, before we know it:

```
read n, k, s -> look at blocks of s -> keep the longest one with at most k zeros -> print its length
```

> **Note:** When a problem says "you may change at most `k` things", try to restate it as "find a block with at most `k` bad things in it". The changing is a story; the window is the algorithm.

### Questions about the input

- How long is the string? **From 1 to 2 · 10^5 characters.**
- How big is `k`? **From 0 to `n`.**
- What characters appear? **Only `0` and `1`.** The string is one token with no spaces, so it is read as a string, not as numbers.
- Do we need 64 bits? **No.** Every count and length is at most `n = 2 · 10^5`, which fits in an `int`.

### Questions about the output

- Can the answer be 0? **Yes,** only when every day is `0` and `k = 0`.
- Can the answer be `n`? **Yes,** when the number of zeros is at most `k`.
- Can several outputs be right? **No.** The longest length is 1 number.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 10, k = 2`, `s = 1101001110` → `6`.

**Why this example?** It has 4 zeros, more than `k`, in 3 separate places. The best block, days 4 to 9, is in the middle and holds exactly `k` zeros. The window has to drop 3 days at once when the third zero arrives.

**Example 2:** `n = 6, k = 0`, `s = 011101` → `3`.

**Why this example?** With `k = 0` the window may hold no zero at all. The answer is just the longest run of `1`s, here days 2 to 4. It checks that `k = 0` is handled like any other `k`.

**Example 3:** `n = 4, k = 2`, `s = 1011` → `4`.

**Why this example?** There is only 1 zero but 2 sessions. The answer is 4, the whole string, not 5. A solution that thinks "each session adds 1 day" prints `3 + 2 = 5`, which is longer than the string.

Let's start from index 0 on Example 1 and try the blocks that start on day 1:

- Days 1 to 3: `110`, 1 zero. Fine.
- Days 1 to 5: `11010`, 2 zeros. Fine, length 5.
- Days 1 to 6: `110100`, 3 zeros. Too many.

Can days 1 to 7 be fine? No: they hold the same 3 zeros and more. **Once a block has more than `k` zeros, every longer block with the same start does too.** And in the other direction: if a block has at most `k` zeros, every block inside it does too. This is the same "monotone" behaviour as costs that are never negative, and it is what lets a window work.

Observations:

- **Adding a day never lowers the zero count; removing one never raises it.**
- **The answer is the longest block with at most `k` zeros.** No other quantity matters.
- **Which zeros get changed is decided by the block,** not chosen separately.
- **A `1` that leaves the window does not change the count.** Only a leaving `0` does.

### Brute force

The plain way tries every start day and walks right, counting zeros.

```
best = 0
for l = 1 to n:
    zeros = 0
    for r = l to n:
        if s[r] == '0': zeros = zeros + 1
        if zeros > k: stop this walk
        best = max(best, r - l + 1)
print best
```

This is correct: for each start it reaches the longest block with at most `k` zeros, and stops at the first block with too many, after which every block is too many as well.

How slow is it? When `k` is small and zeros are common, each walk stops quickly. But when `k` is at least the number of zeros, no walk stops early: every start walks to the end of the string. That is `n + (n - 1) + ... + 1`, about `n^2 / 2`, **2 · 10^10 character checks for `n = 2 · 10^5`**. The limit is 1 second. Our tests include strings where `k` covers every zero, so the slow version really fails.

> **Note:** "`k` is large" sounds like an easy case, and for the answer it is (it is just `n`). For a brute force with an early `break`, it is the worst case. Always test the easy-answer inputs for speed too.

### Optimal

We keep a window `l..r` and the number of zeros inside it.

- **Grow:** move `r` one day right. If `s[r]` is `0`, add 1 to the count.
- **Shrink:** while the count is above `k`, look at day `l`. If it is `0`, subtract 1. In every case move `l` one day right.
- **Record:** now the window has at most `k` zeros, so compare `r - l + 1` with the best.

This is exactly the template of `budget-longest-stretch`, with "add the cost" replaced by "count the zero". The window after shrinking is the longest valid block that ends on day `r`, and `l` never has to move back, for the same reason as before: a start that was too far left for `r` is still too far left for `r + 1`.

Let's walk Example 1, `s = 1101001110`, `k = 2`. Days are 1-based in the text.

- Days 1 to 5 join. The zeros are days 3 and 5, count 2. Every step is valid. Best grows to 5.
- Day 6 (`0`) joins: count 3, too many. Day 1 (`1`) leaves: count stays 3. Day 2 (`1`) leaves: still 3. Day 3 (`0`) leaves: count 2. Window days 4 to 6, length 3.
- Days 7, 8, 9 (`1`s) join: window days 4 to 9, length 6, count 2. **Best 6.**
- Day 10 (`0`) joins: count 3. Day 4 (`1`) leaves: 3. Day 5 (`0`) leaves: 2. Window days 6 to 10, length 5.

We print 6. Look at day 6: the window dropped 3 days, but only 1 of them was a zero. The `1`s on the left had to leave too, because a window is a block: we cannot skip over them.

On Example 3, `s = 1011`, `k = 2`, the count never passes 1, the window never shrinks, and the best becomes 4. Nothing in the code adds `k` to anything, so the answer can never pass `n`.

On Example 2, `s = 011101`, `k = 0`, the window may hold no zero at all. Day 1 is `0`: it joins, the count becomes 1, and the same day leaves at once, so the window is empty and the best stays 0. Days 2, 3 and 4 join and the best becomes 3. Day 5 is `0`: it joins and makes the count 1, so days 2, 3, 4 and 5 all leave, one per step, until the count is 0 again. Day 6 joins, length 1. We print 3: with `k = 0` the template simply finds the longest run of `1`s, with no special code.

Why not choose the zeros more cleverly, for example "change the `k` zeros that sit in the smallest gaps between runs of `1`s"? Because the zeros you change must be **next to each other in the order of the string**: if you change the zero on day 3 and the zero on day 9 but not the one on day 6, the run breaks at day 6. A good choice is always `k` consecutive zeros (counting only the zeros), plus all the `1`s around them up to the next unchanged zero. The window tries every such choice automatically, from left to right, so there is nothing to choose by hand.

**How much work is that?** Every day joins once and leaves at most once, and `l` never goes back. So all the shrinking together is at most `n` steps, and the whole run is at most `2n` steps: **amortised O(n)**.

Now the tempting wrong turns.

The first is to think in sessions instead of blocks: "the window has some `1`s, and the `k` sessions add `k` more days, so the run is `ones + k`." On Example 1 that happens to print 6, because the best window has exactly `k` zeros. **But this gives the wrong answer!** On Example 3 the window holds 3 ones and only 1 zero, and `3 + 2 = 5` is longer than the string. The lesson: a session only helps where there is a `0` to change. The length of the window, `r - l + 1`, already counts the changed zeros correctly.

The second wrong turn is in the shrink. A learner writes: "move `l` over the `1`s; when `s[l]` is a `0`, lower the count." But they forget to move `l` past that `0` itself. The count says the zero is gone, while the window still contains it. On Example 1 this prints 8. Worse, the next time the count is too high, `l` is still sitting on the same `0`, the count drops again, and the window keeps growing. The fix is the template: **every pass of the `while` removes exactly 1 day**: lower the count if that day is a `0`, and always do `l++`.

The third wrong turn is the slow walk from every start, already measured above.

**C++: a count of zeros and 2 pointers.**

```cpp
int best = 0, zeros = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (s[r] == '0') zeros++;
    while (zeros > k) {
        if (s[l] == '0') zeros--;
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
cout << best << "\n";
```

Read the string with `cin >> s` into a `std::string`. It has no spaces, so 1 read takes the whole line. Compare characters with `'0'`, not with the number 0.

**Java: the same with `charAt`.**

```java
int best = 0, zeros = 0, l = 0;
for (int r = 0; r < n; r++) {
    if (s.charAt(r) == '0') zeros++;
    while (zeros > k) {
        if (s.charAt(l) == '0') zeros--;
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
System.out.println(best);
```

`in.next()` from the `In` reader returns the whole string as 1 token. `s.charAt(i)` is O(1), so the loop stays O(n).

## Writing The Solution

If the walk through Example 1 is clear, the code is short. Sanity checks first:

- Is the string read as a string, and are characters compared with `'0'`?
- Does the count change only when a `0` joins or leaves?
- Does every pass of the `while` move `l` by exactly 1?
- Is the length `r - l + 1` recorded after the `while`, without adding `k`?
- Does `k = 0` work, and does `k ≥` the number of zeros give `n`?

[[code-tabs]]

All 5 programs keep a zero count for the window, grow on the right, and shrink on the left while the count is above `k`. No value can pass `n`, so plain `int` is enough everywhere. Java reads the string with the `In` reader's `next()`.

## Testing / Reflection

Let's run the code on Example 1 and watch the zero count control the window.

[[visual:makeup-window-dry-run]]

The window grows to 5 days with 2 zeros. The third zero on day 6 forces 3 days out on the left, until a zero leaves. Then 3 present days join and the window reaches 6 days, still with 2 zeros. The last zero forces 2 days out, and nothing longer appears.

**Time complexity:** O(n). Every day joins once and leaves at most once: about 4 · 10^5 steps for the largest input, against 2 · 10^10 for the brute force when `k` covers every zero.

**Space complexity:** O(n) for the string; the window needs only `l`, `r` and the count.

Interesting observations:

- **"Change at most `k`" is "a window with at most `k` bad items".** Once you see that, the problem is the longest valid window.
- **A count is a sum of 0s and 1s.** Counting zeros is the same as adding a cost of 1 for each `0` and 0 for each `1`, with budget `k`.
- **One step of the `while` = one day out.** The count is updated for that day, and `l` always moves.
- **The window length already includes the changed days,** so never add `k` on top.

How we tested it:

- The brute force, counting zeros in every block, checked every small test.
- Tests where the number of zeros is less than `k` catch "ones + k" (it passes `n`).
- Tests with several gaps catch a shrink that stops on the `0` instead of past it.
- Tests with `k = 0`, all zeros, all ones, and `k = n` check the edges of the answer: 0, a plain run, and `n`.
- Tests with `n = 2 · 10^5` where `k` covers every zero make the brute force do about 2 · 10^10 checks.

Common mistakes:

- Answering `ones + k` instead of the window length.
- Lowering the count for a `0` but not moving `l` past it.
- Lowering the count when a `1` leaves.
- Comparing `s[i]` with the number 0 instead of the character `'0'`.
- Walking from every start, which is O(n^2).

Related problems in this chapter: `budget-longest-stretch` (the same window with a sum instead of a count), `longest-same-after-k-replacements` (a string of letters: the "bad" days are the ones that differ from the most common letter in the window), and `longest-ones-after-one-delete` (a window with at most 1 zero, where that zero is deleted instead of changed).

Interview follow-ups:

- **What if you must also say which days to change?** Save `l` when the best improves; the zeros between `l` and `l + best - 1` are the days to change.
- **What if each absent day has its own cost and you have a budget?** Then the count becomes a sum of costs, and it is exactly `budget-longest-stretch` with the costs of the `1`s set to 0.
- **What if `k` changes in many queries?** Precompute the positions of the zeros. For a given `k`, the best block runs from just after one zero to just before the zero `k + 1` places later, so each query is a scan over the zero list.
- **What if the string is a circle?** Append the string to itself and limit the window length to `n`.

**Revision card:** window `l..r` with a count of zeros; add day `r`; while `zeros > k`, remove day `l` (lower the count if it is `0`) and `l++`; `best = max(best, r - l + 1)`. O(n).

**When you may fix up to `k` bad items, look for the longest window that holds at most `k` of them: count only what matters, remove one day per step, and the window length is the answer.**
