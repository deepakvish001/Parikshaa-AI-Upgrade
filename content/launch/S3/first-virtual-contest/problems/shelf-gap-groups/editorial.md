## Problem

**There are `t` shops. Each has `n` jar heights `a_i` and a number `d`. Split the jars into the fewest shelves so that on every shelf the tallest jar minus the shortest jar is at most `d`, and print the number of shelves.**

```
Input:
3
6 3
8 1 15 4 9 2
1 7
5
5 0
3 3 1 3 1

Output:
3
1
2
```

In the first shop the sorted heights are `1 2 4 8 9 15`. The shelves `1 2 4`, `8 9` and `15` all have a spread of at most 3, and 2 shelves cannot do it. The second shop has 1 jar. In the third shop `d = 0`, so only equal jars may share a shelf: 1 shelf for the `1`s and 1 for the `3`s.

## Understand The Problem

**Reading the statement.** This is A3, the first problem of the set that needs a real idea and a short proof. Plan about 15 minutes. 4 phrases decide it: **any way** (the input order is not the shelf order), **tallest minus shortest** (the spread of a whole shelf, not of neighbours), **fewest shelves**, and the limits **`a_i, d ≤ 2·10^9`**.

The story: Raghav fits adjustable shelves in kirana shops in Lucknow. Each shelf is set to its tallest jar, so a short jar on a tall shelf wastes space. The owner allows a shelf only if its tallest jar is at most `d` micrometres taller than its shortest. Without the story: split a multiset of numbers into the fewest groups with `max − min ≤ d` in each.

The phrases, 1 by 1:

- **"The jars can be put on the shelves in any way".** A shelf is any set of jars. The order of the input does not matter at all, so we are free to sort.
- **"Tallest jar − shortest jar ≤ `d`".** The condition is about the whole shelf. 3 jars `10 13 16` with `d = 3` are not allowed together, even though each step is 3: the spread is 6.
- **"Fewest shelves".** We print 1 number. Every jar on its own shelf always works, so the answer is between 1 and `n`.
- **`1 ≤ a_i ≤ 2·10^9`, `0 ≤ d ≤ 2·10^9`.** Each value fits in a 32-bit `int`, whose largest value is 2147483647. But a height plus `d` can reach 4·10^9, which does not.

The misreadings behind the wrong solutions:

- Putting jars on shelves in the order they arrive, without sorting.
- Comparing each jar with the previous jar instead of with the shortest jar of its shelf.
- Writing `a[i] > start + d` with `int`, so the sum wraps around.

> **Note:** "In any way", "any order", "you may rearrange": these words mean the input order is noise. Your first move should be to sort, and your second to ask what the smallest element must do.

The shape of the solution:

```
read t -> for each shop: read n, d, a -> sort -> greedy shelves from the shortest jar -> print the count
```

## Coming Up With The Solution

> **Note:** Set A, problem A3. Suggested time: 15 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve. In a real round, A3 is often where the leaderboard spreads out: a greedy that "feels right" without a 1-minute proof is how people lose 20 minutes here.

Sort the heights: `b_1 ≤ b_2 ≤ ... ≤ b_n`. Look at the shortest jar `b_1`. It is on some shelf. Every jar on that shelf is at least `b_1` (nothing is shorter) and at most `b_1 + d` (the spread rule). So the shelf of `b_1` can only hold jars from the range `[b_1, b_1 + d]`.

**The greedy:** put **every** jar with height at most `b_1 + d` on the shelf of `b_1`. Remove them, and repeat with the shortest jar that is left.

**Why is this never worse? An exchange argument.** Take any best split into shelves. Let `S` be the shelf that holds `b_1`. Suppose some jar `x` with `x ≤ b_1 + d` sits on another shelf `T`. Move `x` from `T` to `S`:

- `S` stays valid: all its jars, including `x`, lie between `b_1` and `b_1 + d`.
- `T` stays valid: removing a jar never makes a spread larger. If `T` becomes empty, we even save a shelf.

So the number of shelves does not grow. Repeat until every jar up to `b_1 + d` is on `S`. Now `S` is exactly the greedy's first shelf, and the rest of the jars form a smaller problem of the same kind, on which the same argument works again. By induction, the greedy uses no more shelves than the best split. It is optimal.

In sorted order, the greedy's first shelf is a prefix of the array: all jars up to `b_1 + d`. So the whole algorithm is a single scan.

```
sort a
shelves = 0
for each jar x in sorted order:
    if shelves == 0 or x - start > d:
        shelves = shelves + 1
        start = x            // the shortest jar of the new shelf
print shelves
```

**Example 1:** `8 1 15 4 9 2`, `d = 3` → 3.

**Why this example?** The input is shuffled. Sorted it is `1 2 4 8 9 15`. A shelf opens at 1 and takes jars up to 4: `1 2 4`. Then 8 opens a shelf up to 11: `8 9`. Then 15 opens the third. In input order the jars 8 and 9, or 1 and 2, are far apart, and a program that does not sort cannot put them together.

**Example 2:** `10 13 16`, `d = 3` → 2.

**Why this example?** Every step is exactly `d`, but the spread of all 3 is 6. The shelf of 10 takes 13 (13 − 10 = 3) but not 16 (16 − 10 = 6). So 2 shelves: `10 13` and `16`. A program that checks only `16 − 13 ≤ 3` puts all 3 together and prints 1.

**Example 3:** `3 3 1 3 1`, `d = 0` → 2.

**Why this example?** With `d = 0` a shelf holds only equal jars, so the answer is the number of different heights. The greedy handles it without a special case: the `1`s go on the first shelf, and the first `3` gives 3 − 1 = 2 > 0, so it opens the second.

**Example 4:** heights `1500000000` and `1600000000`, `d = 10^9` → 1.

**Why this example?** The spread is 10^8, far below `d`, so 1 shelf. But `1500000000 + 10^9` = 2500000000, which is more than 2147483647. In a 32-bit `int` that sum wraps around to a negative number, and `1600000000 > negative` is true, so a program in `int` opens a second shelf.

Edge cases, before any code:

- `n = 1`: 1 shelf.
- All jars equal: 1 shelf, for any `d`, even `d = 0`.
- `d = 0`: the number of different heights.
- `d` at least the largest spread: 1 shelf.

### Brute force

Without any greedy idea, we can still solve tiny shops exactly. For every subset of jars, mark it good if its tallest minus shortest is at most `d`. Then compute `best[mask]`, the fewest good subsets that cover the jars in `mask`: try every good subset that contains the lowest jar of `mask`, and add 1 to the best for the rest.

```
for every mask: good[mask] = (max - min of the jars in mask) <= d
best[0] = 0
for every mask > 0:
    low = lowest jar in mask
    best[mask] = min over good sub ⊆ mask containing low of best[mask - sub] + 1
answer = best[all jars]
```

It runs over all pairs of a mask and a sub-mask: about 3^`n` steps. Fine for `n` ≤ 12, hopeless for 2·10^5. Its value is that it does not trust the greedy, so it can test it.

### Optimal

The sorted greedy above. Sorting costs O(`n log n`), and the scan costs O(`n`).

Let's run it on sample 2, shop 1: `130 100 105 141`, `d = 10`. Sorted: `100 105 130 141`. At 100 no shelf exists, so shelf 1 opens with `start = 100`. 105 − 100 = 5 ≤ 10: it joins. 130 − 100 = 30 > 10: shelf 2 opens, `start = 130`. 141 − 130 = 11 > 10: shelf 3 opens. Answer 3.

**Wrong turn 1: no sort.** The story describes jars arriving at a shop, so it is tempting to fill shelves as they come: keep the shortest and tallest jar of the current shelf, and open a new 1 when the next jar breaks the rule. **But this gives the wrong answer!** On `8 1 15 4 9 2` with `d = 3`: 8 opens a shelf; 1 is 7 away, so it opens another; 15 opens a third; then 4 is far from 15, 9 is far from 4, and 2 is far from 9, so each of them opens 1 more: 6 shelves instead of 3. The statement said "in any way"; the input order is not a constraint.

**Wrong turn 2: compare with the previous jar.** After sorting, a very natural loop is `if a[i] - a[i-1] > d: shelves++`. It looks like the same greedy, but it measures the wrong thing. The rule is about the shortest jar of the shelf, and small steps add up: `10 13 16` with `d = 3` has steps of 3, so this loop keeps all 3 on 1 shelf, whose spread is 6. This bug is nasty in a contest because both samples pass: in them, every group of close jars happens to be short. Our hidden tests have long chains of heights that rise in steps of at most `d`.

**Wrong turn 3: `start + d` in `int`.** Heights and `d` each fit in `int`, so a C++ or Java solution may read everything as `int` and test `a[i] > start + d`. With `start` and `d` near 2·10^9 the sum is near 4·10^9 and overflows. In Java it wraps to a negative number; in C++ signed overflow is undefined behaviour and usually does the same. Then every jar looks too tall and gets its own shelf. Our tests have heights and `d` near 2·10^9.

There are 2 easy fixes. Use 64-bit numbers (`long long`, `long`) for heights, `start` and `d`. Or write the test as a difference, `a[i] - start > d`: in sorted order `a[i] ≥ start`, and both are at most 2·10^9, so the difference is between 0 and 2·10^9 and fits. Our references do both, which costs nothing.

> **Note:** For every `+` and `*` in a condition, ask "how big can this get?". 2 values that each fit in `int` do not make a sum that fits. Rewriting `x > s + d` as `x - s > d` is a classic way to keep a comparison inside the range, but only when you know `x - s` cannot be negative and large.

**C++.** Read into `vector<long long>`, `sort(a.begin(), a.end())`, and keep `start` and `d` as `long long`. The count of shelves fits in `int`. With up to 2·10^5 numbers, `cin` with `ios::sync_with_stdio(false)` is fast enough.

**Java.** `Arrays.sort` on a `long[]` is fine here. On sites where other people can submit tests against your code, a sort of primitives can be attacked with a special order that makes it slow; shuffling the array before sorting, or sorting a `Long[]`, avoids that. Read with a byte buffer or `StreamTokenizer`; note that `StreamTokenizer` reads numbers as `double`, which is exact for values up to 2^53, so 2·10^9 is safe.

**Python.** `sorted(map(int, ...))` and a plain loop are fast enough for 2·10^5 numbers. Python integers never overflow, so wrong turn 3 cannot happen, but wrong turns 1 and 2 can.

## Writing The Solution

Before typing, check:

- Is the array sorted before the scan?
- Is each jar compared with `start`, the first jar of its shelf, not with the previous jar?
- Are `start`, `d` and the heights 64-bit, or is the test written as a difference?
- Are `shelves` and `start` reset for every shop?

[[code-tabs]]

All 5 versions sort the heights and make 1 pass. A new shelf opens when there is no shelf yet or when the jar is more than `d` above the current shelf's first jar; that jar becomes the new `start`. Each shop adds 1 number to the output, printed once at the end.

## Testing / Reflection

Let's watch the Python version on sample 2: `130 100 105 141` with `d = 10`, then 2 jars of `2000000000` with `d = 0`.

[[visual:shelves-dry-run]]

In shop 1 shelves open at 100, 130 and 141. The jar 105 never opens a shelf: it is only 5 above 100. In shop 2 the first jar opens shelf 1, and the second jar is 0 above it, which is allowed even with `d = 0`. The answers are 3 and 1.

The edge cases by hand:

- 1 jar: shelf 1 opens, answer 1.
- `7 7 7 7 7` with `d = 0`: every difference is 0, answer 1.
- `1 2 3 4 5` with `d = 0`: every jar opens a shelf, answer 5.
- `1 6 11 16` with `d = 5`: shelves `1 6` and `11 16`, answer 2.

Then a stress test against the brute force:

```
for i in $(seq 1 300); do
  echo "$i 0 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small tests have up to 9 jars with heights from 1 to 20 and `d` from 0 to 6, so chains and shuffles are common. Our greedy agreed with the brute force on all 300. The "no sort" version differed on most of them and the "previous jar" version on about half. The `int` version agreed on all 300, because small numbers never overflow; only our large tests catch it.

> **Note:** A stress test with small numbers proves the idea, not the types. Always add a few hand-made tests at the very top of the limits, here heights and `d` of 2·10^9, to check that the program survives them.

**Time complexity:** O(`n log n`) per shop for the sort, O(sum of `n` · log) in total; the scan itself is O(`n`).

**Space complexity:** O(`n`) for the array.

Interesting observations:

- **Ask what the smallest element must do.** Its group is limited to `[b_1, b_1 + d]`, and that fact alone gives the greedy.
- **The exchange argument has 1 key line:** removing an element from a group never breaks the group. Whenever that is true for your condition, "fill the first group as much as possible" is a strong candidate.
- **Neighbour steps are not group spreads.** A rule about the whole group must be checked against the group's first element.

How we tested it:

- The brute force solves tiny shops over all subsets, with no greedy idea.
- Shuffled inputs catch the missing sort.
- Long chains of steps of at most `d` catch the previous-jar comparison.
- Heights and `d` near 2·10^9 catch `start + d` in `int`.
- A shop of 2·10^5 small heights and 10^4 short shops check the speed and the resets.

Common mistakes:

- Not sorting.
- Comparing with the previous jar.
- `start + d` in a 32-bit `int`.
- Forgetting to reset `shelves` and `start` for each shop.

In a live contest, the mistake most likely to cost a penalty here is wrong turn 2: it passes both samples, it looks exactly like the greedy, and the verdict is wrong answer on the first test with a chain. Before you submit, try `10 13 16` with `d = 3` and expect 2.

Related problems in this chapter: `pair-total-count` (another sorted array where the right comparison decides everything) and, from the sorting chapter, `min-max-pair-sum` (sorting first, then a greedy with a proof).

Interview follow-ups:

- **What if each shelf can hold at most `k` jars?** The same exchange argument still works for the shortest jar, but now its shelf takes at most `k` jars from the range: take the `k` shortest. So the scan also opens a new shelf when the current 1 is full.
- **What if we must print which jar goes on which shelf?** Sort indices by height instead of heights, and record the shelf number of each index during the scan.
- **What if `d` is not given, and instead we must use exactly `m` shelves and make the largest spread as small as possible?** Binary search on `d`: for a candidate `d`, the greedy tells how many shelves are needed, and that number never grows when `d` grows.
- **What if the jars arrive 1 by 1 and must be placed at once, without knowing the future?** Then no algorithm can promise the minimum. The offline greedy needs the sorted order, which is a good reason to read "in any way" carefully.

**Revision card:** sort; a shelf opens at the shortest jar left and takes every jar up to `start + d`; repeat. Proof: the shortest jar's shelf may take every jar `≤ b_1 + d`, because moving a jar out of another shelf never breaks it. Traps: no sort, comparing with the previous jar (`10 13 16`, `d = 3` needs 2 shelves), and `start + d` overflowing a 32-bit `int`.

**Sort first, let the shortest jar claim everything within `d` of it, and measure every jar against its shelf's first jar.**
