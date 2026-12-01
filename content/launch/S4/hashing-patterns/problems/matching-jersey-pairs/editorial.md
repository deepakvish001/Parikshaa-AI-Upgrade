## Problem

**Given `n` jersey numbers `a[1..n]`, count the pairs of positions `i < j` with `a[i] = a[j]`. The count can pass 2^31, so print it as a 64-bit number.**

```
Input:
8
7 3 7 9 3 7 5 7

Output:
7
```

Number 7 is worn by 4 students, at positions 1, 3, 6 and 8. Any 2 of them clash: that is 6 pairs. Number 3 is worn by 2 students, at positions 2 and 5: 1 pair. Numbers 9 and 5 are worn once and clash with nobody. In all, `6 + 1 = 7` pairs.

## Understand The Problem

Let's not jump to code. Let's first be sure what a "pair" is, because pair counting is where double counting hides.

The story: on sports day the jerseys came out of mixed boxes, and some numbers were printed more than once. The scorer cannot tell 2 students with the same number apart, so the PT teacher wants to know **how many pairs of students clash**. Each clash needs a manual check.

Let's break the statement into the parts that matter:

- **A pair is 2 different students**, positions `i < j`. A student never clashes with themself.
- **The pair `(i, j)` and the pair `(j, i)` are the same pair.** `i < j` means we count it once.
- **Clash means equal numbers**, `a[i] = a[j]`. Nothing else matters: not where they stand, not how far apart.
- **We print 1 number**, the count of such pairs.

A quick self-check on a tiny group. If 3 students wear number 4, which pairs clash? Students 1 and 2, 1 and 3, 2 and 3: **3 pairs**, not 6 (that would count each pair in both orders), and not 9 (that would also pair each student with themself). Keep these 3 numbers in mind: 3 is right, 6 and 9 are the 2 classic mistakes.

The shape of the solution, before we know it:

```
read the numbers -> for each number, how many students wear it -> turn those group sizes into a pair count -> print
```

> **Note:** For any "count pairs" problem, work out the answer for 1 group of 3 equal values by hand first. The answers 3, 6 and 9 tell you at once whether a formula is right, counts each pair twice, or lets an item pair with itself.

### Questions about the input

- How many students? **From 1 to 2 · 10^5.** With 1 student there is no pair.
- How big is a jersey number? **From 1 to 10^9.** Too large for an array indexed by the number, so we need a map (or sorting).
- Are the numbers sorted? **No.** Equal numbers can be anywhere.

### Questions about the output

- Can the answer be 0? **Yes,** when all numbers are different.
- How large can it get? **When all `n` numbers are equal, every pair clashes: `n · (n - 1) / 2`.** For `n = 2 · 10^5` that is 19999900000, about `2 · 10^10`. The largest 32-bit `int` is 2147483647, about `2.1 · 10^9`. So the count **must be 64-bit**: `long long` in C++, `long` in Java. Already at `n = 65537` equal numbers the count passes 2^31.
- Can several answers be right? **No,** it is a count.

Short questions, but they decided 2 things: a map, because the numbers are big, and a 64-bit counter, because the answer is big.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** `7 3 7 9 3 7 5 7` → 7.

**Why this example?** It has a big group (4 sevens), a small group (2 threes) and 2 singles. It shows that the answer is a sum over groups, and that singles add nothing.

**Example 2:** `12 4 8 15 23` → 0.

**Why this example?** All numbers are different. No pair clashes, and the answer is 0, not "nothing". A formula must give 0 for groups of size 1.

**Example 3:** `10 10 10 10 10` → 10.

**Why this example?** Everybody clashes with everybody. 5 students give `5 · 4 / 2 = 10` pairs. This is the worst case in small: with `n = 2 · 10^5` it becomes the 64-bit answer.

Let's start from index 0 on Example 1 and check every pair the plain way. Position 1 (7) against positions 2 to 8: equal at 3, 6 and 8, so 3 pairs. Position 2 (3) against 3 to 8: equal at 5, 1 pair. Position 3 (7) against 4 to 8: equal at 6 and 8, 2 pairs. Position 4 (9): none. Position 5 (3): none after it. Position 6 (7): equal at 8, 1 pair. Positions 7 and 8: none. Total `3 + 1 + 2 + 1 = 7`.

That is the brute force: 2 nested loops, compare, count.

Observations:

- **Only the size of each group matters.** Positions do not change the answer. If a number is worn by `f` students, it gives the same number of pairs wherever they stand.
- **A group of `f` students gives `f · (f - 1) / 2` pairs.** Each of the `f` students can pair with `f - 1` others, which counts every pair twice, once from each end; so we divide by 2.
- **Groups do not interact.** A 7 never clashes with a 3, so the total is a plain sum over the groups.
- **So the task becomes: count how often each number appears.** That is a frequency map, built in 1 pass.

### Brute force

```
pairs = 0
for i = 1 to n:
    for j = i + 1 to n:
        if a[i] == a[j]: pairs = pairs + 1
print pairs
```

Clearly correct, and it is our `brute.py`. The inner loop starts at `i + 1`, so every pair is seen once and nobody is paired with themself. But it always looks at all `n · (n - 1) / 2` pairs, whatever the numbers are. For `n = 2 · 10^5` that is about **2 · 10^10 comparisons**. The limit is 1 second for C++, which is roughly 10^8 to 10^9 simple steps. Too slow by far.

### Optimal

The observations give 2 ways to finish, both O(n) with a hash map.

**Way 1: frequencies, then the formula.** Build `freq[x]` = how many students wear `x`. Then add `f · (f - 1) / 2` for every `f` in the map.

**Way 2: count first, then add.** Walk the students in order with a map `cnt[x]` = how many **earlier** students wear `x`. When student `j` with number `x` arrives, they clash with exactly `cnt[x]` earlier students, so add `cnt[x]` to the answer. Then add 1 to `cnt[x]`, because student `j` is now an earlier student for everyone after them.

Both give the same total, because a group of `f` students adds `0 + 1 + 2 + ... + (f - 1)` in Way 2, and that sum is exactly `f · (f - 1) / 2`. Way 2 is the one from the lesson, and it is the one that generalises: in the next problems of this chapter we will not count equal numbers but numbers that fit some partner, and "count the partners seen so far, then add yourself" works there unchanged.

Let's walk Example 1 with Way 2. Positions are 1-based.

- Position 1, number 7: `cnt[7] = 0`, add 0. Now `cnt[7] = 1`. Pairs 0.
- Position 2, number 3: `cnt[3] = 0`, add 0. Now `cnt[3] = 1`. Pairs 0.
- Position 3, number 7: `cnt[7] = 1`, add 1. Now `cnt[7] = 2`. Pairs 1.
- Position 4, number 9: `cnt[9] = 0`, add 0. Now `cnt[9] = 1`. Pairs 1.
- Position 5, number 3: `cnt[3] = 1`, add 1. Now `cnt[3] = 2`. Pairs 2.
- Position 6, number 7: `cnt[7] = 2`, add 2. Now `cnt[7] = 3`. Pairs 4.
- Position 7, number 5: `cnt[5] = 0`, add 0. Pairs 4.
- Position 8, number 7: `cnt[7] = 3`, add 3. Now `cnt[7] = 4`. Pairs 7.

We print 7. Check it with Way 1: `freq` is `{7: 4, 3: 2, 9: 1, 5: 1}`, and `4 · 3 / 2 + 2 · 1 / 2 + 0 + 0 = 6 + 1 = 7`. Same answer.

**Why is it correct?** Look at any clashing pair `i < j`. When the walk reaches `j`, student `i` has already been counted in `cnt[a[j]]`, so the pair is added at step `j`, once. It is not added at step `i`, because `j` was not seen yet. And no student is counted against themself, because `cnt` is read before it is increased. So every clashing pair is counted exactly once, and nothing else is counted.

A picture helps here. Think of the students walking into the hall one by one. Each newcomer shakes hands with everyone already inside who wears the same number. The first 7 shakes no hands, the second shakes 1, the third 2, the fourth 3. Every handshake is 1 pair, and it is made exactly once: by the later of the 2 students, at the moment they walk in. That is all `cnt[x]` does. It is the number of people already in the hall with your number, and you join the hall only after shaking their hands. On Example 3 the walk adds 0, 1, 2, 3 and 4, which is 10, the same as `5 · 4 / 2`.

Now the tempting wrong turns.

The first is to **add, then count**: increase `cnt[x]` first, then add the new `cnt[x]`. It is only 2 lines swapped, and it looks harmless. **But this gives the wrong answer!** On Example 2, where nobody clashes, it prints 5, and on Example 1 it prints 15. Every student now also pairs with themself, so a group of `f` adds `1 + 2 + ... + f = f · (f + 1) / 2`. On our group of 3 it gives 6. Remember the self-check: if a group of 3 gives 6, you counted self-pairs. The lesson: read the count, then update it.

The second is **forgetting the division by 2** in Way 1: adding `f · (f - 1)`. That counts `(i, j)` and `(j, i)` as 2 pairs. On Example 3 it prints 20. On a group of 3 it gives 6. The lesson: "`f` students, each with `f - 1` partners" counts every pair from both ends.

The third is the **32-bit counter**. On every sample the answer is tiny, and an `int` works. With 2 · 10^5 equal numbers the true answer is 19999900000; an `int` wraps around and prints a wrong number. In Java it wraps silently; in C++ signed overflow is undefined. The lesson: when the answer is a count of pairs, estimate `n^2 / 2` before you choose the type.

> **Note:** In C++, `f * (f - 1) / 2` with `int f` overflows inside the multiplication when `f` is above about 46341, even if you store the result in a `long long`. Make `f` itself a `long long`, or cast before multiplying.

What about sorting? Sort the numbers; equal numbers then stand in runs, and a run of length `f` gives `f · (f - 1) / 2`. That is O(n log n), a little slower but with no hash map at all. It is how our C program does it, because C has no map in its library. Both are fine here.

And a count array? If the numbers were at most, say, 10^6, an array `cnt[0..10^6]` would replace the map and be faster. Here they go up to 10^9, so an array of that size does not fit in memory. That is exactly the line from the lesson: an array when the values are small and dense, a map when they are large or sparse.

**C++: count first, then add, with a 64-bit total.**

```cpp
unordered_map<long long, int> cnt;
cnt.reserve(2 * n + 1);
long long pairs = 0;
for (int j = 0; j < n; j++) {
    long long x = a[j];
    auto it = cnt.find(x);
    if (it == cnt.end()) {
        cnt[x] = 1;
    } else {
        pairs += it->second;
        it->second += 1;
    }
}
cout << pairs << "\n";
```

`find` returns an iterator, so the same lookup reads the count and updates it: 1 hash computation per student instead of 2.

**Java: the same with `HashMap`.**

```java
HashMap<Long, Integer> cnt = new HashMap<>(2 * n + 1);
long pairs = 0;
for (int j = 0; j < n; j++) {
    long x = a[j];
    Integer c = cnt.get(x);
    if (c == null) {
        cnt.put(x, 1);
    } else {
        pairs += c;
        cnt.put(x, c + 1);
    }
}
System.out.println(pairs);
```

`pairs` is a `long`, so `pairs += c` adds an `int` into 64 bits. A single count `c` is at most 2 · 10^5 and fits in an `int`; only the total needs 64 bits. `cnt.merge(x, 1, Integer::sum)` is a shorter way to write the update, after you have read the old count.

## Writing The Solution

The plan fits in 1 line: count the earlier copies, add them, then count yourself. Sanity checks:

- Is the total 64-bit?
- Do you read `cnt[x]` **before** you increase it?
- If you use the formula, is it `f · (f - 1) / 2` with `f` in 64 bits?
- Does a group of 1 add 0, and an empty answer print `0`?

[[code-tabs]]

The Python, C++, Java and JavaScript programs use the count-first walk with a hash map. The C program sorts with `qsort` and adds `f · (f - 1) / 2` for each run of equal numbers. JavaScript numbers are exact up to 2^53, about 9 · 10^15, so the largest answer, about 2 · 10^10, is safe.

## Testing / Reflection

Let's run the code on Example 1 and watch the counts grow.

[[visual:jersey-dry-run]]

New numbers just open a count of 1. Each repeat adds the number of earlier copies: 1 for the second 7, 1 for the second 3, 2 for the third 7, and 3 for the fourth 7. The total is 7.

**Time complexity:** O(n) on average. Each student costs 1 lookup and 1 update in the hash map. For `n = 2 · 10^5` that is about 4 · 10^5 map operations, against 2 · 10^10 comparisons for the brute force. The sorting version is O(n log n), about 3.6 · 10^6 comparisons.

**Space complexity:** O(n) for the map, 1 entry per distinct number.

Interesting observations:

- **Pairs of equal values depend only on group sizes.** Positions do not matter.
- **`0 + 1 + ... + (f - 1) = f · (f - 1) / 2`.** The walk and the formula are the same sum, grouped differently.
- **Count first, then add yourself.** This order is what stops self-pairs and double counting, and it carries over to every "pairs with a partner" problem.
- **A group of 3 is the perfect self-check:** 3 right, 6 double counted, 9 with self-pairs.
- **The answer grows like `n^2`, even though the input grows like `n`.** That is why a 64-bit counter is needed.

How we tested it:

- The brute force, checking every pair, checked every small test.
- Tests with all numbers equal and `n` up to 2 · 10^5 make the answer about 2 · 10^10 and catch a 32-bit counter.
- Tests with groups of size 2 and 3 catch "add, then count" and the missing division by 2.
- Tests with all numbers different check that the answer can be 0.
- Tests with numbers up to 10^9 make sure a plain array indexed by the number is not an option.

Common mistakes:

- An `int` counter, or `f * (f - 1)` with an `int f`.
- Increasing the count before reading it.
- Forgetting the division by 2.
- Comparing all pairs with 2 loops: correct, but too slow.

Related problems in this chapter: `tiffin-pair-earliest` (the first pair with a given sum, with a map of first positions), `mirror-word-pairs` (the partner of a word is its reverse, counted the same way), and `matching-domino-pairs` (the partner is found through a normalised key).

Interview follow-ups:

- **What if a pair only counts when the 2 students are at least `d` positions apart?** Walk `j` from left to right, and add `a[j - d]` to the counts only when it comes into range. Then `cnt[x]` holds only the far-enough earlier copies.
- **What if you need the number of pairs with `a[i] = a[j]` inside many ranges `[l, r]`?** That is a much harder problem; it needs an offline order of queries, which comes much later.
- **What if the numbers are small, say at most 10^6?** Replace the map with a count array. Same idea, faster in practice.
- **What if you need the triples `i < j < k` with equal numbers?** A group of `f` gives `f · (f - 1) · (f - 2) / 6`. In the walk, keep a second count of pairs per number.

**Revision card:** `cnt[x]` = earlier copies of `x`; for each `x`: `pairs += cnt[x]`, then `cnt[x] += 1`. Or `freq`, then sum `f · (f - 1) / 2`. 64-bit total. Group of 3: 3 is right, 6 means double counting, 9 means self-pairs.

**Counting pairs is counting partners already seen: read the count, add it, then count yourself, and give the total 64 bits.**
