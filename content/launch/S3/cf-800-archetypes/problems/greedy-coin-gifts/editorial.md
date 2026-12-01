## Problem

**There are `t` test cases. Each has `n` gifts with prices `p_1, ..., p_n` and a budget `B`. Choose as many gifts as possible, each at most once, so that their total price is at most `B`. Print the largest number of gifts `k` and the positions of `k` gifts that fit. Any valid choice of `k` gifts is accepted.**

```
Input:
3
5 10
2 7 3 1 5
3 4
5 6 7
4 100
10 20 30 40

Output:
3 1 3 4
0
4 1 2 3 4
```

In the first test the 3 cheapest gifts cost 1, 2 and 3, total 6, and adding the next cheapest (5) would make 11, more than 10. So 3 gifts is the most, for example gifts 1, 3 and 4. In the second test every gift costs more than 4: 0 gifts. In the third test all 4 gifts together cost exactly 100, which is allowed.

## Understand The Problem

The story: before Diwali in Jaipur, Meera has `B` rupees saved and a list of `n` gifts she likes, gift `i` costing `p_i`. She wants to surprise as many friends as possible, 1 gift each, so the number of gifts matters, not which ones. Without the story: pick the largest number of items whose total is at most `B`, and say which items.

This is a **simple greedy** problem, the fourth archetype of this chapter. In a greedy problem we build the answer 1 step at a time, always taking the choice that looks best right now, and then prove that this never loses.

The words that decide the problem:

- **"As many gifts as possible".** We maximise the count. A gift for 1 rupee and a gift for 900 rupees both count as 1.
- **"Each at most once".** No gift can be bought twice.
- **"Total at most `B`".** Spending exactly `B` is fine.
- **"Any valid choice is accepted".** Several sets of `k` gifts may fit. A checker tests your count and your positions; it does not compare text.
- **`p_i ≤ 10^9`, `B ≤ 10^14`, sum of `n` ≤ 5 · 10^4.** A total of many prices can reach 5 · 10^13, far beyond 32-bit `int`.

> **Note:** "Print the positions" means the positions in the input, counted from 1, not the positions after you sort. Sorting is fine as long as you remember where each gift came from.

The shape of the solution:

```
read t -> for each test: read n, B, prices -> sort by price, take the cheapest while they fit -> print k and the original positions
```

## Coming Up With The Solution

**The first question to ask** in a greedy problem: *what should I take first, and can taking it ever hurt?* Here the guess almost asks itself: to buy many gifts, buy cheap gifts. But "obvious" is not proof, so let us test it on small cases and then prove it.

**Example 1:** prices `2 7 3 1 5`, `B = 10` → 3.

**Why this example?** Sorted, the prices are `1 2 3 5 7`. Running totals: 1, 3, 6, 11, 18. The first 3 fit (6 ≤ 10), the first 4 do not (11 > 10). So 3 gifts. Can 4 gifts fit at all? The 4 cheapest cost 11, and any other 4 gifts cost even more, so no.

**Example 2:** prices `5 6 7`, `B = 4` → 0.

**Why this example?** Even the cheapest gift is too expensive. The answer 0 is allowed and must be printed as a line with just `0`.

**Example 3:** prices `9 1 1 1`, `B = 9` → 3.

**Why this example?** The first gift in the list costs exactly the whole budget. If we walk the list in the given order and take what fits, we take gift 1 for 9 and then nothing else fits: 1 gift. Taking the 3 gifts for 1 instead gives 3 gifts for 3 rupees. The order of the list is a trap.

**Example 4:** prices `4 4 4 4 4 4`, `B = 15` → 3.

**Why this example?** All prices tie. Any 3 gifts work (12 ≤ 15), 4 gifts cost 16. When there are ties, many answers are correct, which is why the problem accepts any valid choice.

A small table of Example 1, sorted, makes the rule visible:

| Gifts taken | Prices | Total | Fits `B = 10`? |
|---|---|---|---|
| 1 | 1 | 1 | yes |
| 2 | 1, 2 | 3 | yes |
| 3 | 1, 2, 3 | 6 | yes |
| 4 | 1, 2, 3, 5 | 11 | no |

**Guess.** Sort the prices. The answer `k` is the largest number such that the `k` cheapest prices add up to at most `B`. The gifts are those `k` cheapest.

**Proof.** We need 2 facts.

1. **The greedy choice fits.** By its definition, the `k` cheapest gifts cost at most `B`.
2. **Nothing bigger fits.** Suppose some set `S` of `m` gifts fits, so `sum(S) ≤ B`. Sort the prices of `S`: `s_1 ≤ s_2 ≤ ... ≤ s_m`. Let `c_1 ≤ c_2 ≤ ... ≤ c_m` be the `m` cheapest prices of all gifts. For every `j`, `c_j ≤ s_j`: there are at least `j` gifts (inside `S`) with price at most `s_j`, so the `j`-th cheapest price overall is at most `s_j`. Adding up, `c_1 + ... + c_m ≤ s_1 + ... + s_m ≤ B`. So the `m` cheapest gifts also fit, and greedy would have reached at least `m`.

Fact 2 says: whatever a clever choice can do, the cheapest gifts can do too. So no set is larger than the greedy `k`, and fact 1 says the greedy set itself is valid. The guess is proved.

Let us see fact 2 with real numbers from Example 1. Take the valid set `S` = gifts 1, 3 and 5, with prices 2, 3 and 5, total 10. Sorted: `s = 2, 3, 5`. The 3 cheapest prices of the whole test are `c = 1, 2, 3`. Compare them place by place: 1 ≤ 2, 2 ≤ 3, 3 ≤ 5. So `c` adds up to 6, which is at most 10, just as the proof promised. Any 3 gifts that fit tell us that the 3 cheapest fit too.

There is also the "exchange" way to say it, the same idea as in `two-smallest-cost`: take any best set and swap a gift in it for a cheaper gift outside it. The count stays the same and the total does not grow. Repeat until the set is exactly the cheapest gifts.

> **Note:** A greedy without a proof is a guess that happens to pass the samples. The proof here is short: "the `m` cheapest cost no more than any `m` gifts". Write that sentence down before you code, and you know the greedy is safe.

### Brute force

Try every subset of gifts, keep the largest whose total is at most `B`.

```
for size k = n down to 1:
    for every set of k gifts:
        if the total of the set <= B: print k and the set, stop
print 0
```

It is correct because it tries everything. It needs up to `2^n` subsets: for `n = 30` already about 10^9. We keep it only for tests with `n ≤ 8`.

### Optimal

```
order = positions sorted by (price, position)
total = 0, k = 0
for i in order:
    if total + p[i] > B: stop
    total = total + p[i], k = k + 1
print k and the first k positions of order (counted from 1)
```

Sorting costs O(`n log n`), the walk O(`n`). We also sort the chosen positions before printing, only to make the output easy to read; the checker accepts any order.

Why can we stop at the first gift that does not fit? Every gift after it in `order` costs at least as much, so it cannot fit either. Continuing would only skip gifts.

What about ties in price, for example 2 gifts that both cost 4 when only 1 more fits? Then either 1 can be taken; both give the same count and the same total. Our order breaks ties by position only so that the output is always the same. Other orders, like "most expensive first", fail at once: on Example 1 the gift for 7 is taken first, then only the gift for 3 fits (total 10), and we end with 2 gifts instead of 3.

On Example 3, `9 1 1 1` with `B = 9`: the order is positions 2, 3, 4, 1 (prices 1, 1, 1, 9). Totals 1, 2, 3, then 3 + 9 = 12 > 9: stop. `k = 3`, gifts 2, 3 and 4.

**Wrong turn 1: walk the list in its given order.** "Go through the gifts as they come and buy each 1 that still fits." It feels greedy, and it passes both samples. **But this gives the wrong answer!** On Example 3 it buys gift 1 for 9 and then cannot afford anything else: 1 gift instead of 3. The input order means nothing; an expensive gift early in the list eats the budget of several cheap ones. This is a pattern that fits the samples: in our samples the list order happens to give the same count.

**Wrong turn 2: sorting the prices and losing the positions.** If you sort the array of prices itself, you know the prices of the cheapest gifts, but not where they were. A program that prints `1 2 ... k` as positions prints the wrong gifts. On sample 1 it prints `3 1 2 3`: gifts 1, 2 and 3 cost 2 + 7 + 3 = 12, more than 10, and the checker rejects it. Sort positions by price (or sort pairs of price and position) instead.

**Wrong turn 3: an `int` total.** The prices fit in `int`, but the total of several prices does not. In C++ or Java an `int` total of 3 prices near 10^9 is about 3 · 10^9, more than 2147483647. It wraps to a negative number, and the check `total + p <= B` keeps passing, so the program takes far more gifts than the budget allows. Use `long long` in C++ and `long` in Java for `total` and `B`.

**Wrong turn 4: thinking it is a knapsack.** "Choose items under a budget" sounds like the knapsack problem, which needs dynamic programming. But here every gift has the same value, 1. When all values are equal, the cheapest-first greedy is optimal, as proved above. If gifts had different values (for example, how happy each friend would be), greedy by price would no longer be enough.

> **Note:** Before you reach for a heavy tool, check what is being maximised. "Most items under a budget" is greedy by price. "Most value under a budget" with different values is a different problem.

**C++.** Sort a vector of positions with a lambda that compares prices first, then positions: `sort(order.begin(), order.end(), [&](int x, int y){ return p[x] != p[y] ? p[x] < p[y] : x < y; })`. Keep `p`, `B` and `total` in `long long`. Build the output in 1 `string`; a test with 5 · 10^4 positions writes about 300 KB.

**Java.** Sorting an `Integer[]` with a comparator works but boxes every position. Our reference packs each gift into 1 `long`, `price * 100000 + position`, and sorts a `long[]`: the price decides the order and the position breaks ties, and both can be read back. Keep `total` and `B` as `long`. Use 1 `StringBuilder`.

**Python.** `sorted(range(n), key=lambda i: (p[i], i))` gives the positions in price order. Python integers do not overflow.

**JavaScript.** Sort an array of positions with a comparator `(x, y) => p[x] - p[y] || x - y`. The total is at most 5 · 10^13 and `B` at most 10^14, both below 2^53, so plain numbers are exact.

## Writing The Solution

Before typing, check:

- Are gifts sorted by price while keeping their original positions?
- Does the loop stop at the first gift that does not fit?
- Is the total kept in a 64-bit type?
- Is a test with 0 gifts printed as just `0`?
- Are the positions counted from 1?

[[code-tabs]]

All 5 versions sort the positions by price (ties by position), walk them while the running total stays within `B`, then print `k` followed by the chosen positions in increasing order. Each test is 1 line, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:gifts-dry-run]]

In the first test the order by price is positions 4, 1, 3, 5, 2 (prices 1, 2, 3, 5, 7). The total grows to 1, 3, 6; the gift for 5 would make 11 > 10, so the loop stops with `k = 3`. The chosen positions 4, 1, 3 are printed sorted: `3 1 3 4`. In the second test the cheapest gift, 5, already passes 4, so the loop stops at once and prints `0`. In the third test all 4 gifts fit, total 100, and the answer is `4 1 2 3 4`.

The edge cases by hand:

- `B = 0`: every price is at least 1, so `0`.
- `B` at least the sum of all prices: all `n` gifts.
- `n = 1`: 1 gift if it fits, else `0`.
- All prices equal: `k = B / p` rounded down, at most `n`.
- Total exactly `B`: allowed, the check is `>`, not `≥`.

Then a stress test against the brute force. Because many answers can be correct, we compare through the checker, not with `cmp`:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 ref.py < t.in > r.out
  python3 brute.py < t.in > b.out
  python3 checker.py t.in r.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The brute force always agreed with our count. The checker is needed because the brute force and our program often choose different gifts with the same count: in Example 4, the brute force may print gifts 1, 2 and 3 while another program prints 4, 5 and 6. Both are right. The checker tests what matters: the count is the largest possible, the positions are different and inside 1 to `n`, and the chosen prices add up to at most `B`. Out of our 12 small random tests, the "sorted positions" version was rejected on 10 and the "given order" version on 5. The `int` total only fails on tests with large prices, which is why we have a generator mode with prices near 10^9.

**Time complexity:** O(`n log n`) per test for the sort, O(sum of `n` · log `n`) in total.

**Space complexity:** O(`n`) for the prices and the order.

Interesting observations:

- **The cheapest `m` items are the cheapest way to buy `m` items.** That 1 sentence is the whole proof, and it is worth saying out loud.
- **Stopping early is part of the proof.** Once a gift does not fit, every later gift in sorted order costs at least as much.
- **Remember where things came from.** Sorting values loses positions; sort positions by value instead.
- **Count of items, not value.** Equal value per item is what makes greedy work here.

How we tested it:

- The brute force checked every subset on tiny tests.
- Lists with an expensive gift first catch "walk in the given order".
- Prices near 10^9 with budgets of a few times 10^9 catch the `int` total.
- Ties, budgets of 0 and budgets that cover everything check the edges.
- 10^4 small tests check the reset between tests.

Common mistakes:

- Taking gifts in input order.
- Printing positions of the sorted list.
- An `int` total.
- Printing nothing, or an empty line, when no gift fits, instead of `0`.
- Using `≥` instead of `>` in the check and refusing a total of exactly `B`.

Related problems in this chapter: `two-smallest-cost` (min/max with a swap proof, the same exchange idea) and `fewest-moves-to-target` (another simple greedy where the proof decides whether the obvious move is safe).

Interview follow-ups:

- **What if each friend must get a different price of gift?** Remove duplicate prices first (keep 1 gift per price), then run the same greedy: the proof still works on the remaining gifts.
- **What if there are `q` budgets for the same list?** Sort once and build prefix sums. For each budget, binary search the largest `k` with prefix sum at most `B`. Each question is O(`log n`).
- **What if Meera must spend as close to `B` as possible instead?** That is a subset-sum question, not greedy; for large `n` it needs a different method entirely.
- **What if gifts have a happiness value and we maximise total happiness?** That is the 0/1 knapsack problem: greedy by price, or by happiness per rupee, can fail, and dynamic programming is the standard tool.

**Revision card:** sort positions by price, take the cheapest while the running total stays within `B`, stop at the first that does not fit. Proof: the `m` cheapest gifts cost no more than any `m` gifts, so no set larger than greedy fits. O(`n log n`). Traps: input order (fits the samples), printing sorted positions, an `int` total, treating it as a knapsack.

**Name the greedy choice, prove in 1 sentence that it never loses, and keep track of where every item came from.**
