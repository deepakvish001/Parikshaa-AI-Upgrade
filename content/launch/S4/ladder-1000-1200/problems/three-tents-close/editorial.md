## Problem

**Given `n` km marks in non-decreasing order, `x[1] ≤ ... ≤ x[n]`, and a distance `d`, count the ways to choose 3 different sites whose largest mark minus smallest mark is at most `d`. The order of the 3 sites does not matter.**

```
Input:
5 3
1 2 3 4 7

Output:
4
```

The 4 ways are the sites at km `{1, 2, 3}`, `{1, 2, 4}`, `{1, 3, 4}` and `{2, 3, 4}`. In each, the 2 outer tents are at most 3 km apart. The site at km 7 is 3 km from km 4, but a way needs 3 sites, and no other site is within 3 km of km 7.

## Understand The Problem

This is a ladder problem, and the statement is a story about tents. There is no hint of a method, so let's first turn every sentence into a precise fact.

A **way** is a set of 3 different sites `{i, j, k}`. We can always name them so that `i < j < k`. Because the marks never decrease along the road, the smallest mark of the 3 is `x[i]` and the largest is `x[k]`. So the condition "the 2 tents farthest apart are at most `d` km apart" is simply

```
x[k] - x[i] <= d        (with i < j < k)
```

The middle site `j` does not appear in the condition at all. It can be any site between `i` and `k`. Keep that in mind; it is the first half of the trick.

The details that decide the output:

- **Sites can share a mark.** In sample 3 there are 3 sites at km 5. They are 3 different sites, so `{5, 5, 5}` is 1 way, and the distance between them is 0.
- **"At most `d`" includes exactly `d`.** In sample 1, `{1, 2, 4}` uses km 1 and km 4, which are exactly 3 apart, and it counts.
- **`d` can be 0.** Then all 3 tents must share 1 mark.
- **Order does not matter.** `{1, 2, 3}` and `{3, 1, 2}` are 1 way. Counting only `i < j < k` takes care of that automatically.
- **With fewer than 3 sites, the answer is 0.**

The shape of the solution, before we know it:

```
read x, d -> look at every set of 3 sites i < j < k -> keep those with x[k] - x[i] <= d -> print the count
```

### Questions about the input

- How many sites? **From 1 to 2 · 10^5.**
- Are the marks sorted? **Yes, non-decreasing.** The statement says the sites are listed in road order. This is the second half of the trick.
- How big are the marks and `d`? **From 0 to 10^9.** A difference `x[r] - x[l]` fits in an `int`, but we keep everything in 64 bits anyway; it costs nothing.

### Questions about the output

- How big can the answer be? **Up to `C(2 · 10^5, 3) = 2 · 10^5 · (2 · 10^5 - 1) · (2 · 10^5 - 2) / 6`, about `1.33 · 10^15`,** when every site is within `d` of every other. That needs `long long` / `long`.
- Can several outputs be right? **No.** It is a count.

> **Note:** When a condition is about "the farthest 2" of a group, and the input is sorted, write the group in sorted order. Then "farthest 2" becomes "first and last", and every element in between is free. Many counting problems turn simple at this moment.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `d = 3`, marks `1 2 3 4 7` → `4`.

**Why this example?** It has a pair exactly `d` apart (km 1 and km 4), so it catches a strict `<` comparison. It also has a site (km 7) that is close to 1 other site but can never be in a way of 3.

**Example 2:** `d = 2`, marks `1 10 20 30` → `0`.

**Why this example?** No 2 sites are close at all. The answer is 0, and the loop must not produce negative or garbage counts when the close block is empty.

**Example 3:** `d = 0`, marks `5 5 5 9 9 12` → `1`.

**Why this example?** Equal marks are different sites, and `d = 0` is allowed. The 3 sites at km 5 give 1 way; the 2 at km 9 give none, because a way needs 3.

Let's start from index 0 on Example 1 and list every set of 3 sites, `C(5, 3) = 10` of them, by km mark:

```
{1,2,3} span 2 yes    {1,2,4} span 3 yes    {1,2,7} span 6 no
{1,3,4} span 3 yes    {1,3,7} span 6 no     {1,4,7} span 6 no
{2,3,4} span 2 yes    {2,3,7} span 5 no     {2,4,7} span 5 no
{3,4,7} span 4 no
```

4 sets have a span of at most 3. The answer is 4.

Now let's group the "yes" sets by their **largest** site, the tent farthest along the road:

- Largest at km 3: `{1, 2, 3}`. The other 2 tents come from the sites before km 3 that are within 3 km: km 1 and km 2. Choose 2 of those 2: 1 way.
- Largest at km 4: `{1, 2, 4}`, `{1, 3, 4}`, `{2, 3, 4}`. The close sites before km 4 are km 1, 2 and 3. Choose 2 of those 3: 3 ways.
- Largest at km 7: none. The only close site before it is km 4. Choose 2 of 1: 0 ways.
- Largest at km 1 or km 2: there are fewer than 2 sites before them. 0 ways.

Total `1 + 3 + 0 = 4`. This is the idea. If we **fix the largest site `r`**, then every site `j` before `r` with `x[r] - x[j] ≤ d` is a valid choice for the other 2 tents, and any 2 of them work together, because their marks lie between `x[j_min]` and `x[r]`, inside `d`. So if `m` sites are close behind `r`, site `r` contributes `C(m, 2) = m · (m - 1) / 2` ways. Every way has exactly 1 largest site (the one with the largest index), so no way is counted twice.

Which sites are close behind `r`? Because the marks are sorted, they form a **block**: all sites from some `l` up to `r - 1`, where `l` is the first site with `x[r] - x[l] ≤ d`. And when `r` moves right, `x[r]` can only grow, so `l` can only move right too. Here are the clues and the tools they point to:

- "**listed in road order**, `x[1] ≤ ... ≤ x[n]`" plus "**at most `d` apart**" → a block that slides along a sorted array: **two pointers in the same direction**, from the chapter "Two pointers: O(n) with two fingers".
- "**count the ways to choose 3**, order does not matter" → fix 1 special element (the largest) and count the choices for the rest with `C(m, 2)`.

Observations:

- **Sorted order makes the span of a set equal to `x[last] - x[first]`.**
- **Fixing the largest site splits all ways into groups with no overlap.**
- **For a fixed largest site `r`, the candidates for the other 2 form a block `l..r - 1`.**
- **`l` never moves left as `r` moves right**, so the whole sweep is O(n).
- **`C(m, 2)` can be about `2 · 10^10` for a single `r`**, far above `2^31 - 1`.

### Brute force

The plainest way tries every set of 3.

```
ans = 0
for i = 1 to n:
    for k = i + 2 to n:
        if x[k] - x[i] > d: stop      // sorted: later k are even farther
        for j = i + 1 to k - 1:
            ans = ans + 1
print ans
```

It is correct by definition: it counts every `i < j < k` with `x[k] - x[i] ≤ d`. The inner `j` loop just adds `k - i - 1`, so the first speed-up is obvious:

```
ans = 0
for i = 1 to n:
    for k = i + 2 to n:
        if x[k] - x[i] > d: stop
        ans = ans + (k - i - 1)
print ans
```

That is O(n^2) instead of O(n^3), and the `stop` makes it fast when `d` is small. But think about the worst case: every site is within `d` of every other, for example 2 · 10^5 sites on marks 0 to 999 with `d = 999`. Then the `stop` never fires, and the loops visit every pair `i < k`: about `n^2 / 2 = 2 · 10^10` pairs. At about 10^9 simple steps per second that is roughly 20 seconds; on our tests the C++ version of it ran about 14 seconds, against a limit of 1 second. That is our TLE wrong solution. The triple loop is our `brute.py`, used only on small tests.

> **Note:** A brute force with an early `break` can look fast on random tests and still be O(n^2) in the worst case. Always ask: "Which input keeps the break from firing?" Here it is "everything is close", and the tests must contain it.

### Better

The block idea already gives an O(n log n) solution with a tool from this stage. For each `r`, find `l` = the first index with `x[l] ≥ x[r] - d` by binary search on the sorted array (the S4 closed template: `lo <= hi`, `mid = lo + (hi - lo) / 2`, answer variable), then add `C(r - l, 2)`. That is about `2 · 10^5 · 18 = 3.6 · 10^6` steps, easily fast enough. But we can do even simpler: since `l` only moves right, we never need to search for it; we can just push it forward.

### Optimal

Keep 1 left pointer `l`, starting at 0, and move the right pointer `r` over every site (0-based):

1. **While `x[r] - x[l] > d`**, the site `l` is too far behind `r`, and it will be too far behind every later site too (their marks are even larger). So `l++`.
2. Now sites `l..r - 1` are exactly the close sites behind `r`. Let `m = r - l`.
3. Add `m · (m - 1) / 2` to a 64-bit answer.

The while loop always stops: when `l = r`, `x[r] - x[l] = 0 ≤ d`. So `l` never passes `r`, and `m` is never negative.

Let's walk Example 1 in 0-based indices, marks `1 2 3 4 7`, `d = 3`:

- `r = 0` (km 1): `l = 0`, `m = 0`, add 0. `ans = 0`.
- `r = 1` (km 2): `2 - 1 = 1 ≤ 3`, `l = 0`, `m = 1`, add 0. `ans = 0`.
- `r = 2` (km 3): `3 - 1 = 2 ≤ 3`, `m = 2`, add 1. `ans = 1`.
- `r = 3` (km 4): `4 - 1 = 3 ≤ 3`, exactly `d`, so `l` stays. `m = 3`, add 3. `ans = 4`.
- `r = 4` (km 7): `7 - 1 = 6 > 3`, `l = 1`; `7 - 2 = 5 > 3`, `l = 2`; `7 - 3 = 4 > 3`, `l = 3`; `7 - 4 = 3 ≤ 3`, stop. `m = 1`, add 0. `ans = 4`.

We print 4. The additions 1, 3, 0 are exactly the 3 groups we found by hand.

Example 3, marks `5 5 5 9 9 12`, `d = 0`:

- `r = 0, 1, 2` (km 5): `l` stays 0. `m = 0, 1, 2`, adds `0, 0, 1`. `ans = 1`.
- `r = 3` (km 9): `9 - 5 > 0` three times, `l = 3`. `m = 0`.
- `r = 4` (km 9): `l = 3`, `m = 1`, add 0.
- `r = 5` (km 12): `l` moves to 5. `m = 0`.

We print 1. Equal marks need no special case: a difference of 0 is at most `d` for every `d ≥ 0`.

Example 2, marks `1 10 20 30`, `d = 2`: for every `r`, `l` moves all the way to `r`, so `m = 0` each time and the answer is 0. The formula `m · (m - 1) / 2` gives 0 for both `m = 0` and `m = 1`, so small blocks need no special code either.

Here is one more self-check that needs no example at all. Suppose every site is within `d` of every other. Then `l` never moves, `m = r` at every step, and the program adds `C(0, 2) + C(1, 2) + C(2, 2) + ... + C(n - 1, 2)`. The answer must be `C(n, 3)`, because every set of 3 sites is valid. And indeed `C(0, 2) + C(1, 2) + ... + C(n - 1, 2) = C(n, 3)`: to choose 3 sites, choose the largest one, at index `r`, and then 2 of the `r` sites before it. That is the same "fix the largest" argument, read as an identity (it is called the hockey-stick identity). For `n = 5` it says `0 + 0 + 1 + 3 + 6 = 10 = C(5, 3)`. For `n = 2 · 10^5` it gives the largest possible answer, `C(2 · 10^5, 3) = 1333313333400000`, which our largest tests print. When a counting formula agrees with a known total in the extreme case, you can trust its structure much more.

**Why is it correct?** Take any valid way `i < j < k`. Name `r = k`, its largest index. At step `r`, the pointer `l` is the first index with `x[r] - x[l] ≤ d`: every index before `l` was skipped only because it was too far from some earlier `r'`, and `x[r] ≥ x[r']`, so it is too far from `r` as well; and the while loop stops at the first index that is close. Since `x[r] - x[i] ≤ d`, we have `i ≥ l`, and of course `j < r`. So `{i, j}` is 1 of the `C(r - l, 2)` pairs counted at step `r`. Conversely every pair `{i, j}` inside `l..r - 1` gives a valid way with `k = r`, because `x[i] ≥ x[l]` makes `x[r] - x[i] ≤ x[r] - x[l] ≤ d`. And each way is counted only at its own largest index. So the sum is exactly the number of ways.

Now the tempting wrong turns.

The first is an off-by-one in `m`. The window "from `l` to `r`" has `r - l + 1` sites, and it is natural to write `m = r - l + 1`. On Example 1 the blocks then become `{1}`, `{1, 2}`, `{1, 2, 3}`, `{1, 2, 3, 4}` and `{4, 7}`, and the program adds `C(1, 2) + C(2, 2) + C(3, 2) + C(4, 2) + C(2, 2) = 0 + 1 + 3 + 6 + 1 = 11`. **But this gives the wrong answer!** The real answer is 4. The mistake is that site `r` is already 1 of the 3 tents; the other 2 must come from the sites **before** it. With `m = r - l + 1`, the block `{4, 7}` at `r = 4` "finds" the pair km 4 and km 7 as partners of km 7, which is km 7 counted twice. The lesson: when you fix 1 element and count its partners, the fixed element must not be its own partner. The partners are the block `l..r - 1`, so `m = r - l`.

The second wrong turn is the comparison in the while loop. "At most `d`" means a distance of exactly `d` is fine, so we move `l` only while `x[r] - x[l] > d`. If you write `>= d`, let's trace Example 1. At `r = 2` (km 3), `3 - 1 = 2` is not `≥ 3`, so the block `{1, 2}` stays and 1 is added. At `r = 3` (km 4), `4 - 1 = 3 ≥ 3`, so km 1 is thrown out although it is exactly 3 km away; the block is `{2, 3}` and only 1 is added instead of 3. At `r = 4` (km 7), the loop moves `l` past km 4 as well (`7 - 4 = 3 ≥ 3`), so the block is empty. The total is 2, not 4. On sample 3 with `d = 0` it is worse: `0 ≥ 0` is true, so `l` always runs up to `r`, and the program prints 0 instead of 1. The lesson: the operator is part of the specification. "At most" means the valid case is `<=`, so the "too far" test is `>`.

The third trap is overflow in the product. The answer is `long long`, so you might feel safe. But in `ans += m * (m - 1) / 2`, if `m` is an `int`, the product `m * (m - 1)` is computed in `int` **before** it is added to the 64-bit answer. With `m = 10^5` that product is about `10^10`, which wraps. This is the "`(long) a * b` placement" item of the 10 common mistakes of this stage: the cast must happen before the multiplication. Declare `m` as `long long` / `long`, or write `(long long) m * (m - 1) / 2`. Note that `(long long)(m * (m - 1)) / 2` is still wrong: the cast comes too late.

> **Note:** Overflow hides in the middle of an expression, not only in the variable that stores the result. For every `*` in a counting formula, ask: "What type are the 2 operands, and how big can their product be?" If the answer is more than about 2 · 10^9, at least 1 operand must already be 64-bit.

Finally, a design wrong turn worth seeing once: fixing **both** the smallest and the largest site and multiplying. For a pair `(i, k)` with `x[k] - x[i] ≤ d` there are `k - i - 1` middles, and summing that over all pairs is correct, but it is the O(n^2) brute force again. Fixing only the largest site and counting pairs with `C(m, 2)` is what removes 1 loop.

**C++: same-direction pointers, 64-bit count.**

```cpp
int l = 0;
long long ans = 0;
for (int r = 0; r < n; r++) {
    while (x[r] - x[l] > d) l++;
    long long m = r - l;
    ans += m * (m - 1) / 2;
}
cout << ans << "\n";
```

`m` is declared `long long`, so `m * (m - 1)` is a 64-bit product. The while loop needs no `l < r` guard: when `l` reaches `r`, the difference is 0 and the loop stops.

**Java: the same with `long`.**

```java
int l = 0;
long ans = 0;
for (int r = 0; r < n; r++) {
    while (x[r] - x[l] > d) l++;
    long m = r - l;
    ans += m * (m - 1) / 2;
}
System.out.println(ans);
```

`r - l` is computed in `int` (it is at most 2 · 10^5, safe) and then widened to `long` before the multiplication. Read the marks with `in.nextLong()` into a `long[]`.

## Writing The Solution

If the counting idea is clear, the code is very short. Sanity checks first:

- Is the "too far" test `x[r] - x[l] > d`, so exactly `d` is allowed?
- Is `m = r - l`, the sites before `r`, not `r - l + 1`?
- Is `m` 64-bit before the multiplication, and the answer 64-bit?
- Does `l` only ever move forward (no reset inside the loop)?
- Does the code give 0 for `n = 1` and `n = 2` without special cases?

[[code-tabs]]

All 5 programs make 1 pass with the right pointer, push the left pointer forward while the site is too far, and add `C(r - l, 2)`. C, C++ and Java do the multiplication in 64 bits. JavaScript numbers are exact up to 2^53, about 9 · 10^15, and the largest answer is about 1.33 · 10^15, so plain numbers are safe; each `m · (m - 1)` is at most about 4 · 10^10, also exact. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the left pointer catch up.

[[visual:tents-dry-run]]

For km 1, 2, 3 and 4 the left pointer stays at the first site, and the additions are 0, 0, 1 and 3. For km 7 it moves 3 times, leaving only km 4 behind, so nothing is added. The total is 4.

**Time complexity:** O(n). The right pointer takes `n` steps, and the left pointer moves forward at most `n` times in total over the whole run, so all the while loops together do at most `n` moves. For `n = 2 · 10^5` that is about 4 · 10^5 steps, against 2 · 10^10 pair checks for the O(n^2) brute force when all sites are close.

**Space complexity:** O(n) for the marks; the pointers and the count are O(1).

Interesting observations:

- **Sorting turns "max minus min" into "last minus first"**, so only the 2 ends of a set matter.
- **Fixing the largest element gives each set exactly 1 owner**, which is how we count without double counting.
- **The candidates for the rest form a sliding block**, and its left end only moves forward: the same-direction two pointers.
- **`C(m, 2)` replaces a whole loop** over the middle elements.
- **Equal values need no special case**: the condition is about differences, and 0 is a fine difference.

How we tested it:

- The triple-loop brute force checked every small test.
- Tests where all 2 · 10^5 sites are within `d` (marks 0 to 999, `d = 999`) make the pair loop do about 2 · 10^10 steps (about 14 seconds in C++, against a 1 second limit), and make `m` reach 2 · 10^5, so an `int` product wraps.
- Tests with marks on a step of exactly `d / 2` have many pairs exactly `d` apart; they catch `>=` in the while loop. `d = 0` tests with repeated marks catch it too.
- Sample 1 and small edge cases catch `m = r - l + 1`.
- Tests with `n = 1`, `n = 2`, all sites far apart, and 2 tight groups far from each other check the zero and block cases.

Common mistakes (the tool is from the S4 chapter "Two pointers: O(n) with two fingers"):

- Counting site `r` as its own partner: `m = r - l + 1` (off-by-one in a window).
- Moving `l` while `x[r] - x[l] >= d`, which rejects a distance of exactly `d`.
- `int m` with a `long long` answer: the product wraps before the addition (`(long) a * b` placement, from this stage's list of 10 common mistakes).
- Resetting `l` to 0 for every `r`, which makes the sweep O(n^2) again.
- Thinking equal marks are "the same site" and removing duplicates first.

Related problems in this chapter: `equal-ends-donation-boxes` (2 pointers that move toward each other from both ends), `staircase-gift-sets` (a window that grows and shrinks under a budget) and `calm-tomato-runs` (counting windows of a fixed length).

Interview follow-ups:

- **What if the marks are not sorted?** Sort them first. The answer only depends on the multiset of marks, so sorting changes nothing, and the total becomes O(n log n).
- **What if we choose `k` tents instead of 3?** The same sweep works with `C(m, k - 1)` for each `r`. For large `k`, precompute factorials modulo a prime if the answer may be huge.
- **What if we want ordered triples (who gets which site)?** Multiply the answer by `3! = 6`.
- **What if the condition is "every 2 neighbouring tents at most `d` apart" instead of the outer 2?** Then the middle site matters, and the counting changes: for each middle `j`, count the close sites on each side and multiply.
- **What if there are many questions, each with its own `d`?** Each question is 1 O(n) sweep; or, for many questions, sort the questions by `d` and note that each site's block only grows as `d` grows.

**Revision card:** fix the largest site `r`; move `l` while `x[r] - x[l] > d`; add `C(r - l, 2)` with a 64-bit `m`; `l` never moves back; O(n).

**When a sorted array and a "farthest pair" condition meet, fix the last element of the group, let a second pointer trail behind it, and count the rest of the group with a formula instead of a loop.**
