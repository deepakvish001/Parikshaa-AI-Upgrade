## Problem

**Given `n` cards with multipliers `a[1..n]` (each from 1 to 1000) and a limit `K`, count the blocks of cards in a row whose product is strictly less than `K`.**

```
Input:
5 20
4 2 3 1 5

Output:
11
```

The 5 single cards are all below 20. The 4 pairs give 8, 6, 3 and 5, all below 20. Of the 3 triples, `2 · 3 · 1 = 6` and `3 · 1 · 5 = 15` win, but `4 · 2 · 3 = 24` does not. Every block of 4 or 5 cards contains a losing triple or is even bigger. So the answer is `5 + 4 + 2 = 11`.

## Understand The Problem

Let's not jump to code. Let's first be exact about what we count.

A **block** is a pair `(l, r)` with `l ≤ r`: the cards `l, l + 1, ..., r`. Two blocks are different when their start or their end differs. So with `n` cards there are `n · (n + 1) / 2` blocks in total. With `n = 5` that is 15, and in the example 11 of them win.

The rule for a block is: **product strictly less than `K`**. Equal to `K` is a loss. That one word "strictly" decides a lot of answers, so we keep it in bold in our head.

Now the facts that shape the solution:

- **Every card is at least 1.** Multiplying by a number that is at least 1 never makes a product smaller. So if we add a card to a block, its product goes up or stays the same.
- **That makes the rule monotone.** If the block `l..r` loses (product at least `K`), then every block that contains it also loses. If the block `l..r` wins, every block inside it also wins.
- **`K` can be 1.** Then no block can win, since the smallest product is 1, and 1 is not less than 1. The answer is 0.
- **The answer can be huge.** If all cards are 1 and `K ≥ 2`, every block wins: `n · (n + 1) / 2`, which is `5000050000` for `n = 10^5`. That is more than `2^31 - 1 = 2147483647`, so the count needs a 64-bit type.

The shape of the solution, before we know it:

```
read a, K -> for every block decide "product < K" without multiplying everything again -> count -> print
```

> **Note:** When the values in a window can only push a quantity one way (here: the product only grows as the window grows), the "is this window good?" question is monotone. Monotone questions are exactly the ones a variable-size sliding window can answer.

### Questions about the input

- How many cards? **From 1 to 10^5.**
- How big is a card? **From 1 to 1000.** No zeros and no negative numbers. This matters: a 0 would make every product 0, and a negative number would flip signs.
- How big is `K`? **From 1 to 10^6.**
- Can a product overflow? **Yes, if we are careless.** 10^5 cards of 1000 multiply to `10^300000`. We must never multiply a long block in a fixed-size integer. Our window will only hold products below `K`, times one more card, so below `10^6 · 1000 = 10^9`.

### Questions about the output

- Can the answer be 0? **Yes,** for example when `K = 1`, or when every card is at least `K`.
- How large can it be? **Up to `5000050000`.** Use `long long` in C++ and `long` in Java.
- Is there only one right answer? **Yes,** it is a count.

Short questions, but each one changes the code: the 64-bit count, the strict `<`, and a guard for `K = 1`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out some cases by hand.

**Example 1:** `K = 20`, cards `4 2 3 1 5` → `11`.

**Why this example?** It has small numbers we can multiply in our head, the window has to shrink twice (at 24 and at 30), and the final windows have different sizes. It is big enough to show the pattern and small enough to finish on paper.

**Example 2:** `K = 1`, cards `1 1 1` → `0`.

**Why this example?** It is the smallest `K`. Every product is at least 1, so nothing wins. It is also where a careless shrink loop runs off the end of the array, as we will see.

**Example 3:** `K = 6`, cards `2 3 1 6` → `4`.

**Why this example?** Three different blocks have a product of exactly 6: the card 6, the pair `2 · 3` and the pair `1 · 6`. A solution that uses `≤` instead of `<` counts them and prints 8. This example is the test for the word "strictly".

Let's start from index 0 on Example 1 and fix the **right end** of the block, then ask: which starts work?

- Right end at card 0 (the 4): block `4` → 4 wins. 1 block.
- Right end at card 1 (the 2): blocks `2` and `4 2` → 2 and 8 win. 2 blocks.
- Right end at card 2 (the 3): `3` → 3, `2 3` → 6, `4 2 3` → 24. The first 2 win. 2 blocks.
- Right end at card 3 (the 1): `1`, `3 1` → 3, `2 3 1` → 6, `4 2 3 1` → 24. The first 3 win. 3 blocks.
- Right end at card 4 (the 5): `5`, `1 5` → 5, `3 1 5` → 15, `2 3 1 5` → 30. The first 3 win. 3 blocks.

Total `1 + 2 + 2 + 3 + 3 = 11`. Correct.

Look at the shape of each line: for a fixed right end, the winners are always **the shortest blocks**, and then at some start the product reaches `K` and every longer block loses too. That is the monotone rule at work. So for each right end, the winners are exactly the starts from some `left` up to `right`, and their number is `right - left + 1`.

Observations:

- **For a fixed right end, the winning starts form one range `left..right`.** Moving the start further left only multiplies in more cards.
- **The `left` of the next right end is never smaller.** If `a[left - 1..right]` already lost, then `a[left - 1..right + 1]` loses too (one more card, at least 1). So `left` only moves forward.
- **So we can count blocks by their right end.** We never need to list the blocks one by one.
- **We must not keep the product of a long block.** Only the product of the current window, which stays small.

### Brute force

The plain way tries every start and multiplies forward.

```
count = 0
for l = 0 to n - 1:
    prod = 1
    for r = l to n - 1:
        prod = prod * a[r]
        if prod >= K: break      // every longer block from l loses too
        count = count + 1
print count
```

The `break` is correct because the product never decreases, and it also keeps `prod` small: we stop as soon as it reaches `K`, so it is always below `K · 1000`.

How slow is it? It depends on the cards. With large cards the product reaches `K` after a few steps, and each start stops quickly. But with many 1s the product never grows, and every start walks to the end. With `10^5` cards of 1 and `K = 10^6`, the inner loop runs `n · (n + 1) / 2`, about **`5 · 10^9` times**. Fast C++ does maybe `10^9` simple steps per second, so that is several seconds against a limit of 1 second. Our tests have exactly this case. The brute force is still useful: it is our `brute.py`, the checker for small tests.

> **Note:** A brute force with an early `break` can look fast on random tests. Ask: what input makes the `break` never happen? Here it is "all 1s". Your tests must contain that input, or the slow solution sneaks through.

### Optimal

We saw that `left` only moves forward. That is the **sliding window** from the lesson: grow at the right, shrink at the left while the window is broken.

Keep a window `a[left..right]` and its product `prod`. For each new right end:

1. **Grow:** `prod = prod * a[right]`.
2. **Shrink while broken:** while `prod >= K`, divide out the card at the left, `prod = prod / a[left]`, and move `left` forward.
3. **Count:** the window `left..right` now wins, and so does every block inside it that ends at `right`. Add `right - left + 1`.

The division is exact: `prod` is the product of the cards in the window, so `a[left]` divides it with no remainder. And `prod` stays small: before step 1 it is below `K`, so after step 1 it is below `K · 1000 ≤ 10^9`.

Now the catch: **`K = 1`.** Then even an empty window, with product 1, is "broken", because 1 is not less than 1. If the loop says only `while prod >= K`, it removes every card, then tries to remove one more card from an empty window, and `left` runs past `right` and finally past the end of the array. The fix is one more condition: **`while left <= right and prod >= K`**. When the window is empty, we stop. Then `right - left + 1 = right - (right + 1) + 1 = 0`, and we add 0, which is right.

Let's walk Example 1 with this loop. `K = 20`, cards `4 2 3 1 5`, `left = 0`, `prod = 1`, `count = 0`.

- `right = 0`: `prod = 4`. Not broken. Add `0 - 0 + 1 = 1`. `count = 1`.
- `right = 1`: `prod = 8`. Add `1 - 0 + 1 = 2`. `count = 3`.
- `right = 2`: `prod = 24 ≥ 20`. Divide out 4: `prod = 6`, `left = 1`. Add `2 - 1 + 1 = 2`. `count = 5`.
- `right = 3`: `prod = 6`. Add `3 - 1 + 1 = 3`. `count = 8`.
- `right = 4`: `prod = 30 ≥ 20`. Divide out 2: `prod = 15`, `left = 2`. Add `4 - 2 + 1 = 3`. `count = 11`.

We print 11. The added amounts 1, 2, 2, 3, 3 are the same as in the hand count, which checks the formula.

Example 2 with the guard: `K = 1`, cards `1 1 1`. At `right = 0`, `prod = 1 ≥ 1`, so we divide out card 0 and `left = 1`. Now `left > right`, the loop stops, and we add `0 - 1 + 1 = 0`. The same happens at every right end. We print 0.

**Why is it correct?** After the shrink loop, `left` is the smallest start such that `a[left..right]` has a product below `K` (or `right + 1` when no start works). It cannot be smaller: any start before `left` was removed because a window that contained it, ending at or before `right`, had a product of at least `K`, and adding cards never lowers a product. And every start from `left` to `right` works, because those blocks sit inside the window and their products are at most `prod`. So exactly `right - left + 1` winning blocks end at `right`. Every block has exactly one right end, so the sum counts every winning block exactly once.

**Why is it O(n)?** The inner `while` looks like a loop inside a loop. But each step of it moves `left` forward by 1, and `left` only goes from 0 to `n`. Over the whole run, the `while` body runs at most `n` times in total. Each card enters the window once (at the right) and leaves at most once (at the left). That is the amortised argument from the lesson: about `2n` steps, not `n^2`.

Now the tempting wrong turns.

The first is `prod > K` instead of `prod >= K` in the shrink loop. It reads as "shrink while too big", and on Example 1 it still prints 11, since no block there has a product of exactly 20. **But this gives the wrong answer!** On Example 3 it keeps the blocks with product 6 and prints 8 instead of 4. The lesson: the shrink condition is the exact opposite of the rule. The rule is "`prod < K` wins", so the window is broken when `prod >= K`.

The second wrong turn is the missing guard. Many write `while (prod >= K)` because for `K ≥ 2` the window never needs to be emptied: a single card below `K` always wins. But a single card can be `≥ K` too (card 6 with `K = 6`), and with `K = 1` nothing ever wins. Without `left <= right`, the loop divides by cards that are not in the window, or reads past the end of the array. In Python that is an `IndexError`, in Java an `ArrayIndexOutOfBoundsException`, and in C++ it is undefined behaviour that may print any number.

The third is the type of `count`. An `int` works on every small test and fails only when more than `2147483647` blocks win. 10^5 cards of 1 give `5000050000` winners, and an `int` count wraps to a wrong, even negative, number.

> **Note:** For "count the subarrays where ..." with a monotone rule, the pattern is always: fix the right end, shrink to the smallest valid left, add `right - left + 1`. The window does not list the blocks; it counts them by their right end.

**C++: the window with a `long long` product and count.**

```cpp
int left = 0;
long long prod = 1, count = 0;
for (int right = 0; right < n; right++) {
    prod *= a[right];
    while (left <= right && prod >= K) {
        prod /= a[left];
        left++;
    }
    count += right - left + 1;
}
cout << count << "\n";
```

**Java: the same with `long`.**

```java
int left = 0;
long prod = 1, count = 0;
for (int right = 0; right < n; right++) {
    prod *= a[right];
    while (left <= right && prod >= K) {
        prod /= a[left];
        left++;
    }
    count += right - left + 1;
}
System.out.println(count);
```

In both, `right - left + 1` is computed in `int` and then added to a 64-bit `count`. That is safe, because one window has at most `10^5` cards. Only the sum needs 64 bits.

## Writing The Solution

If the walk above is clear, the code is short. Sanity checks first:

- Is the shrink condition `prod >= K`, the opposite of "wins"?
- Does the shrink loop stop at an empty window (`left <= right`)?
- Is the division exact, and is `prod` a 64-bit value that stays below `10^9`?
- Is `count` 64-bit?
- Do we add `right - left + 1` after the shrink, not before?

[[code-tabs]]

All 5 programs grow the window, shrink it while the product is at least `K` and the window is not empty, then add the number of blocks that end at `right`. C, C++ and Java use 64-bit integers for the product and the count. JavaScript numbers are exact up to `2^53`, about `9 · 10^15`, so a count of `5 · 10^9` and products below `10^9` are safe, and the division `prod / a[left]` gives a whole number because `a[left]` divides `prod`. Java reads with the `In` reader instead of `Scanner`, which is too slow for 10^5 numbers.

## Testing / Reflection

Let's run the code on Example 1 and watch the window shrink twice and the count grow.

[[visual:product-window-dry-run]]

The window grows to `4 2 3`, breaks at 24, and drops the 4. Later it grows to `2 3 1 5`, breaks at 30, and drops the 2. The amounts added are 1, 2, 2, 3 and 3, for a count of 11.

**Time complexity:** O(n). The right end moves `n` times, and `left` moves at most `n` times in total, so there are at most `2n` window steps. For `n = 10^5` that is about `2 · 10^5` steps, against `5 · 10^9` for the brute force on all 1s.

**Space complexity:** O(1) beyond the input: `left`, `prod` and `count`.

Interesting observations:

- **The product works like a sum here** because every card is at least 1: the window's value only grows when it grows, and only falls when it shrinks.
- **Counting by the right end avoids double counting.** Each block has exactly one right end.
- **The window never needs the product of a long block.** It holds at most "below `K`, times one card".
- **`K = 1` is the empty-window case.** Any template that can empty its window needs `left <= right`.
- **The same skeleton** counts subarrays with sum at most `S` (`count-subarrays-sum-at-most`): only the "grow", "shrink" and "broken" lines change.

How we tested it:

- The brute force, multiplying forward from each start, checked every small test.
- Tests with products of exactly `K` catch `<=` in place of `<`.
- Tests with `K = 1`, and tests where single cards are at least `K`, catch a missing `left <= right` guard.
- 10^5 cards of 1 with `K ≥ 2` make the count `5000050000` and catch an `int` count.
- The same all-1s input makes the forward-multiplying brute force do about `5 · 10^9` steps.
- Random cards up to 1000, and mostly-1 cards with a few big ones, make the window both short and long.

Common mistakes:

- Shrinking on `prod > K`, which counts products equal to `K`.
- No `left <= right` in the shrink loop, which breaks on `K = 1`.
- Keeping `count` in an `int`.
- Adding `right - left + 1` before the shrink, which counts broken windows.
- Multiplying the whole block from scratch for each start, which is O(n^2) on all 1s.
- Allowing cards of 0: then every product is 0 and the "only grows" fact is false. This problem rules that out, but a follow-up might not.

Related problems in this chapter: `count-subarrays-sum-at-most` (the same counting skeleton with a sum), `budget-longest-stretch` (the longest window under a budget instead of a count), and `longest-k-distinct-letters` (a window whose rule is about distinct letters).

Interview follow-ups:

- **What if a card can be 0?** A block with a 0 has product 0, which is below any `K ≥ 1`. The product no longer only grows, so handle the zeros apart: count the blocks that contain a 0 directly, and run the window on the pieces between zeros.
- **What if cards can be fractions, like 0.5?** Then the product can shrink when the window grows, the rule is not monotone, and the sliding window fails. Work with logarithms and prefix sums, or another method.
- **What if the cards are much larger, so even one product overflows?** Compare in logarithms: `log(prod) < log(K)` becomes a sum of logs, with care for rounding. Or check `prod > (K - 1) / a[right]` before multiplying.
- **What if you need the blocks with product exactly `K`?** Count "below `K + 1`" minus "below `K`": the same at-most trick as `atMost(k) - atMost(k - 1)` in the lesson.
- **What if the question is the longest winning block?** Keep the largest `right - left + 1` instead of adding them.

**Revision card:** for each `right`: `prod *= a[right]`; `while left <= right and prod >= K: prod /= a[left], left++`; `count += right - left + 1`; 64-bit count; O(n) because `left` only moves forward.

**When a window's value can only grow as it grows, count the good blocks by their right end: shrink to the smallest good left, add the window size, and guard the empty window.**
