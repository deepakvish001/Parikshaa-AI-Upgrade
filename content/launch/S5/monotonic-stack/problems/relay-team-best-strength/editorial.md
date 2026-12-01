## Problem

**Given stamina points `s[1..n]` in roll-list order, choose consecutive students `l..r`. The strength of the squad is its smallest stamina times its total stamina. Print the largest strength. `n` can be `10^5` and each `s[i]` up to `10^6`.**

```text
Input              Output
7                  60
3 1 6 4 5 2 4
```

The squad `6 4 5` has smallest stamina 4 and total 15, so its strength is `4 · 15 = 60`. No other squad does better.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In "best subarray" problems, always ask "must the chosen part be consecutive?", "can it be a single element?" and "how big can the answer get?". The first two decide what we search over; the last decides the type of every variable.

Let's break the statement into its **key parts**:

- The squad is a **consecutive** block `l..r` of the roll list. We cannot skip a weak student in the middle.
- The squad can be a **single student**. Then its strength is `s[i] · s[i]`.
- **strength = min · sum.** Two forces pull against each other: adding students raises the sum, but may lower the minimum.
- We print one number, the **largest** strength.

Before any logic, let's write the shape of the function we will fill in:

```python
def best_strength(s):
    # s: stamina points in roll-list order
    # return: the largest min(s[l..r]) * sum(s[l..r]) over all l <= r
    ...
```

We don't know the inside yet. But we know the input, the output, and the size: `10^5` students, so about `5 · 10^9` possible squads. We cannot look at them one by one.

### Questions about the input

- How many students? **From 1 to `10^5`.**
- What is the stamina range? **1 to `10^6`.** No zero, no negatives. This matters: adding a student **never lowers the sum**.
- Can stamina values repeat? **Yes.** Several students can share the smallest value of a squad.
- Is the list sorted? **No.**

> **Note:** "No negatives" is a big deal here. With negative numbers, a wider squad could have a smaller sum, and the idea we will use would break. Always check the sign of the numbers before you use "bigger window, bigger sum".

### Questions about the method

- May we try all squads? **Correct, but `n(n + 1) / 2` of them**, about `5 · 10^9` for `10^5` students. Too slow.
- Can we sort the students? **No.** Consecutive roll numbers are part of the rule; sorting would destroy them.
- Is there a fixed squad size? **No.** Any `l ≤ r`.

### Questions about the order of work

- Do we need the students in their roll-list order all the time? **Yes.** Every squad is a block of neighbours, so every tool we use must keep the order: stacks that walk the list, and prefix sums along it.
- Do we need the left border before the right one? **No.** The two borders of a block come from two separate walks, one from each end. They do not depend on each other, so we can compute both arrays first and combine them at the end.

### Questions about the output

- How big can the answer be? The sum of all stamina is at most `10^5 · 10^6 = 10^11`, and the minimum at most `10^6`, so the strength is at most **`10^17`**. That fits in a 64-bit integer (up to about `9.2 · 10^18`) but not in a 32-bit `int`. Even one student with stamina `10^6` has strength `10^12`.
- Is there always an answer? **Yes.** Every single student is a squad, so the answer is at least 1.
- Do we print the squad itself? **No**, only its strength. That keeps the output simple: one number, even when several squads share the best strength.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 7
only squad: 7 * 7 = 49
```

**Why this example?** The smallest input. It reminds us that a single student is a squad and that its strength is a square.

```text
s = 3 2
squad 3      3 * 3 = 9
squad 2      2 * 2 = 4
squad 3 2    2 * 5 = 10    best
```

**Why this example?** Here taking both students wins, even though the minimum drops from 3 to 2. The sum grew enough to pay for it.

```text
s = 1 1000000
squad 1          1 * 1 = 1
squad 1000000    1000000 * 1000000 = 10^12    best
squad both       1 * 1000001 = 1000001
```

**Why this example?** Now the opposite: the weak student ruins the pair, and the strong student alone wins. It also shows the size of the answer: `10^12` from one student already passes `2147483647`.

```text
s = 3 1 6 4 5 2 4
some squads:  6 -> 36,  6 4 -> 40,  6 4 5 -> 60,  6 4 5 2 -> 34,  all -> 1 * 25 = 25
best = 60
```

**Why this example?** It is the first sample. The best squad is in the middle, between the weak students 1 and 2. Neither the whole list nor the strongest student alone is the answer.

Let's write down what we notice:

- Adding a student to a squad **always increases the sum** (stamina is at least 1).
- Adding a student can only **keep or lower the minimum**.
- So if a squad's minimum does not change when we extend it, the extension is never worse.
- The answer is about **which student is the weakest** of the best squad. Once we know that, the rest is "stretch as far as possible".

### Brute force

Try every left end `l`, and walk `r` from `l` to the right. Keep the running minimum and the running sum, so each new `r` costs `O(1)`.

```python
def best_strength(s):
    best = 0
    for l in range(len(s)):
        low, total = s[l], 0
        for r in range(l, len(s)):
            low = min(low, s[r])
            total += s[r]
            best = max(best, low * total)
    return best
```

This is **`O(n^2)`**: about `5 · 10^9` steps for `n = 10^5`. Too slow in every language. Our anti tests have `10^5` students, so this idea runs out of time. It is still our trusted checker for small inputs.

What could be faster than `O(n^2)`? Let's go through the usual boxes:

- `O(n log n)`: sorting. Not allowed here, because the squad is consecutive in roll-list order. But the idea "look at students from weakest to strongest" is still useful, as we will see.
- `O(n)` with a hashtable: we never look up a stamina value, so no.
- `O(n)` with **prefix sums**: they give the sum of any block `l..r` in `O(1)`. That removes the cost of the sum, but there are still `n^2` blocks.
- `O(n)` with a **stack**: the stack finds, for every student, the nearest strictly smaller student on each side. If we can show that only one block per student matters, prefix sums and the stack together give `O(n)`.

> **Note:** Don't decide yet which observation will be useful; list them all. The one that matters here is the third: "if the minimum does not change, a wider squad is never worse". It says the best squads are always as wide as their minimum allows.

**Wrong turn.** A tempting shortcut: "the strongest student must be in the best squad, so start from them and grow". Try `s = 10 1 6 6 6`. The strongest student alone gives `10 · 10 = 100`, and every bigger squad with 10 also has the 1, giving at most `1 · 29 = 29`. But the squad `6 6 6` gives `6 · 18 = 108`, and it does not contain 10. **Lesson: in a min-times-sum score, a strong student next to a weak one is useless; the score is decided by the weakest member, so guess the weakest one, not the strongest.**

**A second wrong turn.** Another idea that sounds clever: "start with the whole list and shrink it. At each step drop the end with the smaller stamina, because it is the end that hurts most. Keep the best strength seen." This is `O(n^2)` if we recompute the min and sum, but even with a fast update it gives **wrong answers**. Try `s = 8 9 7 1 8`. The whole list scores `1 · 33 = 33`. Both ends are 8; say we drop the left one. Now `9 7 1 8`, and we drop the right 8 (smaller than 9), then the 1, and reach `9 7` with `7 · 16 = 112`. But the best squad is `8 9 7` with `7 · 24 = 168`, and we threw away its first student in the very first step. The weak student 1 sits in the **middle**, and shrinking from the ends cannot jump over it without first losing good students. **Lesson: when the trouble is inside the block, greedy moves at the borders do not see it; find the trouble-maker (the minimum) first and build around it.**

### Optimal

Let's follow that lesson. Suppose we **knew** that student `i` is the weakest member of the best squad (if several share the minimum, pick any of them). Then:

- every student in the squad has stamina `≥ s[i]`;
- the strength is `s[i] · sum`.

Which squad around `i` is best, if `s[i]` must stay the minimum? The **widest** one: stretch to the left while the stamina is `≥ s[i]`, and the same to the right. Each extra student adds to the sum and does not lower the minimum below `s[i]`. So the best squad with `i` as weakest is exactly the block between the **nearest strictly smaller student on the left** and the **nearest strictly smaller student on the right**.

Now the full argument. Take the true best squad `l..r` and let `i` be a student in it with the smallest stamina. Every student of `l..r` is `≥ s[i]`, so `l..r` sits inside the widest block around `i`. That block has the same minimum `s[i]` and a sum at least as big. So its strength is at least the best strength. And it is a real squad, so its strength is at most the best. They are equal. **The answer is the largest of the `n` widest blocks, one per student.**

> **Note:** This is the same move as in the largest rectangle of a histogram from the lesson: there the area was `height · width`, here it is `stamina · sum`. In both, each element is tried as the limiting minimum, and the widest stretch where it stays the minimum is the only candidate it needs.

Let's write the two boundaries with indices from 0:

- `left[i]` = the nearest index `j < i` with `s[j] < s[i]`, or `-1` if there is none;
- `right[i]` = the nearest index `j > i` with `s[j] < s[i]`, or `n` if there is none.

The widest block is `left[i] + 1 .. right[i] − 1`. Its sum comes from prefix sums: with `pre[k] = s[0] + ... + s[k − 1]`,

```text
total(i)    = pre[right[i]] - pre[left[i] + 1]
strength(i) = s[i] * total(i)
answer      = max over i of strength(i)
```

`left` is a "previous smaller" question, the one from the lesson. Walk from the left with a stack of indices. For `i`, pop every index whose value is `≥ s[i]`: those cannot be the previous strictly smaller element for `i`, nor for anyone after `i` (because `i` is closer and not bigger). What is left on top is `left[i]`. Then push `i`. `right` is the same walk from the right end.

Why may we pop and **forget** an index `j` with `s[j] ≥ s[i]`? Think about a later student `k > i`. If `s[j]` were the previous strictly smaller value for `k`, then `s[j] < s[k]`. But `i` is closer to `k` than `j`, and `s[i] ≤ s[j] < s[k]`, so `i` would be an even closer strictly smaller value. Contradiction. So `j` can never again be the answer for anyone, and throwing it away loses nothing. This one argument is the heart of every monotonic stack: **an element that is both farther and not better than a newer one is useless forever.**

Here is the left walk on `3 1 6 4 5 2 4`, indices 0 to 6, stack written bottom to top as indices:

```text
i  s[i]  popped        stack after   left[i]
0  3     -             0             -1
1  1     0 (3)         1             -1
2  6     -             1 2           1
3  4     2 (6)         1 3           1
4  5     -             1 3 4         3
5  2     4 (5), 3 (4)  1 5           1
6  4     -             1 5 6         5
```

The right walk, from index 6 down to 0, gives `right = [1, 7, 3, 5, 5, 7, 7]`. Now each block:

```text
i  s[i]  block       total   strength
0  3     0..0        3       9
1  1     0..6        25      25
2  6     2..2        6       36
3  4     2..4        15      60
4  5     4..4        5       25
5  2     2..6        21      42
6  4     6..6        4       16
best = 60
```

Student 3 (stamina 4) stretches over `6 4 5` and gives 60, the answer.

Let's also check the right walk by hand for two students, because off-by-one mistakes hide there. Walking from index 6 down: index 6 (value 4) finds an empty stack, so `right[6] = 7 = n`. Index 5 (value 2) pops 6 (`4 ≥ 2`), the stack is empty, `right[5] = 7`. Index 4 (value 5) sees 5 on top with value 2, which is smaller, so `right[4] = 5`. Index 3 (value 4) sees the same 2, so `right[3] = 5`. Index 2 (value 6) sees 3 on top with value 4, smaller, so `right[2] = 3`. The block of index 3 is then `left[3] + 1 = 2` to `right[3] − 1 = 4`, the students `6 4 5`. Exactly the squad of the sample.

The second sample, `4 4 1 4 4`, is a good test of the tie rule. For index 0 (value 4), the right walk passes the equal 4 at index 1 and stops at the 1 at index 2, so its block is `0..1`, `4 4`, total 8, strength 32. Index 1 (value 4) gets the same block: its left walk passes the equal 4 at index 0 and reaches the start. The 1 at index 2 gets the whole list, `1 · 17 = 17`. Indices 3 and 4 get the block `3..4`, again 32. The answer is 32, found twice, which does no harm.

**Now the tie trap.** Our pop condition is `s[top] >= s[i]`, so both walks look for a **strictly** smaller student and walk **through** equal ones. What if we stopped at equal values too, on both sides? Take `s = 5 5`. Student 0 would stop its right side at student 1 (equal), so its block is just `5`, strength 25. Student 1 would stop its left side at student 0, block `5`, strength 25. The squad `5 5` with strength `5 · 10 = 50` is never tried! **Lesson: when a value can repeat, at least one side must walk through equal values, or the block of equal values is cut in pieces and nobody gets the whole of it.**

For this problem, walking through equal values on **both** sides is fine: two students with the same value then get the same block and the same strength, which is harmless when we only want the max. (In the contribution problems of the lesson, where each block must be **counted once**, we use strict on one side and non-strict on the other. Here we only take a max, so repeats do not hurt.)

Pseudocode:

```text
pre[0] = 0; pre[k + 1] = pre[k] + s[k]
left  = previous strictly smaller (stack from the left,  pop while s[top] >= s[i])
right = next strictly smaller     (stack from the right, pop while s[top] >= s[i])
best = 0
for i in 0 .. n - 1:
    total = pre[right[i]] - pre[left[i] + 1]
    best = max(best, s[i] * total)
return best
```

Every index is pushed and popped at most once in each walk, so the whole solution is **`O(n)`**.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `pre` of length `n + 1`, with `pre[0] = 0`? Yes.
- Is the empty-stack answer `-1` for `left` and `n` for `right`? Yes; then `left[i] + 1 = 0` and `right[i] = n` cover the whole list.
- Do both walks pop while `s[top] >= s[i]` (walk through equal values)? Yes.
- Is `total` taken from `pre[right[i]] − pre[left[i] + 1]`, not `pre[right[i] − 1]`? Yes: `pre[k]` already means "the first `k` values".
- Are `pre`, `total`, `strength` and `best` 64-bit? Yes. In Java and C++ the product is `(long) s[i] * total`, so the multiplication itself happens in 64 bits.
- Does `best` start at 0? Yes; every strength is at least 1, so the first student replaces it.

In JavaScript, numbers are exact only up to `2^53`, about `9 · 10^15`. Our sums stay below `10^11`, safe, but the product can reach `10^17`, so the JavaScript reference does the multiplication with `BigInt`. Python's integers never overflow, so the Python reference needs no care at all. C has no `BigInt`, but `long long` holds `10^17` with room to spare.

[[code-tabs]]

The code is three short loops after the prefix sums. The real work was the claim that only `n` squads matter.

> **Note:** A common slip in Java and C++ is `long strength = s[i] * total;` with `s[i]` an `int` and `total` a `long`: that one is fine, because `total` is already 64-bit. But `long strength = s[i] * s[j];` with two `int`s overflows before the assignment. Cast one side first.

## Testing / Reflection

Let's watch the last loop on the first sample: for each student, the widest block where they are the weakest, its total and its strength.

[[visual:relay-strength-dry-run]]

### What is the time complexity?

The prefix sums take `n` steps. Each stack walk pushes every index once and pops it at most once, so `2n` steps each. The final loop is `n` steps. In all, the time complexity is **`O(n)`**, about `10^6` simple steps for `n = 10^5`.

```text
method                    n = 10^5
all squads                about 5 * 10^9 steps
widest block per student  about 10^6 steps
```

### What is the space complexity?

`O(n)`: the arrays `pre`, `left`, `right` and the stack.

### Interesting observations

- The same picture as a histogram: draw each student as a bar of height `s[i]` and **width `s[i]`** too. Then "min times sum" is the area of the largest rectangle that fits under the bars, with the bar widths no longer equal. The lesson's histogram is the special case where every width is 1.
- Only `n` candidates out of `n(n + 1) / 2`: fixing the minimum turns a two-dimensional search (`l` and `r`) into a one-dimensional one (which student is weakest).
- The argument needs positive values. With a zero or a negative stamina, a wider block could have a smaller sum, and the widest block would not be the best for its minimum.
- The answer never needs the actual squad, but we could print it: keep `left[i] + 1` and `right[i] − 1` of the best `i`.
- The weakest student of the whole list always gets the whole list as its block. So one candidate is always "everybody", and the answer is never smaller than `min(s) · sum(s)`. This is a quick sanity check on any output.
- Prefix sums and the monotonic stack work well together: the stack gives the borders, prefix sums give the total between borders in `O(1)`.
- The table of blocks is a small version of the **contribution technique** from the lesson: there each element was the minimum of many subarrays and we added them all up; here each element is the minimum of many squads and we keep only the best of them, the widest. Same borders, a different question.

### Common mistakes

- Using `int` for the sum or the product. One student with stamina `10^6` already has strength `10^12`.
- Stopping at equal values on both sides: `5 5` prints 25 instead of 50.
- Taking `total = pre[right[i] − 1] − pre[left[i]]`: an off-by-one that drops the last student and adds the student at `left[i]`. Write out what `pre[k]` means before you use it.
- Starting from the strongest student and growing: `10 1 6 6 6` prints 100 instead of 108.
- Trying all squads: correct, but `O(n^2)`, about `5 · 10^9` steps.
- Sorting the stamina values first: the squad must be consecutive in the roll list, so sorting changes the problem.
- Shrinking from the weaker end of the whole list: `8 9 7 1 8` prints 112 instead of 168.

How sure can we be? A **stress test** with the brute force: thousands of random lists of up to 12 students, with stamina from 1 to 3 (to get many ties) and also from 1 to `10^6`, comparing the two answers. The tie bug shows up within a few lists of small values.

A second, quicker check is a **hand count of candidates**. For any list, write the `n` blocks as in the table above and make sure they cover every student at least once, and that the block of the smallest value in the whole list is the whole list. If one of these fails, a border is wrong.

### Edge cases our tests check

One student, two students where the pair wins and where one student alone wins, the largest stamina `10^6`, two equal students, all equal, rising and falling lists, the best squad between two weak students, a weak student between two strong ones, equal weak students in the middle, `10^5` students with stamina `10^6` (strength `10^17`), long runs of equal values, a valley shape, one tiny value among large ones, and inputs where trying every squad runs out of time.

### Interview follow-ups

- "Print the answer modulo `10^9 + 7`." Take the max first, using exact 64-bit values, and only then the remainder. Taking the remainder before comparing would compare the wrong numbers.
- "Strength = minimum times length instead of times sum." Then it is exactly the largest rectangle in a histogram from the lesson: `s[i] · (right[i] − left[i] − 1)`.
- "Strength = maximum times sum." The best squad is then always the whole list (everything only grows), so no stack is needed. Read the formula carefully before reaching for a tool.
- "The squad must have at least `k` students." The widest block around `i` might be shorter than `k`; then `i` cannot be the weakest of any valid squad, because every valid squad with minimum `s[i]` is inside that block. So skip those `i`.
- "Return the squad with the largest strength, and the shortest one on ties." Keep the block of each `i`, and compare by strength first and then by length.
- "Values can be zero or negative." The widest-block argument breaks, because a wider block can have a smaller sum. Then you need a different method. This is a good question to ask back in an interview before you start.
- "Many coaches ask about different ranges `l..r` of the roll list: the best squad inside each range." Now the widest block of `i` must be cut at the range borders, and that changes the answer per query. This needs heavier tools that come in later chapters; it is a good example of how a small change in the question changes the whole method.

**Reflection links a new idea to an old one: the histogram from the lesson tried every bar as the shortest one and stretched it as far as possible, and the same move, with a prefix sum in place of the width, finds the strongest squad in one pass, because a squad that does not lower its weakest value only gets stronger when it grows.**
