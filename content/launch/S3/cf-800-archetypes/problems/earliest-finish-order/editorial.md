## Problem

**For each test, print the smallest possible total of the finish times of `n` tasks done one after another, and the order of tasks that gives it, with equal times kept in input order.**

```
Input:
1
4
5 2 9 2

Output:
33
2 4 1 3
```

Farhan does the 2-minute tasks first (task 2, then task 4, because 2 comes before 4 in the input), then the 5-minute task 1, then the 9-minute task 3. They finish at minutes 2, 4, 9 and 18, and `2 + 4 + 9 + 18 = 33`. No other order gives less.

## Understand The Problem

Farhan is a tailor in Lucknow, and before Diwali he has `n` orders. Order `i` takes `p_i` minutes. He starts at minute 0, works on 1 order at a time, never stops in the middle, and never rests between orders. Each customer waits until their own order is finished. Farhan wants the sum of all these waiting times, the finish times, to be as small as possible.

Let's read each rule as a contest rule.

- **"finish time".** If the orders are done in some sequence, the first one finishes at its own time, the second at the sum of the first 2 times, and so on. The `k`-th order in the sequence finishes at the sum of the first `k` times in the sequence.
- **"the smallest total".** We add the `n` finish times. The order of work is ours to choose. The times are fixed.
- **"equal times keep their input order".** Several sequences can give the same smallest total, for example when 2 orders take the same time. The statement fixes 1 answer: among equal times, the smaller index goes first. So the output is unique, and the judge compares it exactly.
- **`1 ≤ p_i ≤ 10^9`, sum of `n` at most `5·10^4`.** 1 finish time can reach `5·10^4 · 10^9 = 5·10^13`. The total can reach about `1.25·10^18`. Both need 64 bits. A time alone fits in an `int`; a finish time does not.

Questions about the output:

- How many lines per test? 2: the total, then the `n` indices.
- Are indices counted from 1? Yes.
- Is any optimal order accepted? No. Equal times must keep the input order, so there is exactly 1 right line.

> **Note:** When a problem asks for a best order and prints that order, look for the tie rule before you write the sort. It decides whether your comparator needs a second key.

## Coming Up With The Solution

### The first question to ask

This is a **simple greedy** problem. The first question for any greedy is: **"Which item should go first, and can I prove that choice is never worse?"**

Before guessing, let's write the total in a useful form. Suppose the order is `q_1, q_2, ..., q_n` (these are times). The finish times are `q_1`, `q_1 + q_2`, `q_1 + q_2 + q_3`, and so on. Add them up. `q_1` appears in all `n` finish times. `q_2` appears in `n − 1` of them. The last one, `q_n`, appears only once. So:

`total = n · q_1 + (n − 1) · q_2 + ... + 1 · q_n`.

The first task's time is counted `n` times, because every customer waits for it. That already hints at the answer: the task that everyone waits for should be short.

### Small cases by hand

**Example 1:** times `5 2 9 2`.

**Why this example?** It has a tie (2 tasks of 2 minutes), so it shows the tie rule, and it is not sorted, so the order really changes.

Let's try a few orders.

- Input order `5 2 9 2`: finishes 5, 7, 16, 18. Total 46.
- Longest first `9 5 2 2`: finishes 9, 14, 16, 18. Total 57.
- Shortest first `2 2 5 9`: finishes 2, 4, 9, 18. Total 33.

The last finish time is always 18, the sum of all times. Only the earlier finish times change, and they are smallest when the short tasks go first.

**Example 2:** times `1000000000 1000000000 1000000000`.

**Why this example?** All times are equal and as large as allowed. Any order is optimal, and the tie rule says `1 2 3`. The finish times are `10^9`, `2·10^9` and `3·10^9`, and the total is `6·10^9`. The second and third finish times are above 2147483647. A program that keeps the running finish time in an `int` breaks here even though every input number fits in an `int`.

**Example 3:** times `4 1 3 1 2`.

**Why this example?** 5 tasks with a tie at the very front. Sorted: 1 (task 2), 1 (task 4), 2 (task 5), 3 (task 3), 4 (task 1). Finishes 1, 2, 4, 7, 11. Total 25. Order `2 4 5 3 1`.

### The guess

Sort the tasks by time, shortest first; break ties by index. This is called "shortest job first".

Small tables agree. A guess that fits 3 examples is still a guess, so here is the proof.

### The proof: the exchange argument

Take any order that is not sorted by time. Then somewhere 2 neighbours are in the wrong order: a task with time `x` comes right before a task with time `y`, and `x > y`. Let `s` be the finish time of the task before them (or 0).

- Now: the first of the 2 finishes at `s + x`, the second at `s + x + y`. Their sum is `2s + 2x + y`.
- Swapped: the first finishes at `s + y`, the second at `s + y + x`. Their sum is `2s + 2y + x`.

Every other task finishes at the same minute as before: the ones before the pair are untouched, and the ones after it start at `s + x + y` in both cases. So the swap changes the total by

`(2s + 2y + x) − (2s + 2x + y) = y − x < 0`.

The swap makes the total strictly smaller. So an order with a pair `x > y` next to each other is never the best. The best order has no such pair, which means its times are in non-decreasing order.

All orders with non-decreasing times have the same total: by the formula `n · q_1 + ... + 1 · q_n`, the list `q` is the same sorted list of numbers; only equal numbers are exchanged, and exchanging equal numbers changes nothing. So every sorted order is optimal, and only sorted orders are optimal. The tie rule then picks the 1 sorted order where equal times keep their input order.

> **Note:** The exchange argument is the standard proof for a greedy order: take an optimal answer that differs from yours, find 2 neighbours in the "wrong" order, swap them, and show the total does not get worse. Here it even gets strictly better, which also proves that every optimal order is sorted.

### Brute force

Try all `n!` orders, compute each total, and keep the smallest; among the smallest, keep the lexicographically smallest list of indices.

```
best = none
for each permutation perm of 1..n:
    fin = 0; total = 0
    for i in perm: fin += p_i; total += fin
    if (total, perm) < best: best = (total, perm)
print best
```

Why does "lexicographically smallest" match the tie rule? All optimal orders are sorted by time. Among them, comparing index lists from the left, the first position must hold a task with the smallest time, and the smallest index among those wins; then the same at the next position. That is exactly "equal times keep input order".

For `n = 8` that is 40320 orders, fine. For `n = 5·10^4` the number of orders has more than 200000 digits. We use the brute only to test.

### Optimal

```
order = indices 1..n sorted by (p_i, i)
fin = 0; total = 0          (both 64-bit)
for i in order:
    fin += p_i
    total += fin
print total
print order
```

Sorting takes O(n log n), and the sum O(n).

On Example 1: order `2 4 1 3`. `fin` becomes 2, 4, 9, 18, and `total` becomes 2, 6, 15, 33. We print 33 and `2 4 1 3`.

The total can also be computed from the formula: the sorted time at position `k` (from 1) is counted `n − k + 1` times. On Example 1 the sorted times are `2 2 5 9` with weights `4 3 2 1`, so the total is `8 + 6 + 10 + 9 = 33`, the same number. Both ways are correct; the running sum is harder to get wrong, because there is no weight to count off by 1.

Edge cases, written before the code:

- `n = 1`: the total is `p_1`, and the order is `1`.
- All times equal: every order is optimal, and the tie rule gives `1 2 ... n`.
- Times already sorted, or sorted in reverse: the sort must handle both.
- Times with different numbers of digits: a number sort, not a text sort.
- Times near `10^9` and `n` near `5·10^4`: 64-bit finish times and total.

### Other greedy choices that feel natural

Why not "longest first, to get the hard work out of the way"? On Example 1 that gave 57 instead of 33. When the longest task goes first, every customer waits for it, so it is counted `n` times. Why not "keep the input order, it is fair"? It gave 46. Fairness is not what the statement asks for. A greedy is only right when its choice survives the exchange argument, and these 2 do not: in both, a longer task stands right before a shorter one, and swapping them lowers the total.

### A wrong turn that fits the samples: sorting text

In Python it is tempting to sort the raw tokens from `sys.stdin.buffer.read().split()` without turning them into numbers. They are byte strings, and byte strings compare letter by letter: `b"10"` comes before `b"9"`, because the character `1` comes before `9`.

In every sample, all times of a test have the same number of digits: `5 2 9 2`, `4 1 3 1 2`, and three times `1000000000`. For numbers with the same number of digits, text order and number order agree. So this program passes every sample.

**But this gives the wrong answer!** Take times `10 9`. Text order puts 10 first: finishes 10 and 19, total 29. The right order puts 9 first: finishes 9 and 19, total 28. Our `wrong-text-sort.py` makes this mistake and fails the hidden tests where a test mixes 1-digit and 2-digit times.

The fix is 1 call: `int(...)` before sorting. The lesson is the chapter's lesson: passing the samples proves nothing, because the samples did not contain the case that matters.

### A second trap: the running finish time

In Java it is natural to read the times into an `int[]`, since each is at most `10^9`. If the running finish time is also an `int`, it wraps around after it passes 2147483647. In sample 2 the second finish time is `2·10^9`, still fine, but the third is `3·10^9`, which wraps to a negative number. Our `wrong-int-finish.java` keeps `total` in a `long` but `fin` in an `int`, and prints `1705032704` instead of `6000000000`.

- **C++:** `long long fin = 0, total = 0;`. The times can stay `int` or be `long long`.
- **Java:** `long fin = 0, total = 0;`. When you add an `int` time to a `long`, the addition is done in `long`.
- **JavaScript:** `fin` stays below `5·10^13`, under `2^53`, so a plain number is exact; `total` reaches about `1.25·10^18`, so it must be a `BigInt`.

### A third trap: the tie rule and unstable sorting

In C++, `sort(order.begin(), order.end(), [&](int x, int y){ return p[x] < p[y]; })` sorts by time only. `std::sort` is not stable: tasks with equal times may come out in any order. The total is still correct, because equal times can be swapped freely, but the printed order may break the tie rule.

The cruel part: for up to 16 items, the library's `sort` happens to use insertion sort, which keeps equal items in order. So with small samples the output looks right. Our `wrong-unstable-ties.cpp` passes all samples and fails on large tests with many equal times.

2 fixes, both fine:

- Compare `(p[x], x)`: if the times differ, compare times; else compare indices. This is what our references do.
- Use `stable_sort` with the time-only comparator. In Java, `Arrays.sort` on an `Integer[]` with a comparator is stable (it is a merge sort), and in Python `sorted` is stable too; our code still uses the 2-part key so the rule is visible in the code.

> **Note:** A wrong tie order never shows up in a total, only in a printed order. If the output includes an order, test it with many equal values and with more than 16 items.

## Writing The Solution

Checks before typing:

- Are the times compared as numbers?
- Does the comparator break ties by index (or is the sort stable)?
- Are `fin` and `total` 64-bit?
- Are indices printed from 1, with 2 lines per test?

[[code-tabs]]

The C++ code fills `order` with `0..n−1` using `iota`, sorts it with a lambda that compares `(p[x], x)`, and adds finish times in `long long`. The Java code sorts an `Integer[]` with the same rule and keeps `fin` and `total` in `long`. The Python code sorts `range(n)` with the key `(p[i], i)`. All of them build the whole output in 1 buffer.

## Testing / Reflection

Let's watch the code on sample 1: times `5 2 9 2`.

[[visual:tailor-order-dry-run]]

The sort gives the order `2 4 1 3` (as 0-based indices `1 3 0 2`). Task 2 finishes at minute 2, task 4 at minute 4, task 1 at minute 9, task 3 at minute 18. The total grows 2, 6, 15, 33.

How we tested it:

- The brute tries every order for `n ≤ 8`, on tests with many ties (times 1 to 9) and with mixed digit counts (times 1 to 2000). Our references agree with it on all of them.
- Tests of 50000 tasks with only 3 distinct times catch an unstable sort.
- Tests with times near `10^9` push finish times past `2^31` after 3 tasks, and the total near `10^18`.

The stress loop against the brute:

```
for i in $(seq 1 100); do
  echo "$i 30 7 digits" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; break; }
done
```

Every input has 30 tests of 7 tasks with times from 1 to 2000, so text order and number order often differ, and ties appear too. All 100 inputs agreed; with the text sort the loop stops at the first seed.

**Time complexity:** O(n log n) per test for the sort, so O(N log N) over the input, where N is the sum of `n`.

**Space complexity:** O(n) for the times and the order.

Interesting observations:

- **The first task is paid for `n` times.** Writing the total as `n · q_1 + (n − 1) · q_2 + ... + q_n` explains the greedy before any proof: put small numbers where the weights are large.
- **The last finish time never changes.** It is always the sum of all times. Only the earlier ones can be made smaller.
- **Ties do not change the total, only the printed order.** That is why the tie rule needs its own test.

Common mistakes:

- Sorting the input tokens as text.
- Keeping the finish time in an `int`.
- An unstable sort with a time-only comparator.
- Printing 0-based indices, or the times instead of the indices.

Related problems in this chapter: `greedy-coin-gifts` (another greedy with a short exchange proof) and `sort-and-pair-heights` (sorting first, then a simple pass).

Interview follow-ups:

- **What if each customer has a weight (how important they are), and we minimise the weighted sum of finish times?** The exchange argument still works, but the swap condition becomes `p_x · w_y > p_y · w_x`. So sort by `p / w`, compared with cross-multiplication in 64 bits, not with division.
- **What if there are 2 tailors?** Then shortest first, handing each task to whoever becomes free first, is still optimal for the plain sum of finish times; the proof needs a little more care.
- **What if we want the average waiting time?** It is the total divided by `n`, so the same order minimises it.

**Revision card:** total = `n · q_1 + (n − 1) · q_2 + ... + q_n`, so sort by time, ties by index; add running finish times in 64 bits. Proof: swapping neighbours `x > y` changes the total by `y − x < 0`. Traps: text sort, `int` finish time, unstable sort.

**Shortest first is a guess until the swap of 2 neighbours shows that every other order can be made strictly better.**
