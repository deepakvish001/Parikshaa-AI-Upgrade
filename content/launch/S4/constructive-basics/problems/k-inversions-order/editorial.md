## Problem

**For each race you get `n` and `k`. Print any line of the numbers 1 to `n`, each once, in which exactly `k` pairs are out of order (a bigger number stands to the left of a smaller one). If no such line exists, print -1.**

```
Input:
4
5 5
4 0
3 4
6 12

Output:
5 2 1 3 4
1 2 3 4
-1
6 5 4 1 2 3
```

In `5 2 1 3 4` the 5 stands before 2, 1, 3 and 4 (4 pairs) and the 2 stands before the 1 (1 pair): 5 pairs. `1 2 3 4` has no pair at all. 3 students can make at most 3 pairs, so 4 is impossible. `6 5 4 1 2 3` has `5 + 4 + 3 = 12` pairs.

## Understand The Problem

This is a **construction** problem. We are not asked to count or to find something hidden in the input. The input is only 2 numbers per race, and we must **build** an answer that has a property. Many answers can be right, and any right one is accepted.

An out-of-order pair is what textbooks call an **inversion**: positions `i < j` with `p[i] > p[j]`. The story adds a nice fact: 1 swap of 2 neighbours changes the inversion count by exactly 1. If the 2 neighbours were in order, the swap creates 1 inversion; if they were out of order, it removes 1. No other pair changes, because every other student keeps the same left/right relation to both of them. So a line with `k` inversions needs exactly `k` swaps to sort, and that is why Mr. Saxena talks about pairs.

> **Note:** The sample output is **one** right answer, not **the** right answer. For `3 1` the sample prints `2 1 3`, but `1 3 2` also has exactly 1 inversion and is accepted. A checker program counts the inversions of whatever you print. Never twist your code to copy the sample's numbers.

The shape of the solution, before we know it:

```
read t -> for each race: read n, k -> decide -1 or build a line -> print it
```

### Questions about the input

- How many races? **From 1 to 10^4.**
- How large is `n`? **From 1 to 10^5,** and the sum of all `n` is at most 10^5.
- How large is `k`? **From 0 to 10^10.** That is more than `2^31 - 1 = 2147483647`, so `k` needs 64 bits: `long long` in C++, `long` in Java.
- Can `k` be 0? **Yes.** The sorted line works.
- Can `n` be 1? **Yes.** Then only `k = 0` works.

### Questions about the output

- How many numbers per race? **Exactly `n`, or the single number -1.**
- Must it match the sample? **No.** Any line with exactly `k` inversions is accepted.
- How big is the output? Up to 10^5 numbers of up to 6 digits in total, about 600 KB. Build it in 1 string and print once.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

The chapter's first rule for construction problems: **solve small cases by hand and look for the pattern.** Let's list every line of 3 students with its inversion count.

| line | inversions |
|---|---|
| 1 2 3 | 0 |
| 1 3 2 | 1 |
| 2 1 3 | 1 |
| 2 3 1 | 2 |
| 3 1 2 | 2 |
| 3 2 1 | 3 |

Every count from 0 to 3 appears, and nothing above 3. 3 students have 3 pairs of positions in all, so 3 is the ceiling.

**Example 1:** `5 5` → `5 2 1 3 4` (one of many answers).

**Why this example?** It is a "middle" count. 5 is neither 0 nor the maximum 10, so the answer is neither sorted nor reversed, and we must think about how to mix.

**Example 2:** `3 4` → `-1`.

**Why this example?** It is the impossible case. 3 students have only 3 pairs of positions, and a pair can be counted at most once, so 4 is out of reach. This is the invariant that proves -1.

**Example 3:** `5 10` → `5 4 3 2 1`.

**Why this example?** `k` is exactly the maximum `5 · 4 / 2 = 10`. It is **reachable**: the reversed line has every pair out of order. A solution that says "-1 when `k` reaches the maximum" fails here, so the boundary is `k > n(n - 1)/2`, not `≥`.

**Example 4:** `8 3` → `4 1 2 3 5 6 7 8`.

**Why this example?** A small `k` with many students: no big number needs to move. Just 1 number, the 4, steps in front of 3 smaller ones.

Observations from the small cases:

- **The ceiling.** A line of `n` has `n(n - 1)/2` pairs of positions. Each pair is either in order or not. So the count is at most `n(n - 1)/2`, and the reversed line `n, n - 1, ..., 1` reaches it. **If `k > n(n - 1)/2`, print -1.** This is the only impossible case, as we will prove.
- **The first number decides a lot.** In `5 2 1 3 4` the 5 in front makes 4 pairs, one with every number after it. In `4 1 2 3 5 6 7 8` the 4 in front makes 3 pairs, with 1, 2, 3. A number at the front makes exactly as many pairs as there are **smaller numbers after it**.
- **That count does not depend on the order behind it.** The 5 in front makes 4 pairs whether the rest is `1 2 3 4` or `4 3 2 1`. The rest can then be arranged for its own pairs, separately.

The last observation is the heart of the solution. Let's say it precisely. Suppose the numbers still free are some set of `m` numbers, and we put the one that is the `j`-th smallest of them in the next place. Then it makes exactly `j - 1` inversions with the numbers placed after it, because exactly `j - 1` free numbers are smaller and all of them come later. Whatever we do later cannot change these `j - 1` pairs. So **each place can spend any number of inversions from 0 to `m - 1`**, and the places are independent.

**A wrong turn first.** A tempting plan: "put the biggest numbers in front while that does not overshoot, then print the rest in order". On `5 5`: the 5 in front spends 4 (1 left). The 4 in front would spend 3, too many, so stop and print `1 2 3 4`. The line `5 1 2 3 4` has only 4 inversions. **But this gives the wrong answer!** We stopped with 1 inversion still needed, and the sorted tail spends nothing. **Lesson: a greedy that stops must still spend the remainder. The place where we stop can spend any amount from 0 to `m - 1`, not just 0 or `m - 1`.** Putting the 2 there (the 2nd smallest of `1 2 3 4`) spends exactly 1: `5 2 1 3 4`.

**A second wrong turn.** Someone looks at the sample `6 5 4 1 2 3` and decides the answer is always "a reversed block, then a sorted block". For `5 5` there is no such line: the reversed blocks give counts `0, 4, 7, 9, 10` only (front blocks `5`, `5 4`, `5 4 3`, ...), so 5 is missed. **Lesson: a pattern guessed from 1 sample is a guess. Check it against every small case before you trust it.** Our final answer is "a reversed block, 1 pivot number, then a sorted block", and the pivot is what fills the gaps.

### Brute force

The plainest correct idea: try every line.

```
for each order p of 1..n:
    count the pairs i < j with p[i] > p[j]
    if the count is k: print p and stop
print -1
```

It is correct because it looks at every possible line. But there are `n!` lines: 40320 for `n = 8`, and for `n = 20` already about `2.4 · 10^18`. For `n = 10^5` it is hopeless. Each count also costs `O(n^2)`. Our brute force uses this for `n` up to 7 to check the fast solution on small tests.

There is a less silly slow idea, and it is the one the story suggests. Start from the sorted line, which has 0 inversions. Every swap of 2 neighbours that are in order adds exactly 1 inversion. So do `k` such swaps:

```
p = 1 2 ... n
repeat k times:
    find neighbours p[j] < p[j + 1] and swap them
```

Such neighbours exist until the line is fully reversed, which happens only after `n(n - 1)/2` swaps, so for a reachable `k` it never gets stuck. It is correct, but it does at least `k` steps, and `k` can be about `5 · 10^9`. If it scans from the left to find each pair, it is much worse. In C++ it runs more than 10 seconds on our large tests against a 1 second limit.

Where is the waste? Each swap moves 1 number 1 step. But we already know where every number should end up: we can spend up to `m - 1` inversions in 1 move by putting a number straight into its place.

### Optimal

Build the line from left to right. Keep 2 things:

- `m`: how many numbers are still free. We will see that the free numbers are always exactly `1, 2, ..., m`.
- `rest`: how many inversions we still need.

At the start `m = n` and `rest = k`. Then:

1. **While `rest ≥ m - 1`:** put `m`, the biggest free number, in the next place. It is bigger than all `m - 1` other free numbers, so it spends `m - 1` inversions. Set `rest = rest - (m - 1)` and `m = m - 1`. The free numbers are now `1..m` again.
2. **When `rest < m - 1`:** put `rest + 1` in the next place. It is the `(rest + 1)`-th smallest of `1..m`, so exactly `rest` smaller free numbers come after it: it spends exactly `rest`, and `rest` becomes 0.
3. **Then the other free numbers in increasing order.** A sorted block has no inversion inside it.

So every answer has this shape:

```
n, n - 1, ..., m + 1, rest + 1, then 1..m without rest + 1 in increasing order
```

Let's run Example 1, `n = 5`, `k = 5`:

| step | m | rest before | placed | spends | rest after |
|---|---|---|---|---|---|
| big | 5 | 5 | 5 | 4 | 1 |
| pivot | 4 | 1 | 2 | 1 | 0 |
| tail | | | 1 3 4 | 0 | 0 |

The line is `5 2 1 3 4`. And `n = 6`, `k = 12`: the 6 spends 5 (7 left), the 5 spends 4 (3 left), the 4 spends 3 (0 left). Now `m = 3` and `rest = 0 < 2`, so the pivot is `0 + 1 = 1`, then `2 3`. The line is `6 5 4 1 2 3`, the same as the sample.

And `n = 5`, `k = 10`: the 5, 4, 3, 2 spend 4, 3, 2, 1 (0 left). Now `m = 1` and `rest = 0 ≥ m - 1 = 0`, so the loop places 1 as well. The line is `5 4 3 2 1`. The loop condition `rest ≥ m - 1` with `m = 1` is `rest ≥ 0`, always true, so the last number is always placed by the loop when everything was spent exactly; then `m = 0` and there is no pivot.

And `n = 4`, `k = 0`: `rest = 0 < 3` right away, so the pivot is 1 and the tail is `2 3 4`. The sorted line.

**Why is it correct?** We must show 2 things: every placed number is a free one (so the output is a real line of 1 to `n`), and the total is exactly `k`.

- **The invariant `rest ≤ m(m - 1)/2`.** At the start this is `k ≤ n(n - 1)/2`, which holds because we printed -1 otherwise. In step 1 we have `rest ≥ m - 1`, and after it `rest - (m - 1) ≤ m(m - 1)/2 - (m - 1) = (m - 1)(m - 2)/2`, which is the same invariant for `m - 1`. So it holds at every step.
- **The pivot is free.** In step 2 `rest < m - 1`, so `rest + 1 ≤ m - 1 < m`, and `rest + 1 ≥ 1`. So `rest + 1` is one of `1..m`.
- **The count.** Each number placed in step 1 spends exactly `m - 1`, the pivot spends exactly `rest`, and the tail spends 0. These are the inversions where the left number of the pair is the one being placed, so every inversion is counted exactly once, by its left end. The spent amounts add up to `k`.
- **The loop cannot run out of numbers with `rest > 0`.** If `m` reached 0 with `rest > 0`, the invariant would say `rest ≤ 0`. So when the loop ends with `m = 0`, `rest` is 0.

This also proves the -1 rule from the other side: every `k` from 0 to `n(n - 1)/2` is reachable, so -1 is printed **exactly** when `k > n(n - 1)/2`.

> **Note:** "The largest first while you can afford it" is a classic greedy from one end. It works here because a place can spend **any** amount from 0 to `m - 1`, so the remainder can always be finished in 1 more place. When the amounts per step have gaps, such a greedy can fail.

**Another construction, from the other end.** Start from the sorted line and find the largest `L` with `L(L - 1)/2 ≤ k`. Reverse the first `L` numbers: `L, L - 1, ..., 1, L + 1, ..., n` has exactly `L(L - 1)/2` inversions. The leftover `d = k - L(L - 1)/2` is less than `L`, because `L(L + 1)/2 > k`. Now take the number `L + 1` and move it to the left, past `d` of the reversed numbers: it lands in front of `d` smaller numbers and adds exactly `d` inversions. For `5 5`: `L = 3` (3 inversions), `d = 2`, and `3 2 1 4 5` becomes `3 4 2 1 5`, which has `2 + 2 + 1 = 5` inversions. It is just as correct, and it also needs `n` to be at least `L + 1` when `d > 0` (true, because then `k < n(n - 1)/2`). We use the greedy from the left because its proof is 1 invariant and its code has no search for `L`. Both show the same lesson: **find a big block you understand, then fix the remainder with 1 number.**

**C++.**

```cpp
if (k > n * (n - 1) / 2) { out += "-1\n"; continue; }
long long m = n, rest = k;
while (m > 0 && rest >= m - 1) {
    rest -= m - 1;
    line.push_back(m);
    m--;
}
if (m > 0) {
    line.push_back(rest + 1);
    for (long long v = 1; v <= m; v++)
        if (v != rest + 1) line.push_back(v);
}
```

`n` is read as `long long`, so `n * (n - 1)` is computed in 64 bits. With `int n`, the product for `n = 10^5` is about `10^10` and wraps around before the division.

**Java.**

```java
if (k > n * (n - 1) / 2) { out.append("-1\n"); continue; }
long m = n, rest = k;
while (m > 0 && rest >= m - 1) {
    rest -= m - 1;
    line.add(m);
    m--;
}
if (m > 0) {
    line.add(rest + 1);
    for (long v = 1; v <= m; v++)
        if (v != rest + 1) line.add(v);
}
```

Here `n` is a `long` too. In Java an `int` product that overflows does not crash: `100000 * 99999 / 2` in `int` gives 704982704, and the program quietly prints -1 for a perfectly reachable `k = 3 · 10^9`.

**How would you write the checker?** This is a skill the chapter wants you to practise, because you should test your own constructions. For each race the checker:

1. Works out by itself whether an answer exists: `k ≤ n(n - 1)/2`. It does not trust the expected file for that.
2. If the output says -1, accepts only when no answer exists.
3. Otherwise reads exactly `n` tokens, checks each is an integer from 1 to `n`, and checks no number appears twice.
4. Counts the inversions and compares with `k`.

Counting with 2 loops is `O(n^2)`, about `5 · 10^9` steps for `n = 10^5`: too slow even for a checker. Use a Fenwick tree (or merge sort): walk the line from the left, and for each number ask "how many numbers already seen are bigger than me?". That is `O(n log n)`. Finally it rejects extra tokens after the last race. Our `checker.py` does exactly this.

**Complexity boxes.** The brute force is `O(n! · n^2)`, and the swap simulation is at least `O(k)`. Our greedy touches each number once: `O(n)` per race and `O(sum of n)` in all. We cannot do better, because we must print `n` numbers.

## Writing The Solution

Sanity checks before the code:

- Is the -1 test `k > n(n - 1)/2`, with `>` and not `≥`?
- Is `n(n - 1)/2` computed in 64 bits, with `n` itself 64-bit before the multiply?
- Does the loop use `rest ≥ m - 1` (so that a place spending exactly `m - 1` is taken)?
- Is the pivot `rest + 1`, not `rest`?
- Does the tail skip the pivot, so no number is printed twice?
- When everything is spent exactly, does the loop place the last number 1 (with `m - 1 = 0`) so the line has `n` numbers?
- Is the output built in 1 string per program, with 1 line per race?

**The values stay small.** Only `k` and `n(n - 1)/2` are big. The numbers we print are at most `10^5`, and `rest` after the first step is less than `n`. Still, keeping `m` and `rest` in the same 64-bit type as `k` avoids mixed-type surprises in `rest -= m - 1`.

**Test it against the brute force.** For a construction, the stress test does not compare outputs: the brute force may print a different right line. Instead, run your solution on random small `n` and `k`, and run the **checker** on its output. Also compare the "is it -1" answer with the brute force. Such a loop finds the `rest` vs `rest + 1` slip in seconds, because `k = 0` and small `k` appear all the time.

[[code-tabs]]

The C++ and Java code match step by step: the -1 test, the loop that places the biggest free number, the pivot, the sorted tail, and 1 output line per race. The C version writes straight into 1 output buffer. In JavaScript, `k ≤ 10^10` and `n(n - 1)/2 < 5 · 10^9` are far below `2^53`, so plain numbers are exact.

## Testing / Reflection

Let's run the code on Sample 1. Watch `m` and `rest`: each big number spends `m - 1`, and the pivot spends the remainder.

[[visual:k-swaps-line-dry-run]]

The 4 races give `5 2 1 3 4`, `1 2 3 4`, `-1` and `6 5 4 1 2 3`. In the first race the 5 spends 4 and the 2 spends the last 1. In the second race nothing is spent, so the pivot is 1 and the line is sorted. The third race stops at the -1 test. In the fourth race 3 big numbers spend `5 + 4 + 3 = 12` and the pivot 1 spends 0.

**Time complexity:** `O(n)` per race: every number is placed once, and the tail loop runs over at most `m` numbers. In all `O(t + sum of n)`, about `2 · 10^5` simple steps at the limits. The swap simulation needs up to `5 · 10^9` swaps.

**Space complexity:** `O(n)` for the line of 1 race, plus the output string.

Interesting observations:

- **Every count from 0 to `n(n - 1)/2` is reachable.** There are no gaps, which is why the only -1 case is a count that is too big.
- **A number's inversions are decided when it is placed.** "How many smaller numbers come after me" depends only on which numbers are still free, not on their order. That independence is what makes the greedy work.
- **The answer has a fixed skeleton.** A reversed block of the biggest numbers, 1 pivot, a sorted block. Many other lines are right too; this one is easy to build and easy to prove.
- **The proof is an invariant.** `rest ≤ m(m - 1)/2` holds at every step. Construction problems are often proved this way: show that "it is still possible" stays true after each move.
- **Only 2 numbers are big.** `k` and the bound need 64 bits; everything printed fits in a small `int`.

How we tested it:

- The brute force, which tries every line, checked every small test (n up to 7), including all middle counts for 4 students.
- `k = n(n - 1)/2` exactly, for small `n` and for `n = 10^5`, catches the `≥` slip in the -1 test.
- `k = n(n - 1)/2 + 1` and `k = 10^10` check the -1 side.
- `k = 0` and small `k` catch placing `rest` instead of `rest + 1`.
- `n = 10^5` with `k` between 704982705 and 4999950000 catches the bound computed in 32-bit `int`.
- `n = 10^5` with a random `k` (about `2.5 · 10^9`) and `k` just below the maximum make the swap simulation run far over the time limit.
- 10^4 races of 10 students each check many lines in 1 test and the output format.

Common mistakes:

- Printing -1 when `k` equals `n(n - 1)/2`.
- Computing `n * (n - 1) / 2` with `int n`: the product overflows before the division.
- Forgetting the pivot: stopping the greedy and printing the rest in order with inversions left over.
- Placing `rest` instead of `rest + 1`: 1 inversion short, or a 0 in the line.
- Printing the pivot twice, once as pivot and once in the sorted tail.
- Trying to make the output equal the sample.

Related problems in this chapter: `no-fixed-point-order` (a permutation with no number in its own place, built by a shift), `far-apart-neighbours` (a permutation with a property of neighbours, and a proof that small cases are -1) and `order-from-prefix-maxima` (rebuilding a permutation from its running maximum, again filling from the smallest free numbers).

Interview follow-ups:

- **Print the lexicographically smallest line with `k` inversions.** Go from the left and put the **smallest** free number `v` that still leaves the rest reachable: after spending `v - 1`, the remaining `rest - (v - 1)` must be at most `(m - 1)(m - 2)/2`. The answer is a sorted prefix, then 1 pivot, then a reversed block.
- **How many lines have exactly `k` inversions?** That is a counting problem: a DP over `n` where adding the number `n` at any of `n` places adds 0 to `n - 1` inversions. With prefix sums it runs in `O(n · k)`.
- **Given a line, how many neighbour swaps sort it?** Exactly its inversion count, which a Fenwick tree or merge sort counts in `O(n log n)`, the same tool our checker uses.
- **What if numbers may repeat?** Then equal numbers never form an inversion, the maximum becomes smaller, and the greedy works on the counts of each value instead of single numbers.
- **What if you may only move the student at the front?** Then the reachable counts change, and you would again start from small cases by hand.

**Revision card:** at most `n(n - 1)/2` inversions, so print -1 above it; a number that is the `j`-th smallest of the free ones makes `j - 1` inversions; place the biggest while `rest ≥ m - 1`, then `rest + 1`, then the rest in order; 64-bit for `k`.

**In a construction problem, first find what one move can spend and prove a bound that cannot be beaten; when one move can spend any amount up to its limit, a greedy from one end that spends the most it can reaches every value below the bound.**
