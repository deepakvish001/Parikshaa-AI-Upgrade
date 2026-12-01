## Problem

**Given a row of `n` cards with points `p[1..n]` (some can be negative) and a number `k`, take exactly `k` cards, each time from the left end or the right end of what is left. Print the largest possible sum of the cards you took.**

```
Input:
7 3
8 -2 -1 7 4 6 -3

Output:
11
```

Meena takes 8 from the left. Then she takes -3 from the right, which uncovers 6, and takes 6 too. Her score is `8 + (-3) + 6 = 11`. No other way of taking 3 cards from the ends scores more.

## Understand The Problem

Let's not jump to code. The game looks like a sequence of choices, left or right, 3 times, 1000 times, and that sounds like a lot of cases. Let's first see what the end result of any sequence looks like.

Every time Meena takes from the left, the left edge of the row moves 1 card to the right. Every time she takes from the right, the right edge moves 1 card to the left. So after `k` picks, if `i` of them were from the left:

- she has taken the **first `i` cards**, `p[1..i]`,
- and the **last `k - i` cards**, `p[n - k + i + 1..n]`.

The order of the picks does not matter, only how many came from each side. Taking left, right, left gives the same cards as left, left, right. So there are only **`k + 1` possible outcomes**: `i = 0, 1, ..., k`.

Now flip the picture. What stays on the table? The cards between the 2 taken parts: `p[i + 1..i + n - k]`. That is **1 block of `m = n - k` cards in a row**. And

```
score = (sum of all cards) - (sum of the block left on the table)
```

The total is fixed. So the best score comes from **leaving the block of `m` cards with the smallest sum**. A block of fixed length in a row, scanned for its smallest sum: that is a **fixed-size sliding window**, with size `n - k`, not `k`.

How many blocks? A block of `m` cards can start at positions 1 to `n - m + 1 = k + 1`, the same `k + 1` outcomes we counted, one for each `i`.

The shape of the solution, before we know it:

```
read p -> total = sum of all -> slide a window of m = n - k -> keep the smallest sum -> print total - smallest
```

> **Note:** When you must take items from the 2 ends of a row, look at what is left instead. The taken part is 2 pieces, the left-over part is 1 block in a row, and 1 block is exactly what a sliding window handles.

### Questions about the input

- How many cards? **From 1 to 2 · 10^5.**
- How many to take? **From 1 to `n`.** `k = n` is allowed: Meena takes everything, and the left-over block has **length 0**.
- How big are the points? **From -10^9 to 10^9.** Penalty cards are negative, and they may have to be taken.
- How big can a score get? **Up to `n · 10^9 = 2 · 10^14` in size.** That needs `long long` in C++ and `long` in Java. 3 cards of 10^9 already make 3 · 10^9.

### Questions about the output

- Is there always an answer? **Yes.** `k ≤ n`, so the picks are always possible.
- Can the score be negative? **Yes,** when every way of taking `k` cards includes penalties that outweigh the rest.
- Can Meena skip a pick? **No.** Exactly `k` cards, even if they hurt.

Each question shows up in the code: the 64-bit type, the empty block when `k = n`, and the fact that the window has size `n - k`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `n = 7, k = 3`, cards `8 -2 -1 7 4 6 -3` → `11`.

**Why this example?** The best answer mixes sides: 1 card from the left and 2 from the right. The best 3 cards in a row, `7 4 6` with 17, sit in the middle where Meena cannot reach them. And taking the bigger end each time gives only 5.

**Example 2:** `n = 4, k = 4`, cards `3 -5 2 1` → `1`.

**Why this example?** `k = n`: every card is taken, the penalty card too, and nothing is left on the table. The left-over block is empty. Code that cannot handle a block of length 0 breaks here.

**Example 3:** `n = 5, k = 2`, cards `1 9 2 3 4` → `10`.

**Why this example?** The 9 hides behind the 1. The bigger end is 4, then 3, which gives 7. Taking the small 1 first opens the way to 9, and gives 10.

Let's start from index 0 on Example 1 and list every split. Here `i` is the number of cards taken from the left:

- `i = 0`: right 3 cards `4 + 6 + (-3) = 7`.
- `i = 1`: left `8`, right 2 cards `6 + (-3)`, total `11`.
- `i = 2`: left `8 + (-2)`, right 1 card `-3`, total `3`.
- `i = 3`: left 3 cards `8 + (-2) + (-1) = 5`.

The largest is 11, at `i = 1`. Now the same 4 cases from the other side. The total of all 7 cards is `8 - 2 - 1 + 7 + 4 + 6 - 3 = 19`, and `m = 7 - 3 = 4` cards stay. In 0-based positions the left-over blocks are:

- cards 0 to 3, `8 -2 -1 7`: `12`, score `19 - 12 = 7`.
- cards 1 to 4, `-2 -1 7 4`: `8`, score `19 - 8 = 11`.
- cards 2 to 5, `-1 7 4 6`: `16`, score `19 - 16 = 3`.
- cards 3 to 6, `7 4 6 -3`: `14`, score `19 - 14 = 5`.

The scores 7, 11, 3, 5 match the splits 1 for 1: the block that starts at 0-based index `s` is the one left when `s` cards were taken from the left. The smallest block, 8, gives the best score, 11.

Observations:

- **Only the count from each side matters,** not the order. That leaves `k + 1` outcomes.
- **What stays is 1 block of `n - k` cards.** Its start is the number of cards taken from the left.
- **Best score = total - smallest block.** Maximising one thing is minimising its complement.
- **With `k = n`, the block is empty.** Its sum is 0, and the answer is the total.

### Brute force

The plain way tries every split and adds the taken cards from scratch.

```
best = -infinity
for i = 0 to k:
    s = 0
    for j = 0 to i - 1:          s = s + p[j]     // left part
    for j = n - (k - i) to n - 1: s = s + p[j]    // right part
    best = max(best, s)
print best
```

It is clearly correct: it tries all `k + 1` outcomes and adds exactly the cards of each.

How slow is it? Each of the `k + 1` splits adds `k` cards, so about `k^2` additions. For `k = 10^5` that is **10^10 additions**, and for `k = 2 · 10^5` it is 4 · 10^10. The limit is 1 second, which allows a few times 10^8 simple steps. Our big tests use `k` of 10^5 and more, so this really times out.

> **Note:** Here the brute force cost depends on `k`, not on `n`. A test with a huge `n` but a small `k` does not hurt it at all. To catch it, the big tests need a big `k`.

### Optimal

We need the smallest sum of `m = n - k` consecutive cards. Neighbouring blocks share `m - 1` cards, so we slide: the block that ends at 0-based index `i` covers `i - m + 1` to `i`. Moving from the block that ends at `i - 1` to the one that ends at `i`, card `i` comes in and card `i - m` goes out:

```
win = win + p[i] - p[i - m]
```

The first block is cards `0..m-1`, built with a plain loop. Then `i` runs from `m` to `n - 1`. That gives `1 + (n - m) = k + 1` blocks, the count we expected.

What about `m = 0`? The first loop runs 0 times, so `win = 0` and `low = 0`. In the slide loop, `p[i] - p[i - 0]` is always 0, so `win` stays 0. The answer is `total - 0 = total`. The same code handles `k = n` without a special case, as long as it never reads an index below 0.

Let's walk Example 1. `total = 19`, `m = 4`. The first block is `8 - 2 - 1 + 7 = 12`, so `low = 12`.

- `i = 4`: in `p[4] = 4`, out `p[0] = 8`. `win = 12 + 4 - 8 = 8`. Smaller, `low = 8`.
- `i = 5`: in `p[5] = 6`, out `p[1] = -2`. `win = 8 + 6 + 2 = 16`. Not smaller.
- `i = 6`: in `p[6] = -3`, out `p[2] = -1`. `win = 16 - 3 + 1 = 14`. Not smaller.

`low = 8`, and we print `19 - 8 = 11`. The block sums 12, 8, 16, 14 are exactly the ones we added by hand.

Example 3 is worth a second, shorter run, because there the greedy trap and the window meet. The cards are `1 9 2 3 4`, `k = 2`, so `m = 3` cards stay and `total = 19`. The first block is `1 + 9 + 2 = 12`, so `low = 12`.

- `i = 3`: in `p[3] = 3`, out `p[0] = 1`. `win = 12 + 3 - 1 = 14`. Not smaller.
- `i = 4`: in `p[4] = 4`, out `p[1] = 9`. `win = 14 + 4 - 9 = 9`. Smaller, `low = 9`.

We print `19 - 9 = 10`. The smallest block is `2 3 4`, the last 3 cards, so Meena keeps the first 2 cards, `1` and `9`. Notice what the window "sees": it never asks which end card is bigger. It only asks which middle block is cheapest to leave behind, and that question has no trap.

**Why is it correct?** Any sequence of `k` picks takes some `i` cards from the left and `k - i` from the right, and leaves exactly the block of `m` cards that starts at 0-based `i`. Every one of the `k + 1` blocks can be left this way. So the possible scores are exactly `total - block` over all blocks, and the largest is the total minus the smallest block. The slide visits every block once, and `low` keeps the smallest.

Now the tempting wrong turns.

The first is **greedy: take the bigger end each time.** It feels right, since every pick looks locally best. On Example 1 it takes 8 (8 against -3), then -2 (-2 against -3), then -1, for a score of 5. **But this gives the wrong answer!** The right answer is 11. Greedy never looks past the 2 end cards, so it cannot see that taking the bad -3 uncovers a 6. Example 3 shows the same trap on the other side: the small 1 hides a 9. The lesson: when a choice now changes what you can reach later, a local best is not enough. Here the "look at the complement" trick turns a game into a simple scan.

The second wrong turn is **sliding a window of size `k`**. The chapter is about windows, the problem says `k`, so slide `k`. That prints the best `k` cards in a row, 17 on Example 1, from `7 4 6`. But Meena takes from the ends, and those 3 cards are in the middle. The window must cover what is **left**, so its size is `n - k`.

The third wrong turn is **forgetting `k = n`**. One common way to write the block sum uses an inclusive prefix, `pre[i] = p[0] + ... + p[i]`, and the formula `pre[s + m - 1] - pre[s - 1]`. With `m = 0` and `s = 0`, that reads `pre[-1]`. In Java that is a crash; in C++ it reads garbage. Always test your window code with the smallest window the problem allows, here 0.

> **Note:** A window size can be 0. Before you submit, run your code in your head with `m = 0`: which loops run, which indices are read? A slide of the form `win += p[i] - p[i - m]` with a first loop over `0..m-1` handles it for free.

**C++: total, then the smallest block of `n - k`, in `long long`.**

```cpp
long long total = 0;
for (int i = 0; i < n; i++) total += p[i];
int m = n - k;
long long win = 0;
for (int i = 0; i < m; i++) win += p[i];
long long low = win;
for (int i = m; i < n; i++) {
    win += p[i] - p[i - m];
    if (win < low) low = win;
}
cout << total - low << "\n";
```

With `k = n`, `m` is 0: the first loop does nothing, the slide adds and removes the same card, and `low` stays 0.

**Java: the same with `long`.**

```java
long total = 0;
for (int i = 0; i < n; i++) total += p[i];
int m = n - k;
long win = 0;
for (int i = 0; i < m; i++) win += p[i];
long low = win;
for (int i = m; i < n; i++) {
    win += p[i] - p[i - m];
    if (win < low) low = win;
}
System.out.println(total - low);
```

Keep `p` in a `long[]`, so that `p[i] - p[i - m]` and every sum is done in 64 bits.

## Writing The Solution

If the "look at what is left" idea is clear, the code is very short. Sanity checks first:

- Is the window size `n - k`, not `k`?
- Do we keep the **smallest** window sum, and print `total - smallest`?
- Does the first block cover `0..m-1`, and does the slide start at `i = m`?
- Does the code work with `m = 0`, without reading index -1?
- Are `total`, `win` and `low` 64-bit?

[[code-tabs]]

All 5 programs add the total in 1 pass, build the first block, then slide it with 1 addition and 1 subtraction per card. C++, Java and C use 64-bit integers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so sums of 2 · 10^14 are safe. Java reads the input with the `In` reader, because 2 · 10^5 numbers through `Scanner` would be slow.

## Testing / Reflection

Let's run the code on Example 1 and watch the left-over block slide.

[[visual:left-over-block-dry-run]]

The total is 19. The blocks of 4 cards sum to 12, 8, 16 and 14. The smallest is 8, so the score is 11.

**Time complexity:** O(n). 1 pass for the total, `m` steps for the first block, and `k` slide steps. For `n = 2 · 10^5` that is about 4 · 10^5 steps, against 10^10 for the brute force at `k = 10^5`.

**Space complexity:** O(n) to store the cards. The window needs only `win` and `low`.

Interesting observations:

- **Taking from 2 ends = leaving 1 block.** The complement turns a game of choices into a window scan.
- **The window size is `n - k`.** Read the problem for what stays, not only for what is taken.
- **An empty window is a real case.** With `k = n` the block has length 0 and sum 0.
- **Greedy fails because a pick changes the next options.** A small card can hide a big one.

How we tested it:

- The brute force, which tries every split, checked every small test.
- Tests with a big card hidden behind blanks at one end catch greedy.
- Tests with the best `k` consecutive cards in the middle catch the window of size `k`.
- Tests with `k = n`, small and large, catch code that cannot handle an empty block.
- Tests with scores above 2^31 in size catch a 32-bit total.
- Tests with `n = 2 · 10^5` and `k` from 10^5 up make the brute force do 10^10 additions or more.

Common mistakes:

- Taking the bigger end each turn.
- Sliding a window of size `k` instead of `n - k`.
- Keeping the largest window instead of the smallest.
- Reading `pre[-1]` or another index below 0 when `k = n`.
- Keeping the sums in an `int`.

Related problems in this chapter: `window-sums-printout` (print the sum of every window, the same slide), `calm-k-minutes-trick` (a window over derived values, plus a fixed part) and `two-windows-max-total` (2 windows that must not overlap).

Interview follow-ups:

- **What if you must also print how many cards come from the left?** The start index of the smallest block is that number. Keep it when you update `low`.
- **What if every card taken from the right costs 1 extra point?** With `i` cards from the left, the score is `total - block - (k - i)`, and `i` is the start of the block. The slide still works: keep the start index with each block and compare `total - win - (k - start)`.
- **What if the row is a circle?** Then the taken cards are 1 block of `k` in the circle. Slide a window of `k` over the row written twice, and keep the largest.
- **What if there are many questions on the same row, each with its own `k`?** Build prefix sums once. Each query then scans its `k + 1` splits with O(1) per split.

**Revision card:** taken cards = prefix + suffix; left-over = 1 block of `m = n - k`; slide `m`, keep the smallest; answer `total - smallest`; `m = 0` gives `total`; O(n), 64-bit.

**When a choice is made at both ends, look at the middle that stays: the complement of 2 pieces is 1 window, and a window is easy to slide.**
