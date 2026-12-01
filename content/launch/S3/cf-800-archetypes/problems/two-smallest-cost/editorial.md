## Problem

**There are `t` test cases. In each, `n` items are on sale: item `i` costs `a_i` rupees and is sold at stall `c_i`. Buy exactly 2 different items that come from 2 different stalls, paying as little as possible. Print that smallest total, or `-1` if no such pair exists.**

```
Input:
3
5
8 2 6 3 9
1 1 2 1 3
2
6 6
2 2
2
10 1
1 2

Output:
8
-1
11
```

In the first test the 2 cheapest items cost 2 and 3, but both are from stall 1, so that pair breaks the rule. The best allowed pair is the item for 2 (stall 1) with the item for 6 (stall 2): total 8. In the second test both items are from stall 2, so no pair is allowed and the answer is `-1`. In the third test the only pair is allowed: 10 + 1 = 11.

## Understand The Problem

The story: a school trip from Nagpur stops at a food street. Teacher Farida says every student buys exactly 2 snacks, and the 2 snacks must come from 2 different stalls, so that more stall owners earn something. Ravi wants to spend as little as possible. Without the story: from a list of (price, stall) pairs, pick 2 entries with different stalls and the smallest sum of prices.

This is a **min/max** problem, the second archetype of this chapter. In a min/max problem the answer is built from the smallest or largest values, and the work is to find out exactly which ones.

The words that decide the problem:

- **"Exactly 2 different items".** Item `i` and item `j` must have `i ≠ j`. 2 items may have the same price; they are still different items.
- **"From 2 different stalls".** We need `c_i ≠ c_j`. This 1 rule is the whole difficulty. Without it the answer would be the 2 smallest prices.
- **"Or `-1`".** If every item comes from the same stall, no pair is allowed. This also happens when `n = 1`.
- **`a_i ≤ 2 · 10^9`.** Each price fits in a 32-bit `int`, which holds up to 2147483647. The sum of 2 prices can reach 4 · 10^9, which does not fit.

> **Note:** A value that fits in `int` does not mean a sum of 2 such values fits. Look at the largest answer, not the largest input. Here it is 4 · 10^9, so the total needs `long long` in C++ and `long` in Java.

The shape of the solution:

```
read t -> for each test: read n, the prices, the stalls -> cheapest allowed pair or -1 -> print 1 number
```

## Coming Up With The Solution

**The first question to ask** in a min/max problem: *which items can the best answer use?* If we can prove that some best answer always contains the cheapest item, the search shrinks from all pairs to 1 loop. So let us test that idea on small cases before we trust it.

**Example 1:** prices `8 2 6 3 9`, stalls `1 1 2 1 3` → 8.

**Why this example?** It is the trap. The 2 cheapest prices are 2 and 3, and both are from stall 1. The cheapest item (price 2, stall 1) needs a partner from another stall. Stall 2 sells an item for 6 and stall 3 one for 9, so the partner is 6 and the answer is 8. Notice that the cheapest item is still in the answer. Only its partner changed.

**Example 2:** prices `6 6`, stalls `2 2` → `-1`.

**Why this example?** Every item is from 1 stall. There is a pair of items, but no pair of stalls. The answer `-1` is not about `n` being small; it is about the stalls.

**Example 3:** prices `3 3 1 1`, stalls `2 2 2 4` → 2.

**Why this example?** It has ties. The 2 items of price 1 are different items from different stalls (2 and 4), so they make a legal pair with total 2. Equal prices do not mean the same item.

**Example 4:** prices `1 2 3 50`, stalls `3 3 3 4` → 51.

**Why this example?** Here the 3 cheapest items all share stall 3. The only items outside stall 3 cost 50. The answer must use the item for 50, together with the cheapest item from stall 3, which costs 1.

Before guessing, list every pair of Example 1 by hand. The items are (8, stall 1), (2, stall 1), (6, stall 2), (3, stall 1) and (9, stall 3). Items 1, 2 and 4 share stall 1, so the 3 pairs among them are banned. The other 7 pairs are allowed:

| Items | Prices | Total |
|---|---|---|
| 1 and 3 | 8 + 6 | 14 |
| 1 and 5 | 8 + 9 | 17 |
| 2 and 3 | 2 + 6 | 8 |
| 2 and 5 | 2 + 9 | 11 |
| 3 and 4 | 6 + 3 | 9 |
| 3 and 5 | 6 + 9 | 15 |
| 4 and 5 | 3 + 9 | 12 |

The smallest total is 8, from items 2 and 3. Item 2 is the cheapest item of the whole test. The second best, 9, uses item 4, the second cheapest. So the cheap items matter most, but the stall rule decides which partner they get.

Let us look at what these cases say. In every example with an answer, the cheapest item was part of the best pair. Its partner was "the cheapest item from a different stall". That is our guess:

**Guess.** Let `m` be a cheapest item. The answer is `a_m` plus the cheapest price among items whose stall is not `c_m`. If no item has a stall different from `c_m`, the answer is `-1`.

The chapter's warning is that a pattern that fits 4 examples is not yet a solution. So we prove it.

**Proof.** Take any allowed pair `(x, y)`, so `c_x ≠ c_y`. We show that some pair that uses `m` costs no more.

- If `m` is `x` or `y`, there is nothing to do.
- Otherwise `m` is a third item. The stalls `c_x` and `c_y` are different, so `c_m` cannot be equal to both of them. Say `c_m ≠ c_y` (the other case is the same with `x` and `y` swapped). Then `(m, y)` is an allowed pair: different items and different stalls. Its cost is `a_m + a_y ≤ a_x + a_y`, because `a_m` is the smallest price of all.

So for every allowed pair there is an allowed pair with `m` that is at least as cheap. The best pair with `m` uses the cheapest partner from a stall other than `c_m`. That is exactly the guess.

The `-1` part needs 1 more line. If every item is from stall `c_m`, then all items share 1 stall and no pair is allowed. If some item is from another stall, it forms an allowed pair with `m`. So "no partner for `m`" is the same as "no allowed pair at all".

What about ties for the cheapest item? The proof never used that `m` is unique, only that `a_m` is the smallest price. So any cheapest item works as `m`. In Example 3 we may pick the item of price 1 from stall 2 or the 1 from stall 4; both give 2.

> **Note:** The proof is a swap: take any answer and replace 1 of its items by the cheapest item without making it worse. This "exchange argument" is the standard proof in min/max and greedy problems. When your guess says "the smallest is always used", look for the swap.

### Brute force

Try every pair `i < j`. Skip it when `c_i = c_j`. Keep the smallest `a_i + a_j`. If no pair was kept, print `-1`.

```
best = none
for i = 0 .. n-1:
    for j = i+1 .. n-1:
        if c[i] != c[j] and (best is none or a[i] + a[j] < best):
            best = a[i] + a[j]
print best, or -1 if best is none
```

This is plainly correct: it looks at every allowed pair. It costs about `n^2 / 2` steps. With `n = 5 · 10^4` that is 1.25 · 10^9 checks: several seconds in C++ and minutes in Python. We keep it only as a checker for small tests.

### Optimal

The proof gives a 2-pass method:

```
m = 0
for i = 1 .. n-1:
    if a[i] < a[m]: m = i
best = -1
for i = 0 .. n-1:
    if c[i] != c[m] and (best == -1 or a[i] < best): best = a[i]
print -1 if best == -1, else a[m] + best
```

The first pass finds a cheapest item. The second pass looks at every item from another stall and keeps the cheapest price. Each pass is O(`n`), so a test costs O(`n`) and the whole input O(sum of `n`).

On Example 1: the first pass finds `m` = item 2 (price 2, stall 1). The second pass skips items 1, 2 and 4 (stall 1), sees 6 (stall 2) and 9 (stall 3), and keeps 6. The answer is 2 + 6 = 8.

On Example 4: `m` = item 1 (price 1, stall 3). The only item from another stall is 50. The answer is 51.

**Another correct way.** For each stall, find its cheapest item. An allowed pair uses 2 different stalls, and from each stall it should take that stall's cheapest item. So the answer is the sum of the 2 smallest stall minimums, or `-1` if there is only 1 stall. This is also O(`n`) with an array of size `n` (stall numbers are at most `n`). Both methods give the same number; the first 1 needs no extra array.

**Wrong turn 1: the 2 smallest prices.** The fastest idea is "sort the prices and add the first 2". It ignores the stalls completely. **But this gives the wrong answer!** On Example 1 it prints 2 + 3 = 5, but those 2 items are both from stall 1. It also never prints `-1`: on Example 2 it prints 12. Any test where the 2 cheapest items share a stall breaks it.

**Wrong turn 2: swap in the third cheapest.** A smarter-looking fix: "sort by price. If the 2 cheapest share a stall, use the cheapest and the third cheapest instead." It passes all 3 tests of sample 1 and both tests of sample 2. It looks like a pattern that fits. But nothing says the third cheapest item is from a different stall. On Example 4 (`1 2 3 50`, stalls `3 3 3 4`) it prints 1 + 3 = 4, a pair from stall 3 again, instead of 51. The fix guesses where the partner is instead of searching for it. Our proof says the partner is "the cheapest item from another stall", and that item can be anywhere in the sorted order.

**Wrong turn 3: the right idea with `int`.** In C++ or Java, storing prices in `int` is fine, but `a[m] + best` is computed in `int` too. 2 prices of 1999999000 add up to 3999998000, which is more than 2147483647. The sum wraps around and becomes a negative number. The program prints something like -294969296.

**Wrong turn 4: forgetting `-1`.** If `best` starts at a huge value like `LLONG_MAX` and you never check it, an all-one-stall test prints a garbage number. Starting with `-1` (or any "not found" mark) and testing it before printing avoids this.

> **Note:** Samples are chosen to explain the statement, not to catch your bugs. Wrong turn 2 passes every sample here. Before you trust a pattern, try to break it: make the third cheapest item come from the same stall too.

**C++.** Read prices into `long long` (or read into `int` and cast before adding). Use `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`. Collect the answers in 1 `string` and print it once at the end. Declare `m` and `best` inside the test loop, so every test starts fresh.

**Java.** Use a fast reader: `BufferedReader` with `StringTokenizer`, or a small byte reader as in our reference. Store prices in `long[]`, or at least compute `(long) a[m] + best`. A `StringBuilder` collects the output. Never use `Scanner` for 5 · 10^4 numbers per test file; it is many times slower.

**Python and JavaScript.** Python integers never overflow. In JavaScript every number is a double, exact up to 2^53, and our largest sum is 4 · 10^9, so plain numbers are fine here.

## Writing The Solution

Before typing, check:

- Is `m` a cheapest item, found with `<` over all items?
- Does the second loop skip items from stall `c[m]`, including `m` itself?
- Is the sum computed in a 64-bit type?
- Is `-1` printed when no item has a different stall, including `n = 1`?
- Are `m` and `best` reset for every test?

[[code-tabs]]

All 5 versions follow the same 2 passes. The first pass keeps the index `m` of the cheapest price. The second pass keeps `best`, the cheapest price from a stall other than `c[m]`. Then each test adds 1 line, `-1` or `a[m] + best`, and the output is printed once.

## Testing / Reflection

Let's watch the Python version on sample 1.

[[visual:pair-dry-run]]

In the first test the cheapest item changes once, to item 2 with price 2 from stall 1. The second pass skips the stall 1 items and keeps 6 from stall 2; the item for 9 from stall 3 is not cheaper. The answer is 2 + 6 = 8. In the second test both items are from stall 2, so `best` stays `-1` and the program prints `-1`. In the third test the cheapest item is item 2 (price 1, stall 2), its partner is item 1 (price 10, stall 1), and the answer is 11.

The edge cases by hand:

- `n = 1`: the second loop finds only `m` itself, which has the same stall. Answer `-1`.
- All items from 1 stall: `-1`.
- 2 items with the same price from different stalls: the answer is twice that price.
- The 3 cheapest items in 1 stall: the partner comes from deeper in the list.
- Every price 2 · 10^9 and 2 stalls: the answer 4 · 10^9 needs 64 bits.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests use prices from 1 to 10 and at most 3 stalls, so ties and shared stalls happen often. Our solution agreed with the brute force on every seed. The "2 smallest" version failed on 11 of our 12 small random tests, and the "third cheapest" version on 9 of them.

Why so few stalls in the small tests? With 8 items and 8 different stalls, almost every pair is allowed, and the 2 cheapest items almost never share a stall. Then the wrong programs look correct. With at most 3 stalls, shared stalls are the normal case, and the bugs show up quickly. A stress test is only as strong as the cases its generator makes.

**Time complexity:** O(`n`) per test, O(sum of `n`) in total: 2 passes over the items.

**Space complexity:** O(`n`) for the prices and stalls.

Interesting observations:

- **The cheapest item is always usable.** The exchange argument proves it: any allowed pair can trade 1 of its items for the cheapest item without costing more.
- **Patch-style fixes are guesses.** "Take the third cheapest" fixes 1 failing case and creates another. A proof tells you exactly where the partner is.
- **The answer type is set by the answer, not the input.** Prices fit in 32 bits, their sum does not.

How we tested it:

- The brute force checked tiny tests with few stalls and many ties.
- Tests where the 3 cheapest items share a stall catch the "third cheapest" patch.
- Tests with only 1 stall, and tests with `n = 1`, check `-1`.
- Prices near 2 · 10^9 catch the `int` total.
- Thousands of short tests check that `m` and `best` are reset.

Common mistakes:

- Adding the 2 smallest prices without looking at the stalls.
- Fixing only the third cheapest item instead of searching all other stalls.
- An `int` sum in C++ or Java.
- Printing a sentinel like `LLONG_MAX` instead of `-1`.
- Treating 2 items with the same price as the same item.

Related problems in this chapter: `min-max-gap-fix` (another min/max problem where the answer is built from the extremes) and `sort-and-pair-heights` (sorting first and then pairing, with a proof that the order is right).

Interview follow-ups:

- **What if you must buy 3 items from 3 different stalls?** Take every stall's cheapest item and add the 3 smallest stall minimums. The same swap argument shows each stall should give its cheapest item.
- **What if you must also print which 2 items?** Keep the index of `best` as well as its value, and print `m + 1` and that index.
- **What if the 2 items must come from the same stall instead?** For each stall, add its 2 cheapest items, and take the smallest such total. Now the cheapest item is not always in the answer: its stall may have only 1 item.
- **What if there are `q` questions, each removing 1 stall?** Keep the 3 smallest stall minimums; removing 1 stall leaves at least 2 of them, which is enough for the answer.

**Revision card:** a cheapest item `m` is always in some best pair (swap argument). Its partner is the cheapest item from any stall other than `c[m]`; if there is none, print `-1`. O(`n`). Traps: ignoring stalls, patching with the third cheapest, an `int` sum.

**Find the item that is always safe to use, prove it with a swap, and then search for its partner instead of guessing where it is.**
