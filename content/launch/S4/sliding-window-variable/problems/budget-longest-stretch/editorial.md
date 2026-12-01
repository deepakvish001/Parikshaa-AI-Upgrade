## Problem

**Given the canteen spending of `n` days, `c[1..n]` (never negative), and a budget `S`, find the largest number of days in a row whose total spending is at most `S`. If no single day fits, print 0.**

```
Input:
8 8
3 1 4 1 5 0 2 6

Output:
4
```

Days 4 to 7 cost `1 + 5 + 0 + 2 = 8`. That is exactly the budget, and "at most `S`" allows it. No block of 5 days costs 8 or less, so the answer is 4.

## Understand The Problem

Let's not jump to code. First let's pin down what we are choosing and what we print.

We choose a **block of consecutive days**, from day `l` to day `r`. Its total is `c[l] + c[l + 1] + ... + c[r]`. The block is **valid** when that total is at most `S`. Among all valid blocks we want the **longest**, and we print only its length, `r - l + 1`.

Now the details that decide the output:

- **Costs are never negative.** A day costs 0 or more. This one fact is what makes the fast idea work, so keep it in mind.
- **Equal is allowed.** A block whose total is exactly `S` counts. "At most" means `≤`, not `<`.
- **The answer can be 0.** If every day alone costs more than `S`, no block is valid.
- **Free days matter.** A day with cost 0 can always be added to a block without changing its total.
- **We print a length, not the days.** If 2 blocks have the same longest length, it does not matter which one we found.

The shape of the solution, before we know it:

```
read c and S -> look at blocks of days -> keep the longest one whose total <= S -> print its length
```

> **Note:** Before you write a loop, ask: "What happens to the total when the block gets 1 day longer?" Here it can only stay the same or grow, because no cost is negative. That one sentence is the key to the whole chapter.

### Questions about the input

- How many days? **From 1 to 2 · 10^5.**
- How big is a cost? **From 0 to 10^9.** Free days (0) are allowed.
- How big is the budget? **From 0 to 10^15.** `S = 0` is allowed, and then only free days fit.
- How big can a total get? **Up to `2 · 10^5 · 10^9 = 2 · 10^14`.** That needs a 64-bit type: `long long` in C++, `long` in Java. Even 3 days of 10^9 make 3 · 10^9, more than an `int` holds.

### Questions about the output

- Is there always a valid block? **No.** If every `c[i] > S`, we print 0.
- Can the answer be `n`? **Yes,** when the total of all days is at most `S`.
- Can several outputs be right? **No.** We print a length, and the longest length is 1 number.

Short questions, but each one changes the code: the 64-bit total, the comparison `>` versus `>=`, and the starting value 0 for the answer.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 8, S = 8`, costs `3 1 4 1 5 0 2 6` → `4`.

**Why this example?** The best block costs exactly `S`, so it catches a solution that uses `<` instead of `≤`. It also has a free day inside the best block, and the window has to drop more than 1 day at a time in the middle.

**Example 2:** `n = 3, S = 4`, costs `7 5 9` → `0`.

**Why this example?** Every day costs more than the budget. No block is valid, and the answer is 0. A solution that assumes "at least 1 day always fits" prints 1 here.

**Example 3:** `n = 6, S = 0`, costs `0 0 3 0 0 0` → `3`.

**Why this example?** With a budget of 0, only free days can be used. There are 2 runs of free days, of length 2 and 3, and the answer is the longer one. It also shows that `S = 0` is a normal input, not a special case.

Let's start from index 0 on Example 1 and try every block that starts on day 1:

- Days 1 to 1: 3. Fine.
- Days 1 to 2: 4. Fine.
- Days 1 to 3: 8. Fine, it equals `S`.
- Days 1 to 4: 9. Too much.

Can days 1 to 5 be fine again? No. Day 5 costs 5, and adding a cost that is 0 or more can never make 9 smaller. So once a block that starts on day 1 is over the budget, **every longer block with the same start is over too.** That observation saves us a lot of work, and we will use it twice.

Observations:

- **Longer means more expensive (or equal).** With no negative costs, adding a day never lowers the total.
- **Shorter means cheaper (or equal).** Removing a day never raises the total. If a block is valid, every block inside it is valid too.
- **The best block can be anywhere,** at the start, in the middle or at the end. We must look at all of them, or prove we can skip some.
- **A total equal to `S` is a valid block,** so the comparison in the code must be `total > S` when we decide "too much".

### Brute force

The plain way tries every start day and walks right.

```
best = 0
for l = 1 to n:
    total = 0
    for r = l to n:
        total = total + c[r]
        if total > S: stop this walk
        best = max(best, r - l + 1)
print best
```

The "stop this walk" is already the first observation at work: once the total from `l` passes `S`, longer blocks from `l` are hopeless.

This is clearly correct: for each start it looks at every valid block until the first invalid one, and every longer block is invalid too.

How slow is it? It depends on how far each walk goes. If the budget is tiny, every walk stops after 1 or 2 days and the program is fast. But if the budget is large, for example when all the days together cost at most `S`, the walk from day 1 goes to day `n`, the walk from day 2 goes to day `n`, and so on. That is `n + (n - 1) + ... + 1`, about `n^2 / 2` additions. For `n = 2 · 10^5` that is **2 · 10^10 additions**. Even C++ needs many seconds for that, and the limit is 1 second. Our tests include exactly this case, a whole list that fits in the budget, so the slow version really fails.

> **Note:** A brute force with an early `break` can look fast on random tests. Always ask which input makes the break never happen. Here it is "everything fits", and then the walks are as long as possible.

### Optimal

Look at what the brute force throws away. The walk from day 1 found that days 1 to 3 cost 8 and days 1 to 4 cost 9. Then the walk from day 2 starts again from 0 and adds day 2, day 3, day 4 again. But we already know the total of days 1 to 4. The total of days 2 to 4 is that minus day 1: `9 - 3 = 6`.

That is the **sliding window**. We keep 2 pointers, `l` and `r`, and the total of the days `l..r` between them.

- **Grow:** move `r` one day to the right and add `c[r]` to the total.
- **Shrink:** while the total is above `S`, subtract `c[l]` and move `l` one day to the right.
- **Record:** now the window is valid (or empty), so compare its length `r - l + 1` with the best.

Why is the window after shrinking the **longest valid block that ends on day `r`**? Because we remove days from the left only while the total is too big. As soon as it fits, we stop. Removing even 1 more day would give a shorter block, and keeping 1 more day on the left was already checked to be too expensive, either now or at an earlier `r` (and a block that was too expensive then is still too expensive with more days added on the right).

And why may `l` only move right, never back? Suppose at some step the best start for day `r` is `l`. For day `r + 1` the window `l..r + 1` costs at least as much as `l..r`, so a start to the left of `l`, which was already too expensive for `r`, is still too expensive for `r + 1`. So the best start for `r + 1` is `l` or to its right. Both pointers only move forward.

Let's walk Example 1 with `S = 8`. Days are 1-based in the text; the window is `l..r`.

- Day 1 joins: total 3. Valid. Length 1, best 1.
- Day 2 joins: total 4. Valid. Length 2, best 2.
- Day 3 joins: total 8. Valid, it equals `S`. Length 3, best 3.
- Day 4 joins: total 9. Too much. Day 1 leaves: total 6, window days 2 to 4. Length 3, best stays 3.
- Day 5 joins: total 11. Too much. Day 2 leaves: 10, still too much. Day 3 leaves: 6, window days 4 to 5. Length 2.
- Day 6 joins: total 6. Window days 4 to 6, length 3.
- Day 7 joins: total 8. Valid. Window days 4 to 7, **length 4, best 4.**
- Day 8 joins: total 14. Day 4 leaves: 13. Day 5 leaves: 8. Window days 6 to 8, length 3.

We print 4. Notice the step for day 5: the window dropped 2 days in one go. That is why the shrink must be a **`while`**, not a single step, in the general template.

**How much work is that?** It looks like a loop inside a loop, so it is tempting to say O(n^2). But count what each day does. Every day **joins** the window exactly once, when `r` reaches it. Every day **leaves** at most once, when `l` passes it, and `l` never goes back. So over the whole run there are at most `n` joins and `n` leaves: at most `2n` steps. The inner `while` is not "up to `n` steps for each `r`"; it shares a total budget of `n` steps with all the other iterations. This is the **amortised O(n)** argument from the lesson.

Now the tempting wrong turns.

The first is to write `while (total >= S)`. It reads naturally: "shrink while we have used up the budget". On Example 2 it still prints 0. **But this gives the wrong answer!** On Example 1 the best block costs exactly 8, and `>=` throws it away, so it prints 3. The lesson: "at most `S`" is `≤`, so the window is broken only when `total > S`. Write the condition for "broken", and check it with a block that costs exactly `S`.

The second wrong turn is to update the best **before** shrinking: add day `r`, record `r - l + 1`, then shrink. On Example 1, when day 8 joins, the window is days 4 to 8 with total 14, and the program records 5 for a block that is over the budget. It prints 5 instead of 4. The rule is simple: **record only when the window is valid**, that is, after the `while`.

The third wrong turn is the type. A window can hold 2 · 10^5 days of 10^9 each. In Java, `int total` wraps around after 2^31 - 1: with 5 days of 10^9 and `S = 3 · 10^9`, the total of 3 days becomes a negative number, the `while` never runs, and the window keeps growing. The program prints 5 instead of 3. Use `long` in Java and `long long` in C++.

There is also a small surprise for the curious. If you replace the `while` by a single `if` here, the program still prints the right length: the window then never gets shorter than its best, it just slides along until it can grow again. That trick only works for "longest" problems. In the next problem, the shortest block, a single `if` really breaks. Keep the `while`: it is always right.

**C++: the window with a `long long` total.**

```cpp
int best = 0, l = 0;
long long total = 0;
for (int r = 0; r < n; r++) {
    total += c[r];
    while (total > S) {
        total -= c[l];
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
cout << best << "\n";
```

Can `l` pass `r`? Only when `c[r]` alone is more than `S`. Then the `while` removes day `r` too, the total becomes 0, the loop stops with `l = r + 1`, and the length `r - l + 1` is 0. Nothing goes out of range, because the loop stops as soon as the total is 0, which is not above `S`.

**Java: the same with `long`.**

```java
int best = 0, l = 0;
long total = 0;
for (int r = 0; r < n; r++) {
    total += c[r];
    while (total > S) {
        total -= c[l];
        l++;
    }
    if (r - l + 1 > best) best = r - l + 1;
}
System.out.println(best);
```

Read `S` with `nextLong()`, because it can be 10^15, and store the costs in a `long[]` so every addition happens in 64 bits.

## Writing The Solution

If the walk through Example 1 is clear, this part is short. Sanity checks first:

- Is the total 64-bit, and is `S` read as a 64-bit number?
- Does the shrink use `while`, and the condition `total > S` (not `>=`)?
- Is the best recorded **after** the `while`, when the window is valid?
- Does `best` start at 0, so an input where nothing fits prints 0?
- Does every day join exactly once (the `for` over `r`) and leave at most once (`l` only grows)?

[[code-tabs]]

All 5 programs use the same window: add day `r`, remove days from the left while the total is above `S`, then compare the length with the best. C++, Java and C keep the total in 64 bits. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so a total of 2 · 10^14 and a budget of 10^15 are safe. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the window grow on the right and shrink on the left.

[[visual:canteen-window-dry-run]]

The window reaches length 3 with days 1 to 3, loses days on the left when days 4 and 5 make it too expensive, and reaches length 4 with days 4 to 7, which cost exactly 8. The last day pushes it over once more, and 2 days leave.

**Time complexity:** O(n). Every day joins the window once and leaves it at most once, so there are at most `2n` steps in total, about 4 · 10^5 for the largest input, against 2 · 10^10 for the brute force when everything fits.

**Space complexity:** O(n) to store the costs; the window itself needs only 3 numbers: `l`, `r` and the total.

Interesting observations:

- **The window works because costs are never negative.** Adding a day can only raise the total, removing one can only lower it. With negative costs that is false, and the window idea breaks.
- **The left pointer never moves back.** That is what turns a loop inside a loop into O(n).
- **"Longest valid" means: shrink while broken, record after.** The `while` restores the rule; the record happens on a valid window.
- **Equal to the limit is the classic trap.** "At most `S`" is `≤`, so "broken" is `> S`.

How we tested it:

- The brute force, adding every block from scratch, checked every small test.
- Tests where the best block costs exactly `S` catch `>=` in the shrink.
- Tests where no day fits check the answer 0, and tests where everything fits check the answer `n`.
- Tests with free days and `S = 0` check that zeros are handled like any other cost.
- Tests with 5 days of 10^9 and `S = 3 · 10^9` catch a 32-bit total.
- Tests with `n = 2 · 10^5` where the whole list fits make the brute force do about 2 · 10^10 additions.

Common mistakes:

- Using `total >= S` and losing the blocks that cost exactly `S`.
- Recording `r - l + 1` before the shrink, on an over-budget window.
- Keeping the total in an `int`.
- Starting from every day again, which is O(n^2).
- Printing 1 by default when no day fits.

Related problems in this chapter: `shortest-stretch-reach-target` (the mirror image: the shortest block whose total is at least a target), `longest-ones-after-k-flips` (the same template, but the window counts zeros instead of adding costs), and `longest-at-most-two-kinds` (the window keeps a small map of kinds).

Interview follow-ups:

- **What if some costs can be negative?** Then a longer block can be cheaper, and the window is wrong. Use prefix sums and, for each `r`, look for the earliest `l` with `pre[r] - pre[l - 1] ≤ S`; that needs sorting or a monotonic structure, not a plain window.
- **What if you must also print the first day of the best block?** Save `l + 1` whenever the best improves. With `>` the earliest block of that length wins.
- **What if there are many budgets to answer?** For each budget the window is O(n). With prefix sums and binary search you can also answer "longest block starting at `l`" in O(log n).
- **How many valid blocks are there in total?** For each `r`, every start from `l` to `r` is valid, so add `r - l + 1` to a 64-bit counter. That count can reach about 2 · 10^10.

**Revision card:** for each `r`, add `c[r]`; while `total > S`, remove `c[l]` and move `l`; then `best = max(best, r - l + 1)`. 64-bit total. O(n), because each day joins once and leaves once.

**When adding never lowers and removing never raises, two pointers that only move forward see every block that matters: grow on the right, shrink on the left while broken, and record only a valid window.**
