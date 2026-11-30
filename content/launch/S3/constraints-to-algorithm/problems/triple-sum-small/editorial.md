## Problem

**A shelf has `n` items with prices `a_1, …, a_n`. Count the ways to choose 3 different items i < j < k whose prices add up to exactly `T`.**

```
Input:
5 10
2 3 5 4 1

Output:
2
```

The shelf holds items with prices 2, 3, 5, 4 and 1, and the customer wants a hamper of 10 rupees. The items 2, 3 and 5 cost 10 together. So do the items 5, 4 and 1. No other choice of 3 items costs 10, so the answer is 2.

## Understand The Problem

Let's not jump to a solution. This chapter is about reading the limits before writing code, so let's do exactly that.

> **Note:** In an interview, say the limits out loud before you say any idea. "n is at most 300" is a big clue. It tells the interviewer you know which methods are allowed before you pick one.

Break the statement into parts:

- **3 different items.** A hamper uses 3 positions of the shelf. One item can't go into the same hamper twice.
- **i < j < k.** We name the positions from left to right. So the hamper {1, 2, 3} is the same hamper as {3, 1, 2}. We count each set of 3 positions once.
- **Same price, different items.** Two items can both cost 4 rupees. They are still 2 items. A hamper with the first one and a hamper with the second one are 2 different hampers.
- **Exactly T.** Not at most T. The total must be equal to T.

The shape of the solution, before we know it:

```
count_hampers(a, T) -> number of (i, j, k) with i < j < k and a[i] + a[j] + a[k] == T
```

### Questions about the input

- How many items? **From 3 to 300.** So there is always at least 1 possible hamper.
- How big is a price? **From 0 to 1000.** A price of 0 is a free sample, and it is a real item.
- How big is T? **From 0 to 3000.** The largest total of 3 items is 1000 + 1000 + 1000 = 3000, so T never asks for more than that.
- Can prices repeat? **Yes.** This matters a lot, as we will see.

### Questions about the output

- What if no hamper works? **Print 0.**
- How big can the answer get? The number of ways to choose 3 items out of 300 is C(300, 3) = 300 · 299 · 298 / 6 = 4,455,100. This happens when every price is 0 and T = 0. That fits easily in a 32-bit `int`, which goes up to about 2.1 · 10^9. The reference code still uses `long long` and `long` for the count, which costs nothing.

## Coming Up With The Solution

Let's try a few shelves by hand.

**Example 1:** prices `2 3 5 4 1`, T = 10 → answer 2.

**Why this example?** It is the sample. There are only C(5, 3) = 10 ways to pick 3 items, so we can list all of them and check our method against the list.

**Example 2:** prices `2 2 2 2`, T = 6 → answer 4.

**Why this example?** Every price is the same. Any 3 items cost 6. There are 4 ways to leave 1 item out, so there are 4 hampers. A method that thinks "the prices 2, 2, 2 make 1 hamper" gets 1 instead of 4.

**Example 3:** prices `1 2 3 4 4`, T = 6 → answer 1.

**Why this example?** Only 1 + 2 + 3 works. But 1 + 1 + 4 and 2 + 2 + 2 also add up to 6. They use one item twice, so they are not real hampers. A careless loop counts them.

**Example 4:** prices `0 0 0 0 0`, T = 0 → answer C(5, 3) = 10.

**Why this example?** It is the case with the most hampers. At n = 300 it gives the largest answer, 4,455,100.

Observations:

- The answer depends on **positions**, not on the list of different prices.
- Each hamper must be counted **once**, not once per order.
- An item must not be **reused** inside one hamper.

### Brute force

The plain idea: try every set of 3 positions and check its total.

```
count = 0
for i from 0 to n - 1:
    for j from i + 1 to n - 1:
        for k from j + 1 to n - 1:
            if a[i] + a[j] + a[k] == T:
                count = count + 1
print count
```

Look at where each loop starts. `j` starts at `i + 1` and `k` starts at `j + 1`. So we always have i < j < k. Each set of 3 positions shows up exactly once, in increasing order. No item is used twice. Both traps are closed by these 2 starting points.

Now the question of this chapter: is it fast enough? Let's count the steps.

The innermost line runs once for every triple i < j < k. That is C(n, 3) = n · (n − 1) · (n − 2) / 6 times. For n = 300 that is 4,455,100, about 4.5 · 10^6. A rough rule from the lesson: a computer does about 10^8 simple steps in 1 second. 4.5 · 10^6 is about 1/20 of that.

Look at the table from the lesson: "n up to 500 → O(n^3) is fine". Our n is 300, inside that row. So the brute force is not just a check. **It is a correct, accepted solution.** On our machine the C++ version takes a few milliseconds, and even the Python version takes about half a second.

Why does the table stop at 500 for O(n^3), and not at 1000? At n = 1000 the 3 loops would run C(1000, 3), about 1.7 · 10^8 times. That is already above 10^8, and each check costs a few machine steps: 2 additions, a comparison and a jump. So n = 500, with about 2.1 · 10^7 checks, is a safe edge, and n = 300 is far inside it. The `/ 6` also helps us. A loop with i < j < k does only 1/6 of the n^3 work, because it skips the other 5 orders of every triple. The table counts n^3 to stay safe, so the real work is even smaller than the table promises.

> **Note:** "Brute force" does not mean "too slow". It means "tries everything". When the limits are small, trying everything is the right answer, and a fancy method only adds bugs.

Now 2 tempting wrong turns, both about where the loops start.

**Wrong turn 1: let every loop go over the whole shelf.** You may write `for i, for j, for k` from 0 to n − 1 and then check `i != j && j != k && i != k`. This does avoid reusing an item. **But this gives the wrong answer!** The hamper {0, 1, 2} now appears as (0, 1, 2), (0, 2, 1), (1, 0, 2), (1, 2, 0), (2, 0, 1) and (2, 1, 0). That is 3! = 6 orders. On Example 1 it prints 12 instead of 2. You could divide by 6 at the end, and that would be correct. But it is 6 times slower and easy to forget. Starting each loop after the previous one is cleaner.

**Wrong turn 2: start each loop at the same position as the loop outside it.** You may write `j` from `i` and `k` from `j`. Each order is now counted once, but an item can be used twice or 3 times. On Example 3 the loop finds (0, 0, 3), which is 1 + 1 + 4, and (0, 0, 4), which is 1 + 1 + 4 with the other item of price 4, and (1, 1, 1), which is 2 + 2 + 2. It prints 4 instead of 1.

Let's check that claim. With j starting at i, the pairs with i = j are allowed, and with k starting at j, the pairs with j = k are allowed. The real hamper (0, 1, 2) is still found. The 3 fake ones are added on top. So 1 + 3 = 4. The test with many repeated prices catches this bug quickly.

### Optimal

The brute force already passes. So why look further? 2 reasons. First, a faster method is good practice for the follow-up "what if n is 5000?". Second, it shows a trick we will use again and again: **fix some of the choices and count the rest with a table.**

Fix the middle item j and the last item k. Then the first item i must satisfy:

```
a[i] = T - a[j] - a[k]
```

Call that value `need`. We don't need to loop over i. We only need to know **how many items before position j cost exactly `need`**.

Prices are between 0 and 1000. So we can keep an array `cnt` of 1001 numbers, where `cnt[p]` is the number of items seen so far with price p. We fill it as j moves to the right:

```
cnt = 1001 zeros
total = 0
for j from 0 to n - 1:
    for k from j + 1 to n - 1:
        need = T - a[j] - a[k]
        if 0 <= need <= 1000:
            total = total + cnt[need]
    cnt[a[j]] = cnt[a[j]] + 1
```

Why is `cnt[a[j]]` increased **after** the k loop, not before? Because while we look at pairs (j, k), the array must hold only the items at positions 0 to j − 1. Those are exactly the positions that can be i, since i < j. If we added a[j] first, the item j could pair with itself as the first item. That is wrong turn 2 again.

Why does every hamper get counted exactly once? Take a hamper i < j < k. It is counted when the outer loop is at j and the inner loop is at k. At that moment, item i is already in `cnt` because i < j, and items j and k are not. It can't be counted at any other (j, k), because the middle and last items of a hamper are fixed once we sort its positions. So each hamper adds exactly 1.

Let's run it on Example 3: prices `1 2 3 4 4`, T = 6.

```
j = 0 (price 1): cnt is empty. Pairs (0,1),(0,2),(0,3),(0,4) add 0. Then cnt[1] = 1.
j = 1 (price 2): pair (1,2): need = 6 - 2 - 3 = 1, cnt[1] = 1, total = 1.
                 pair (1,3): need = 6 - 2 - 4 = 0, cnt[0] = 0.
                 pair (1,4): need = 0, cnt[0] = 0. Then cnt[2] = 1.
j = 2 (price 3): pairs (2,3),(2,4): need = -1, skipped. Then cnt[3] = 1.
j = 3 (price 4): pair (3,4): need = -2, skipped. Then cnt[4] = 1.
j = 4: no k. Then cnt[4] = 2.
answer: 1
```

The fake hamper 2 + 2 + 2 never shows up. When j = 1 is the middle item with price 2, the item at position 1 is not yet in `cnt`. So it can't also be the first item.

**The range check is not optional.** `need` can be negative: in Example 3 it was −1 and −2. It can also be above 1000: with T = 3000 and 2 cheap items, `need` is close to 3000. In C++ and Java, reading `cnt[-1]` or `cnt[2999]` reads outside the array. Java throws an exception. C++ reads some random memory and gives a wrong answer, or crashes. Python is sneakier: `cnt[-1]` is legal and reads the last slot, `cnt[1000]`. So a missing check gives a quiet wrong answer there, and an `IndexError` only when `need` passes 1000.

> **Note:** Every time you use a value as an array index, ask "what is the smallest and the largest this value can be?" Here `need` goes from 0 − 1000 − 1000 = −2000 up to 3000 − 0 − 0 = 3000, but the array only covers 0 to 1000.

How many steps now? The 2 loops visit every pair j < k once. That is n · (n − 1) / 2 = 44,850 pairs for n = 300. Each pair costs a subtraction, a check and an array read. So the method is O(n^2) time and O(1001) extra memory, which is O(1) because 1001 does not grow with n.

Compare the 2 methods at a few sizes:

```
n        n^3 / 6          n^2 / 2       verdict for 3 loops
300      4.5 * 10^6       4.5 * 10^4    fine
500      2.1 * 10^7       1.25 * 10^5   fine
2000     1.3 * 10^9       2 * 10^6      too slow
5000     2.1 * 10^10      1.25 * 10^7   far too slow
```

At this problem's limits both are fine. The table shows why the setter picked 300: it is the size where the plain idea passes, so the problem tests whether you can **read** the limits, not whether you know a trick.

**Is overflow a risk?** The largest total of 3 prices is 3000, and the largest answer is 4,455,100. Both fit in `int`. The count array holds at most 300 per slot. So `int` is enough everywhere. The reference uses `long long` in C++ and `long` in Java for the count anyway. That is a cheap habit: if a follow-up raises n to 5000, the answer can reach C(5000, 3), about 2.1 · 10^10, which does not fit in `int`.

## Writing The Solution

The code is short. Sanity checks first:

- Does the k loop start at **j + 1**, so that k > j?
- Is `cnt[a[j]]` increased **after** the k loop, so that only positions before j are in the array?
- Is `need` checked to be **between 0 and 1000** before it is used as an index?
- Is the input read in a simple, safe way? There are only 302 numbers. Even `cin` without tricks would be fast. The reference still turns off sync in C++, and reads bytes by hand in Java, as a habit.

[[code-tabs]]

The C++ and Java code is the same line by line. In C++ the count array is a `vector<long long>` of size 1001, and in Java a `long[]`; both start filled with zeros. In Python, `[0] * 1001` does the same. JavaScript uses plain `Number`, because the answer is far below 2^53.

> **Note:** If you are unsure of the faster method, submit the 3 loops first. At n = 300 they pass, and an accepted simple answer is worth more than a half-finished clever one.

## Testing / Reflection

Let's run the code on prices 1, 2, 3, 3 with T = 6 and watch `need` and `total` for each pair.

[[visual:hamper-dry-run]]

When j = 0 the array is empty, so the 3 pairs with the first item as the middle add nothing. Then the price 1 goes into `cnt`. When j = 1 (price 2), the pairs (1, 2) and (1, 3) both need 6 − 2 − 3 = 1, and `cnt[1]` is 1 each time. So the total becomes 2. The pair (2, 3) needs 0, and no earlier item is free, so nothing more is added. The 2 hampers are 1 + 2 + 3, once with each item of price 3.

**Time complexity:** O(n^2), about 45,000 pairs for n = 300. The 3 loops are O(n^3), about 4.5 · 10^6 checks, and they pass too.

**Space complexity:** O(1) besides the input: 1 array of 1001 counts.

Interesting observations:

- **The limit decided the method.** n ≤ 300 puts the problem in the O(n^3) row of the table. Seeing that saves time you would spend looking for something clever.
- **Loop starting points carry the logic.** `j = i + 1` and `k = j + 1` encode both "different items" and "count each set once".
- **Fix some, count the rest.** Fixing 2 of the 3 items and looking up the third in a table turned O(n^3) into O(n^2).

How we tested it:

- The brute force checked every small shelf, including shelves where every price is the same.
- Shelves with only 4 different prices, used again and again, catch the loops that start at i or j instead of i + 1 or j + 1.
- Tests with T near 3000 and many cheap items make `need` pass 1000, which crashes a missing range check.
- An all-zero shelf with n = 300 gives the largest answer, 4,455,100.

Common mistakes:

- Counting each hamper 6 times, once per order.
- Using one item twice, by starting a loop at i or j.
- Adding a[j] to the count array before its pairs are checked.
- Using `need` as an index without checking 0 ≤ need ≤ 1000.

Related problems in this chapter: `pair-sum-target-exists` (the same "look up what is missing" idea with 2 items) and `count-inversions-small` (another pair count where n ≤ 3000 lets O(n^2) pass).

Interview follow-ups:

- **What if n is 5000?** The 3 loops need about 2.1 · 10^10 checks: far too slow. The count-array method needs about 1.25 · 10^7 steps: fine. Also switch the count to a 64-bit type, as shown above.
- **What if prices go up to 10^9?** The count array would need 10^9 slots. Use a hash map from price to count instead, or sort the prices and count with 2 pointers for each fixed i. Both stay around O(n^2).
- **What if we only need to know whether a hamper exists?** Stop at the first `cnt[need] > 0` and print YES. The worst case is still O(n^2).
- **What about 4 items per hamper?** Fix the last 2 positions j < k and keep a table of the totals of pairs whose items both come before j. That is the same idea one level up, and it runs in O(n^2) time with a table of pair totals.

**Revision card:** n ≤ 300 allows O(n^3): 4.5 · 10^6 checks. Start j at i + 1 and k at j + 1. Faster: fix j and k, look up T − a_j − a_k in a count array of earlier prices, after a range check.

**Read n first. When n is small, the simple loops are not a weakness: they are the answer.**
