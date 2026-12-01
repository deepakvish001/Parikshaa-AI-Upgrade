## Problem

**`n` laundry bags share 1 washing machine. Bag `i` takes `t[i]` minutes and `w[i]` students wait for it (`w[i]` can be 0). If bag `i` is done at minute `C[i]`, it adds `w[i] · C[i]` to the total waiting. Find the order with the least total, print the total and the order, and among orders with the least total print the first one in dictionary order.**

```
Input:
6
3 1
1 2
4 0
2 4
6 3
2 1

Output:
66
2 4 5 6 1 3
```

Wash bag 2 first (1 minute, 2 students), then bag 4 (2 minutes, 4 students), then bags 5, 6 and 1, and last bag 3, which nobody waits for. They finish at minutes 1, 3, 9, 11, 14 and 18, and the total is `2 · 1 + 4 · 3 + 3 · 9 + 1 · 11 + 1 · 14 + 0 · 18 = 66`. Bags 2 and 4 could swap places without changing the total, and so could bags 5 and 6; the dictionary-order rule puts the smaller bag number first in each pair.

## Understand The Problem

Let's not jump to code. This is a scheduling problem with a weighted cost and a tie rule, and each of those 3 parts can go wrong on its own. Let's take them one at a time.

- **1 machine, 1 bag at a time, no breaks.** The machine starts at minute 0 and never stands idle, so the finish time of a bag is the sum of the times of all bags up to and including it in the order. The last bag always finishes at `t[1] + t[2] + ... + t[n]`, whatever the order.
- **The cost of a bag is `w[i] · C[i]`.** Think of it as each of the `w[i]` students counting the minutes until their bag is done. A bag with many students hurts more for every minute it waits.
- **`w[i]` can be 0.** Nobody waits for the hostel's own bedsheets, so such a bag adds 0 whatever its finish time. It still takes machine time, and it delays every bag after it.
- **We choose the order freely.** Any of the `n!` orders is allowed. The bag numbers in the output are the original numbers, from 1 to `n`.
- **We print 2 things:** the least total, and the order that reaches it.
- **Ties are real.** 2 bags with the same "minutes per student" can swap without changing the total (we will see why). The statement fixes the order to print: **the first in dictionary order**, comparing bag numbers from the left.

> **Note:** In an interview, when the task says "print an order", always ask "what if several orders are equally good?". If there is no rule, any best order is accepted and a checker must test it. Here the rule is fixed, so the output is unique, but your code must produce exactly that order, not just some best one.

The shape of the solution, before we know it:

```
read n and the bags -> sort the bag numbers by some rule -> walk the order, add up w · finish time -> print total and order
```

We do not know the rule yet. Finding it, proving it and coding the comparison safely is the whole problem.

### Questions about the input

- How many bags? **From 1 to 10^5.** So `n = 1` is possible (the only order is `1`), and an O(n^2) idea is too slow at the top.
- How long can a bag take? **From 1 to 10^4 minutes.** Never 0, which matters for the comparison, as we will see.
- How many students per bag? **From 0 to 10^4.** 0 is allowed, and it means "nobody waits".
- Can 2 bags be identical? **Yes.** Then they are certainly a tie, and the smaller number goes first.
- Is the input sorted in any way? **No.**

### Questions about the output

- What is on the first line? **The least total waiting,** a whole number of student-minutes.
- How big can it get? The last bag finishes at most at `10^5 · 10^4 = 10^9` minutes. Every finish time is at most that, so the total is at most `10^4 · 10^5 · 10^9 = 10^18`; in fact, because finish times grow one bag at a time, the largest total in the tests is about `2.4 · 10^17` (70,000 bags of 10^4 minutes and 10^4 students). **That needs 64 bits:** `long long` in C++, `long` in Java. It still fits, since `2^63 - 1` is about `9.2 · 10^18`.
- What is on the second line? **A permutation of `1..n`,** the washing order.
- Can the total be 0? **Yes,** when every `w[i] = 0`. Then every order is best, and the first in dictionary order is `1 2 ... n`.

### What "first in dictionary order" means here

Compare 2 orders position by position from the left. At the first position where they differ, the order with the smaller bag number there comes first. So `2 4 5 6 1 3` comes before `4 2 5 6 1 3` (position 1: 2 < 4), and `2 4 5 6 1 3` comes before `2 4 6 5 1 3` (position 3: 5 < 6). This is the same as sorting words in a dictionary, with bag numbers as letters.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work some small cases by hand. Because only the order matters, small cases are easy to check by trying every order.

**Example 1:** bags `(2, 1)` and `(3, 6)`, written as `(t, w)` → `23`, order `2 1`.

**Why this example?** It is the smallest case where the obvious choice is wrong. Bag 1 is quicker, but bag 2 has 6 students. Bag 1 first: `1 · 2 + 6 · 5 = 32`. Bag 2 first: `6 · 3 + 1 · 5 = 23`. With only 2 orders, we can see everything.

**Example 2:** Sample 1, 6 bags → `66`, order `2 4 5 6 1 3`.

**Why this example?** It has 2 pairs of ties (bags 2 and 4, bags 5 and 6), so the tie rule matters twice. It has a bag nobody waits for (bag 3). And its numbers are small enough to check the total by hand.

**Example 3:** bags `(4, 0)`, `(1, 0)`, `(2, 0)` → `0`, order `1 2 3`.

**Why this example?** Every order costs 0. It checks the tie rule in its purest form, and it checks that a solution does not crash or misbehave when every `w` is 0.

**Example 4:** bags `(6, 3)`, `(2, 1)`, `(4, 2)` → `50`, order `1 2 3`.

**Why this example?** All 3 bags have the same minutes per student, 2. They look very different (6, 2 and 4 minutes), yet every order gives the same total, 50. So the order must be `1 2 3`, the first in dictionary order. A solution that sorts "shortest first" would print `2 3 1` with the same total and still be wrong.

**Example 5:** bags `(5, 2)`, `(4, 2)`, `(1, 1)` → `31`, order `3 2 1`.

**Why this example?** The minutes per student are 2.5, 2 and 1. In integer division, `5 / 2` and `4 / 2` are both 2, so a solution that divides with integers sees a tie that is not there and puts bag 1 before bag 2, which costs 33 instead of 31. It is a test of how we compare, not of what we compare.

Let's start from the beginning and do Example 5 by hand, trying every order. With 3 bags there are 6 orders. Finish times are running sums of `t`.

- `1 2 3`: finish 5, 9, 10. Total `2 · 5 + 2 · 9 + 1 · 10 = 10 + 18 + 10 = 38`.
- `1 3 2`: finish 5, 6, 10. Total `2 · 5 + 1 · 6 + 2 · 10 = 10 + 6 + 20 = 36`.
- `2 1 3`: finish 4, 9, 10. Total `2 · 4 + 2 · 9 + 1 · 10 = 8 + 18 + 10 = 36`.
- `2 3 1`: finish 4, 5, 10. Total `2 · 4 + 1 · 5 + 2 · 10 = 8 + 5 + 20 = 33`.
- `3 1 2`: finish 1, 6, 10. Total `1 · 1 + 2 · 6 + 2 · 10 = 1 + 12 + 20 = 33`.
- `3 2 1`: finish 1, 5, 10. Total `1 · 1 + 2 · 5 + 2 · 10 = 1 + 10 + 20 = 31`.

The least total is 31, with the order `3 2 1`: the smallest minutes per student first (1, then 2, then 2.5). The integer-division solution keeps bags 1 and 2 in number order behind bag 3, so it prints `3 1 2` with 33. Notice also that the 2 orders with total 33 each have exactly 1 pair of bags in the "wrong" order of minutes per student, while the worst order, `1 2 3` with 38, has all 3 pairs the wrong way round. Every inverted pair seems to cost something. That is a strong hint, and the proof below makes it exact.

Observations:

- **The last finish time is fixed.** Only the order of the earlier ones changes, so the question is which bags should "take the early minutes".
- **Quick bags want to go early, and so do heavy bags.** A quick bag delays everyone behind it only a little. A bag with many students wants its own finish time small. The right rule must weigh both.
- **Swapping 2 neighbours changes only those 2 bags.** Every bag before them finishes at the same time, and every bag after them too, since the 2 together take the same `t[a] + t[b]` minutes. This makes neighbour swaps easy to measure, and it is the key to the proof.
- **At least O(n log n) looks likely.** The answer is an order, and the natural way to produce an order is to sort.

### Two tempting greedies and their counter-examples

**Tempting greedy 1: "shortest bag first."** It is the right answer when every bag has the same number of students, and it is the first idea most people have: get the quick ones out of the way.

On Example 1, `(2, 1)` and `(3, 6)`: shortest first washes bag 1 first, total 32. **But this gives the wrong answer!** Bag 2 first gives 23. The 6 students of bag 2 each wait 2 extra minutes when bag 1 goes first (12 student-minutes lost), while bag 1's single student waits only 3 extra minutes when bag 2 goes first (3 student-minutes lost). **Lesson: a rule that looks at only 1 of the 2 numbers cannot be right when both numbers matter. Ask what you lose and what you gain when 2 items trade places.**

**Tempting greedy 2: "most students first."** The mirror idea: serve the biggest crowd first. Try bags `(10, 2)` and `(1, 1)`. Most students first washes bag 1 first: `2 · 10 + 1 · 11 = 31`. **But this gives the wrong answer!** Bag 2 first: `1 · 1 + 2 · 11 = 23`. Bag 1's 2 students wait just 1 extra minute when bag 2 goes first (2 student-minutes), but bag 2's student waits 10 extra minutes when bag 1 goes first (10 student-minutes). **Lesson: the same as above. Neither number alone decides; the trade between them does.**

Both lessons point to the same move: look at 2 neighbouring bags and compute exactly what a swap costs. We will do that in the optimal part. First, the safe slow ways.

### Brute force

Try every order. For each order, walk it once, keep the running finish time, and add `w · finish` for each bag. Keep the least total; to get the first order in dictionary order among the best, go through the orders in dictionary order and replace the best only on a strictly smaller total.

```
best = infinity
for each order p of 1..n, in dictionary order:
    time = 0, total = 0
    for each bag j in p:
        time += t[j]
        total += w[j] * time
    if total < best: best = total, bestOrder = p
print best, bestOrder
```

It is clearly correct: it looks at every order. Python's `itertools.permutations` lists the orders of a sorted list in dictionary order by itself, which makes the tie rule automatic.

How slow is it? There are `n!` orders, each costing `n` steps. For 8 bags that is `40320 · 8`, about `3 · 10^5` steps, fine. For 12 bags it is about `5.7 · 10^9`. For 20 bags, `20!` is about `2.4 · 10^18`. It is a checker for tiny tests and nothing more.

### Better

A smarter slow idea: build the order one bag at a time. Take the bags in number order, and put each new bag **where it adds the least waiting** to the order built so far. If bag `j` goes at position `p` (after the first `p` bags of the current order), then:

- bag `j` finishes at `(time of the first p bags) + t[j]`, adding `w[j]` times that;
- every bag after position `p` finishes `t[j]` minutes later, adding `t[j] · (students of the bags after p)`.

Walk the positions from 0 to the end with a running "time before" and "students after", and pick the cheapest. Among equally cheap positions, pick the **last** one: then a bag that ties with earlier bags goes behind them, which keeps the smaller numbers first.

This is actually correct (the order it builds turns out to be exactly the sorted order we are about to find), but each insertion scans the list and then shifts it to make room, `O(n)` work for each of `n` bags. That is about `n^2 / 2 = 5 · 10^9` steps for `10^5` bags. Our C++ version of it takes over 16 seconds on such a test, against a 1 second limit. Too slow, but it hints that each bag has a "right place" among the others, and a right place is what a sort finds.

### Optimal

**Step 1: what does swapping 2 neighbours cost?** Take any order, and 2 bags `a` and `b` right next to each other, `a` first. Let `S` be the finish time of the bag just before them (0 if there is none). Then:

- With `a` first: `a` finishes at `S + t[a]` and `b` at `S + t[a] + t[b]`. Their cost is `w[a] · (S + t[a]) + w[b] · (S + t[a] + t[b])`.
- With `b` first: `b` finishes at `S + t[b]` and `a` at `S + t[b] + t[a]`. Their cost is `w[b] · (S + t[b]) + w[a] · (S + t[a] + t[b])`.

Every other bag is untouched: the ones before finish as before, and the ones after start at `S + t[a] + t[b]` either way. Subtract the 2 costs. The `S` parts cancel (both have `(w[a] + w[b]) · S`), the `w[a] · t[a]` and `w[b] · t[b]` parts cancel, and what is left is:

```
cost(a first) - cost(b first) = w[b] · t[a] - w[a] · t[b]
```

So **`a` first is better exactly when `t[a] · w[b] < t[b] · w[a]`**, worse when `>`, and the same when the 2 are equal. When both `w` are positive, dividing both sides by `w[a] · w[b]` turns this into `t[a] / w[a] < t[b] / w[b]`: **the bag with fewer minutes per waiting student goes first.** Example 1: `2 / 1 = 2` against `3 / 6 = 0.5`, so bag 2 goes first. The cost difference is `6 · 2 - 1 · 3 = 9`, which is exactly `32 - 23`.

**Step 2: from neighbours to the whole order.** Call the order "sorted" if every bag's ratio `t / w` is at most the next bag's ratio (a bag with `w = 0` has ratio "infinity", larger than every real ratio, and 2 such bags count as equal). Now take any order that is not sorted. Then somewhere 2 neighbours `a, b` are out of order: `t[a] · w[b] > t[b] · w[a]`. Swap them. By Step 1, the total strictly drops. Keep doing this; it is bubble sort, and it stops after finitely many swaps because each swap fixes 1 inverted pair. The end result is a sorted order, with a smaller total than where we started.

So **every order that is not sorted can be strictly improved**, which means **every best order is sorted**. And all sorted orders have the same total: 2 sorted orders differ only in how they arrange bags with equal ratios, and swapping equal neighbours changes the total by 0 (Step 1 again), so one can be turned into the other at no cost. Therefore: **sorting by `t / w` gives a best order, and the best orders are exactly the sorted ones.**

This is the **exchange argument** in its "adjacent" form: we did not compare the greedy with an optimal solution directly. We showed that any order can be pushed toward the greedy's order by neighbour swaps that never make it worse.

**Step 3: comparing without dividing.** We must never compute `t / w`:

- **`w` can be 0.** In integer arithmetic, `t / 0` crashes the program (in C++ it is undefined and usually kills it with a signal). In floating point it gives infinity, which happens to be the right answer here, but relying on that is fragile.
- **Integer division truncates.** `5 / 2 = 2` and `4 / 2 = 2`, so bags `(5, 2)` and `(4, 2)` would look tied, though their ratios are 2.5 and 2. On Example 5 that prints `3 1 2` with 33 instead of `3 2 1` with 31.
- **Floating point can blur close ratios.** With `t, w ≤ 10^4`, 2 different ratios differ by at least `1 / (10^4 · 10^4) = 10^-8`, and a `double` keeps about 16 significant digits, so doubles would actually work at these limits. But that needs an argument like this one every time, and it breaks for bigger numbers.

The cross-product test `t[a] · w[b] < t[b] · w[a]` has none of these problems. Both sides are whole numbers up to `10^4 · 10^4 = 10^8`. It handles `w = 0` correctly: if `w[a] = 0` and `w[b] > 0`, the test is `t[a] · w[b] < 0`, which is false, and the reverse test `t[b] · 0 < t[a] · w[b]` is true, so the bag nobody waits for goes after. If both `w` are 0, both sides are 0: a tie. That is exactly "infinity equals infinity".

**Is it a valid sort order?** A sort needs a comparison that never contradicts itself: if `a` goes before `b` and `b` before `c`, then `a` must go before `c`. The cross-product test is the ratio test in disguise, and ratios are just numbers on a line (with infinity at the end), so it is consistent. One case would break it: a bag with `t = 0` **and** `w = 0`. Its cross products with every other bag are `0 · w = 0` and `t · 0 = 0`, so it would "tie" with everything, while the others do not tie with each other. That is why `t ≥ 1` in this problem matters: such a bag cannot exist. (If it could, it would cost nothing and delay nobody, and could go anywhere.)

**Step 4: the tie rule.** Among the best orders, which comes first in dictionary order? The best orders are the sorted orders. In each of them, the bags of the smallest ratio come first, as a block, then the next ratio, and so on; only the order **inside** each block of equal ratios is free. To come first in dictionary order, the first position must hold the smallest number of the first block, the next position the next smallest, and so on through the block, then the same for the next block. That is: **sort by ratio, and break ties by the smaller bag number.** In code, add the index as the second key of the comparison.

Let's run it on Sample 1. The bags with their ratios:

| bag | t | w | t / w |
|---|---|---|---|
| 1 | 3 | 1 | 3 |
| 2 | 1 | 2 | 0.5 |
| 3 | 4 | 0 | infinity |
| 4 | 2 | 4 | 0.5 |
| 5 | 6 | 3 | 2 |
| 6 | 2 | 1 | 2 |

Sorted, ties by number: 2, 4 (ratio 0.5), 5, 6 (ratio 2), 1 (ratio 3), 3 (infinity). The washing:

| wash | bag | t | finish | w | adds | total |
|---|---|---|---|---|---|---|
| 1 | 2 | 1 | 1 | 2 | 2 | 2 |
| 2 | 4 | 2 | 3 | 4 | 12 | 14 |
| 3 | 5 | 6 | 9 | 3 | 27 | 41 |
| 4 | 6 | 2 | 11 | 1 | 11 | 52 |
| 5 | 1 | 3 | 14 | 1 | 14 | 66 |
| 6 | 3 | 4 | 18 | 0 | 0 | 66 |

The total is 66 and the order is `2 4 5 6 1 3`, as expected. Let's check the tie claim on one pair: swap bags 5 and 6. Then bag 6 finishes at 5 (adding 5), and bag 5 at 11 (adding 33), so those 2 add 38 instead of `27 + 11 = 38`. The same, as Step 1 promised, since `6 · 1 = 2 · 3`.

On Example 4, `(6, 3)`, `(2, 1)`, `(4, 2)`: every cross product is equal (`6 · 1 = 2 · 3`, `6 · 2 = 4 · 3`, `2 · 2 = 4 · 1`), so all 3 bags tie, and the order is `1 2 3`, with finish times 6, 8, 12 and total `3 · 6 + 1 · 8 + 2 · 12 = 18 + 8 + 24 = 50`. Let's double-check with another order, `2 3 1`: finish 2, 6, 12, total `1 · 2 + 2 · 6 + 3 · 12 = 2 + 12 + 36 = 50`. The same. Small examples are cheap to recheck, so recheck them whenever a claim like "all ties cost the same" is made.

**Another proof: every pair on its own.** There is a second way to see the same rule, and it is worth knowing because it explains *why* the local rule is global. Write the finish time of a bag as the sum of the times of the bags up to it. Then the total is

```
total = (w[1] · t[1] + ... + w[n] · t[n]) + (sum over every pair where x is washed before y of t[x] · w[y])
```

The first part is the same for every order: each bag always waits for its own wash. The second part has 1 term for each pair of bags, and that term is `t[x] · w[y]`, where `x` is whichever of the 2 is washed first: the second bag's students wait for the first bag's minutes. For a pair `a, b`, the term is `t[a] · w[b]` if `a` goes first and `t[b] · w[a]` if `b` goes first. So the total is smallest when **every pair** takes the smaller of its 2 possible terms, and the ratio order does exactly that for all pairs at the same time: `a` goes before `b` whenever `t[a] · w[b] < t[b] · w[a]`. No order can do better on any single pair, so none can do better in total. When the 2 terms are equal, the pair does not care, which is the tie. On Example 5, the 3 pairs have terms `5 · 2 = 10` against `4 · 2 = 8`, `5 · 1 = 5` against `1 · 2 = 2`, and `4 · 1 = 4` against `1 · 2 = 2`; the order `3 2 1` takes 8, 2 and 2, and `1 · 1 + 2 · 4 + 2 · 5 + 8 + 2 + 2 = 31`.

**A picture that helps.** Draw each bag as a rectangle: width `t` (its minutes) and height `w` (its students). Stack the rectangles from left to right in washing order. The waiting of a bag is its height times the right edge of its rectangle. The total is the area under a "staircase": every student is a horizontal strip that runs from minute 0 until their bag is done. Swapping 2 neighbours moves only 2 rectangles. The steep, narrow rectangles (few minutes, many students: small `t / w`) should come first, because their strips are many and short. This is the same picture that makes "shortest first" right when all heights are equal.

> **Note:** The adjacent exchange is the most useful proof tool for "find the best order" problems. Compute the cost of swapping 2 neighbours. If the sign of that cost depends only on the 2 items themselves (not on where they stand or what comes before), you have a sort key, and bubble sort's logic turns the local rule into a global one. If the sign depends on the position, a plain sort will not do, and the problem needs another idea.

**Complexity boxes.** The brute force is `O(n! · n)`, and the insertion idea `O(n^2)`. What could be better? The answer is an order, and Step 2 says the best orders are exactly the sorted ones, so `O(n log n)` with a sort is the natural target. After the sort, the total is 1 pass, `O(n)`. Could we beat `O(n log n)`? The output itself is a sorted order of `n` items by an arbitrary comparison, and in general that costs `O(n log n)` comparisons, so this is the right box.

## Writing The Solution

If the 4 steps are clear, the code is a sort with a careful comparator and a short loop. Sanity checks first:

- Do we sort the **bag numbers** (indexes), not the `(t, w)` values alone? We need the numbers for the output.
- Is the comparison `t[a] · w[b] < t[b] · w[a]`, with no division anywhere?
- Are the cross products computed in a type that holds `10^8`? (`int` would do here, but 64-bit removes the question.)
- On equal cross products, does the smaller index win? Without it, the order of ties depends on the sort, and `std::sort` and C's `qsort` are not stable.
- Is the comparison strict? A C++ comparator must return `false` for equal elements; returning `true` on ties breaks `std::sort`.
- Are the finish time and the total 64-bit? Is `w[j] * time` computed in 64 bits (it is, if `w` and `time` are `long long`)?
- Does the output print bag numbers from 1 (`index + 1`), on 1 line, separated by spaces?

**C++.**

```cpp
vector<int> order(n);
iota(order.begin(), order.end(), 0);
// a goes first when t[a] / w[a] < t[b] / w[b], compared without division:
// t[a] * w[b] < t[b] * w[a]. Equal ratios keep the smaller bag number first.
sort(order.begin(), order.end(), [&](int a, int b) {
    long long x = t[a] * w[b], y = t[b] * w[a];
    if (x != y) return x < y;
    return a < b;
});
long long time = 0;    // the minute the machine finishes the current bag
long long total = 0;   // student-minutes of waiting so far
for (int k = 0; k < n; k++) {
    int j = order[k];
    time += t[j];
    total += w[j] * time;
}
```

`iota` fills `order` with `0, 1, ..., n - 1`. The lambda captures `t` and `w` by reference. Because the index is the second key, no 2 bags are ever "equal" for the sort, so `std::sort` (which is not stable) gives exactly one result. `stable_sort` with only the cross-product test would also work, since the indexes start in increasing order.

**Java.**

```java
Integer[] order = new Integer[n];
for (int i = 0; i < n; i++) order[i] = i;
// a goes first when t[a] / w[a] < t[b] / w[b], compared without division:
// t[a] * w[b] < t[b] * w[a]. Equal ratios keep the smaller bag number first.
Arrays.sort(order, (a, b) -> {
    long x = t[a] * w[b], y = t[b] * w[a];
    if (x != y) return Long.compare(x, y);
    return Integer.compare(a, b);
});
long time = 0;    // the minute the machine finishes the current bag
long total = 0;   // student-minutes of waiting so far
for (int k = 0; k < n; k++) {
    int j = order[k];
    time += t[j];
    total += w[j] * time;
}
```

Java can only sort with a comparator on objects, so `order` is an `Integer[]`, not an `int[]`. This sort is stable, so the index tie-break is not strictly needed in Java, but writing it makes the rule visible and keeps the code correct if someone changes the sort. `Long.compare(x, y)` is safer than `return (int) (x - y)`, which can overflow when cast. `t` and `w` are `long[]`, so `t[a] * w[b]` is a `long` product.

**Test it against the brute force.** Compare the sort with the try-every-order brute force on random cases of up to 6 bags with `t` in `1..6` and `w` in `0..4`. Small ranges make ties and zero weights common, which is where the order goes wrong. In our runs, hundreds of such cases matched, including the dictionary-order rule, which the brute force gets from `itertools.permutations` without any help.

[[code-tabs]]

The C version sorts the indexes with `qsort` and a comparison that uses global arrays for `t` and `w`, with the same index tie-break (`qsort` is not stable). It builds the order line in 1 buffer before printing. The JavaScript version uses plain numbers for the cross products, which are exact up to `10^8`, and `BigInt` for the finish time and the total, because the total can pass `2^53`, the largest whole number a JavaScript number holds exactly.

## Testing / Reflection

Let's run the code on Sample 1. The sort gives the order `2 4 5 6 1 3`; we watch the loop wash the bags in that order, with the finish time and the running total.

[[visual:dhobi-order-dry-run]]

The finish times are 1, 3, 9, 11, 14 and 18. The bags add 2, 12, 27, 11, 14 and 0. The program prints 66 and then `2 4 5 6 1 3`.

**Time complexity:** O(n log n) for the sort, with O(1) work per comparison, plus O(n) for the total and the output. For `n = 10^5` that is about `1.7 · 10^6` comparisons, against `5 · 10^9` steps for the insertion idea and astronomically more for the brute force.

**Space complexity:** O(n) for the bags and the order.

Interesting observations:

- **A 2-item swap told us the whole order.** The cost of swapping neighbours, `w[b] · t[a] - w[a] · t[b]`, did not depend on where they stood. That independence is what makes a sort key exist.
- **The key is a ratio, and ratios are compared by cross-multiplying.** Every time a greedy key is a fraction, the safe code multiplies instead of dividing. It handles zeros and avoids rounding.
- **Weights of 0 sit at "infinity".** They fall out of the cross-product test with no special case, as long as no item has both numbers 0.
- **Ties are a property of the problem, not of the sort.** Equal ratios really do give equal totals. The statement's tie rule picks 1 of those orders, and the index tie-break produces exactly that one.
- **"Shortest first" is the special case `w = 1`.** With all weights equal, `t[a] · 1 < t[b] · 1` is just `t[a] < t[b]`. The general rule includes the simple one, which is a good sanity check for any generalisation.

How we tested it:

- The try-every-order brute force checked every small test (up to 8 bags), including the tie rule.
- Tests with only a few distinct ratios, and a test where all `10^5` bags share 1 ratio, catch an order of ties that is not the first in dictionary order (an unstable sort without the index tie-break).
- Bags with `w = 0`, and a test where every `w` is 0, catch division by zero and wrong placement of bags nobody waits for.
- Short light bags mixed with long heavy bags catch "shortest first" and integer division.
- 70,000 bags of `10^4` minutes and `10^4` students give a total of about `2.4 · 10^17`, which catches an `int` total.
- `10^5` bags make the insertion idea run far past the time limit.

Common mistakes:

- Sorting by `t` alone, or by `w` alone.
- Computing `t / w` in integers (truncation, and a crash on `w = 0`).
- No tie-break, so equal ratios come out in whatever order the sort leaves them.
- A C++ comparator that returns `true` for equal elements (`<=` instead of `<`), which breaks `std::sort` and can even crash it.
- An `int` finish time or total.
- Printing 0-based indexes, or printing the `t` values instead of the bag numbers.

Related problems in this chapter: `two-centre-exam-allotment` (a sort by a difference of 2 costs, proved by an exchange), `cheapest-pairing-of-rates` (an exchange argument on 2 pairs that leads to a sort), `most-shows-one-hall` (the lesson's first greedy, with its own tie rule for a unique output) and `distinct-count-sweets-box` (an exchange that puts any good answer into sorted order, then a "stays ahead" step).

Interview follow-ups:

- **What if all `w` are 1?** Then the rule is "shortest first", and the total is the sum of all finish times. Many textbook scheduling questions are this case.
- **What if a bag can only start after it arrives (release times)?** Then the machine may have to wait, a neighbour swap can change everyone's start time, and the adjacent-exchange argument breaks. With weights and release times, the problem is known to be hard in general; with pausing allowed and all weights 1, "shortest remaining time first" works, and that needs a heap (S5).
- **What if there are 2 machines?** Even with all weights 1, the best order is a different kind of question (which bag goes to which machine). With weights, there is no simple sort that solves it.
- **What if some bags must come before others (a bag of school uniforms before the PT kit)?** For chains of such rules there is a beautiful extension that merges a chain into 1 "super bag" with the summed `t` and `w`; for general rules the problem becomes hard.
- **What if the cost counts the waiting until a bag starts, not until it ends?** The start time is the finish time minus `t[i]`, so the total drops by the fixed amount `w[1] · t[1] + ... + w[n] · t[n]` for every order. The best order is the same.
- **What if the numbers were up to `10^9`?** Then the cross products reach `10^18`, which still fits in a signed 64-bit integer, but the total would not: it would need 128-bit arithmetic (`__int128` in C++, `BigInteger` in Java), or the problem would ask for it modulo a prime.

**Revision card:** adjacent exchange: swapping neighbours `a, b` changes the total by `w[b] · t[a] - w[a] · t[b]`; so `a` first iff `t[a] · w[b] < t[b] · w[a]` (smallest `t / w` first, `w = 0` last); sort indexes with that cross product, ties by the smaller index (the first order in dictionary order); sum `w · finish` in 64 bits; O(n log n); traps: shortest first, heaviest first, dividing, no tie-break, `int`.

**To find the best order of things, swap 2 neighbours and compute exactly what changes: if the answer depends only on those 2 items, it is a sort key, and the exchange argument turns that 2-item fact into a proof for the whole order.**
