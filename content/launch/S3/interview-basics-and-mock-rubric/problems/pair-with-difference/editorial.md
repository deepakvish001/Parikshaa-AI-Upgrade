## Problem

**Given `n` balances and a number `k`, count the pairs of positions `i < j` whose balances differ by exactly `k`.**

```
Input:
6 2
3 -1 1 5 3 -3

Output:
6
```

The 6 pairs are 3 and 1, 3 and 5, -1 and 1, -1 and -3, and the second 3 with 1 and with 5.

## Understand The Problem

This problem is an interview warm-up. The interviewer gives 3 lines of text and waits. The rubric has 4 parts: problem solving, coding, communication and testing. A candidate who starts typing at once loses points on 3 of them before the first bug. So we start the way the chapter taught: we ask the clarify questions first, out loud, and answer each one from the statement.

**Questions to ask first.**

1. **Input format: what exactly is given?** The first line has `n` and `k`. The second line has `n` balances. A balance is an amount in paise. So we read 2 numbers, then `n` numbers.
2. **Ranges: how big can things get?** `n` is up to 80000. Each balance is from -2·10^9 to 2·10^9, and `k` is from 0 to 2·10^9. Each value fits in a 32-bit `int` (up to 2147483647). But `x + k` can reach 4·10^9, and that does not fit. This question uncovers the first overflow trap.
3. **Can the values be negative?** Yes: an overdraft is negative. So any trick that uses a balance as an array index is out. A difference of 2 negative values must also be handled: `|-1 - (-3)| = 2`.
4. **Can balances repeat?** Yes. 2 accounts with the same balance are still 2 accounts. Each one makes its own pairs. In the sample, 3 appears twice, and both copies pair with 1 and with 5.
5. **Can `k` be 0?** Yes. Then a pair is 2 accounts with the **same** balance. This is the question most candidates never ask, and it is the case that breaks the most code.
6. **Output format: what do we print?** 1 integer, the count. How big can it be? If all 80000 balances are equal and `k = 0`, every pair counts: 80000 · 79999 / 2 = 3199960000. That is more than 2147483647. So the count is 64-bit. This question uncovers the second overflow trap.
7. **Expected complexity?** With `n = 80000` there are about 3.2·10^9 pairs. Checking each one is too slow for 1 second. The interviewer wants about `n log n`.
8. **Is (i, j) the same pair as (j, i)?** Yes: we count positions with `i < j`, so each pair once.

> **Note:** Saying these questions out loud is not a delay. It is how you score on communication, and 3 of the 8 answers (`k = 0`, the 64-bit count, the 64-bit `x + k`) decide whether your code is right at all.

Here is how the start of the interview can sound, in 4 sentences: "So I count pairs of positions, not pairs of values, and repeats count separately. Values can be negative and reach 2·10^9, so I will do the arithmetic in 64 bits. When `k` is 0, a pair is 2 equal balances. The answer can pass 2^31, so it is a 64-bit number too." The interviewer has not seen a line of code yet, and you have already shown that you read the problem the way a careful engineer reads a ticket.

The shape of the solution, before we know it:

```
read n, k and the balances -> count pairs at distance exactly k -> print 1 number
```

## Coming Up With The Solution

Now we think aloud, from the slowest correct idea to a fast one, and we work examples by hand first.

**Example 1:** `n = 6, k = 2`, balances `3 -1 1 5 3 -3` → `6`.

**Why this example?** It has negative values and a repeated value. Sort it first so the pairs are easy to see: `-3 -1 1 3 3 5`. Now walk the values and look 2 to the right:

```
-3 -> -1 : 1 · 1 = 1 pair
-1 ->  1 : 1 · 1 = 1 pair
 1 ->  3 : 1 · 2 = 2 pairs   (3 appears twice)
 3 ->  5 : 2 · 1 = 2 pairs
 5 ->  7 : 7 is missing, 0 pairs
```

Total 1 + 1 + 2 + 2 = 6. Notice the multiplication. If a balance `v` appears `c` times and `v + k` appears `d` times, they make `c · d` pairs. We never need to look at single accounts.

**Example 2:** `n = 5, k = 0`, balances `7 7 -2 7 -2` → `4`.

**Why this example?** It is the `k = 0` case. Now a pair is 2 equal balances. The value 7 appears 3 times, so it makes 3 · 2 / 2 = 3 pairs. The value -2 appears 2 times: 1 pair. Total 4. Look what the rule from Example 1 would do here: the partner of 7 is 7 + 0 = 7, the same group, and `c · d` becomes 3 · 3 = 9. That counts each account with itself, and each real pair twice.

**Example 3:** `n = 3, k = 1000000000`, balances `2000000000 -1294967296 1000000000` → `1`.

**Why this example?** It is built to catch 32-bit arithmetic. The only real pair is 2000000000 and 1000000000. But 2000000000 + 1000000000 = 3000000000 does not fit in an `int`. In 32 bits it wraps to 3000000000 - 4294967296 = -1294967296, and that balance is in the list. Code that computes the partner in `int` finds a pair that does not exist and prints 2.

Edge cases from the questions, written down before any code:

- `n = 1`: no pairs, print 0.
- `k = 0` and all values different: 0.
- `k = 0` and all 80000 values equal: 3199960000, past `int`.
- `k > 0` and all values equal: 0.
- Values at -2·10^9 and 2·10^9 with `k = 2·10^9`: `|2·10^9 - (-2·10^9)| = 4·10^9`, not `k`.
- `k` larger than any difference: 0.

### Brute force

Say it out loud first: "The simplest correct thing is to check every pair." 

```
count = 0
for i = 1 .. n:
    for j = i + 1 .. n:
        if |a_i - a_j| == k: count = count + 1
print count
```

It is clearly correct: it is the definition. It handles `k = 0` and repeats without any thought, because it looks at positions, not values. That makes it our checker for the stress test. Note the 2 things it still needs: the difference must be computed in 64 bits, and the count must be 64-bit.

Now state its cost, because the interviewer will ask: `n · (n - 1) / 2` checks, about 3.2·10^9 at `n = 80000`. In C++ that is several seconds. In Python it is many minutes.

### Optimal

Think aloud about what the brute force wastes. For a fixed `a_i`, it scans all `n` values looking for 2 specific ones: `a_i + k` and `a_i - k`. Looking up a value is exactly what sorting (or a hash map) makes fast.

Plan, step by step:

1. **Sort the balances.** Now equal balances sit next to each other.
2. **Group them.** Walk the sorted list and build 2 lists: `vals` (each different balance once) and `cnts` (how many accounts have it).
3. **For `k > 0`, look only to the right.** For each group `v`, the partner is `v + k`. We do not also look for `v - k`: that pair is found when we stand on the smaller value. This is how each pair is counted once. Add `cnt(v) · cnt(v + k)`.
4. **For `k = 0`, stay inside the group.** A group of `c` equal balances gives `c · (c - 1) / 2` pairs: choose 2 of the `c` accounts.
5. **Find `v + k` with a second pointer.** As `v` grows, `v + k` grows too. So the pointer `j` that finds `v + k` only moves right. Over the whole run it moves at most once per group.

```
sort a; build vals, cnts
ans = 0; j = 0
for i over the groups:
    c = cnts[i]
    if k == 0: add = c * (c - 1) / 2
    else:
        target = vals[i] + k
        move j right while vals[j] < target
        add = c * cnts[j] if vals[j] == target else 0
    ans = ans + add
print ans
```

Why is it correct? Take any pair of positions with `|a_i - a_j| = k`. If `k > 0`, the 2 balances are different: call the smaller one `v`, so the other is `v + k`. That pair is counted exactly once, in the product `cnt(v) · cnt(v + k)`, when the loop stands on group `v`. It is not counted from group `v + k`, because from there we look only at `v + 2k`. If `k = 0`, the 2 balances are equal, so they are in the same group, and `c · (c - 1) / 2` counts every unordered pair inside it once. Nothing else is counted. So the sum is exactly the brute force answer.

On Example 1 the groups are `-3:1, -1:1, 1:1, 3:2, 5:1`, and the adds are 1, 1, 2, 2 and 0. Total 6. Here is the pointer, step by step. Positions count groups from 0:

```
i = 0, v = -3, target -1: j moves 0 -> 1, finds -1, add 1 · 1
i = 1, v = -1, target  1: j moves 1 -> 2, finds  1, add 1 · 1
i = 2, v =  1, target  3: j moves 2 -> 3, finds  3, add 1 · 2
i = 3, v =  3, target  5: j moves 3 -> 4, finds  5, add 2 · 1
i = 4, v =  5, target  7: j moves 4 -> 5, past the end, add 0
```

`j` moved 5 times in total, never back. That is why the loop after sorting is O(n) and not O(n^2): the inner `while` looks nested, but all of its steps together add up to at most the number of groups.

**Wrong turn 1: treat `k = 0` like any other `k`.** The rule "add `cnt(v) · cnt(v + k)`" is so clean that it is tempting to use it for every `k`. **But this gives the wrong answer!** On Example 2 it prints 13 instead of 4: 3 · 3 for the value 7 and 2 · 2 for the value -2. A candidate who skipped question 5 writes exactly this, and every test with `k > 0` passes.

**Wrong turn 2: count with an `int`.** The method is right, but `ans` is an `int`. With 80000 equal balances and `k = 0` the answer 3199960000 wraps to -1095007296: in 32 bits a number is kept modulo 2^32 = 4294967296, and 3199960000 - 4294967296 = -1095007296. A candidate who skipped question 6 never notices, because the samples have small answers. A negative count is at least easy to spot; a wrapped count that stays positive is not, so do not rely on "it looks odd".

**Wrong turn 3: compute the partner in `int`.** In Java, `cnt.get(x + k)` with `int x` and `int k` wraps silently. On Example 3 it prints 2: it finds the fake partner -1294967296. In C++ the same overflow is undefined behaviour, which is worse: the result can change with the compiler flags. This is the trap from question 2.

**Wrong turn 4: look both ways.** Adding `cnt(v - k)` as well as `cnt(v + k)` counts every pair twice when `k > 0`. If you notice it and divide by 2 at the end, it works for `k > 0`. But for `k = 0` the halving does not fix the self-pairs. Looking only right is simpler.

**Wrong turn 5: use the balance as an array index.** "Make an array `cnt[value]`" works for marks out of 100. Here balances are negative and reach 2·10^9. That is question 3.

> **Note:** Every wrong turn above matches 1 clarify question that was skipped. That is the real reason interviewers reward the questions: they predict the bugs.

**A hash map works too.** Count each balance in a `HashMap` (Java) or `unordered_map` (C++), then for each key `v` add `cnt[v] · cnt[v + k]`, with the same `k = 0` rule. That is expected O(n). We use sorting because it has no worst case to worry about, and the pointer walk is easy to explain on a whiteboard.

**C++.** Read the balances into `long long`, sort with `sort`, and keep `target`, `c`, `add` and `ans` as `long long`. `c * cnts[j]` is then a 64-bit product, and it can reach 40000 · 40000 = 1.6·10^9 on its own.

**Java.** Use `long[]` and `Arrays.sort`. Read with `BufferedReader` and `StringTokenizer`, never `Scanner`: 80000 numbers through `Scanner` is slow. `long target = vals[i] + k` is safe only because `vals` is a `long[]`; with `int` values you would need `(long) vals[i] + k`.

**Python and JavaScript.** Python integers never overflow. In JavaScript every value here stays far below 2^53, so plain numbers are exact. A `Float64Array` sorts numbers correctly; a plain array's `sort()` would compare them as strings.

## Writing The Solution

In an interview, say the plan in 2 sentences before typing: "I sort, group equal balances, and for each group I add `cnt(v) · cnt(v + k)`, or `c · (c - 1) / 2` when `k` is 0. Everything is 64-bit." Then type it in the same order. Sanity checks before you run it:

- Is the `k == 0` branch there, and does it use `c · (c - 1) / 2`, not `c · c`?
- Are `target`, `add` and `ans` 64-bit?
- Does `j` only move right, so the loop is O(n) after sorting?
- Does the code read exactly `n` balances after `n` and `k`?

[[code-tabs]]

The C++ code sorts a `vector<long long>`, builds `vals` and `cnts`, and runs the loop with 1 pointer. The Java code is the same with `long[]` arrays and a group count `g`. The Python code builds the 2 lists from the sorted balances and does the same loop.

## Testing / Reflection

First, let's watch the code on sample 1.

[[visual:pairs-dry-run]]

The sorted balances are `-3 -1 1 3 3 5`, so there are 5 groups. Group -3 has 1 account and its partner -1 has 1: add 1. Group -1 finds 1: add 1, total 2. Group 1 finds 3, which has 2 accounts: add 2, total 4. Group 3 has 2 accounts and finds 5: add 2, total 6. Group 5 looks for 7 and finds nothing: add 0. The program prints 6.

**How to test it.** In an interview, the testing part of the rubric is scored on what you test, not on how much. Turn each clarify answer into 1 test:

- `k = 0` with repeats: `7 7 -2 7 -2` must give 4, not 13.
- `k = 0` with all values different: `1 2 3 4 5` gives 0.
- `k > 0` with all values equal: `1 1 1 1` with `k = 3` gives 0.
- Negative values: `-8 -4 0 4 8` with `k = 4` gives 4.
- The partner overflow: Example 3 must give 1, not 2.
- The count overflow: 80000 equal balances with `k = 0` must give 3199960000.
- `n = 1`: 0.
- `k` bigger than every difference: 0.

Think about this with the OA format in mind. An online assessment gives partial scores: each hidden test is worth a few points. The wrong solutions above do not lose everything. The `k = 0` bug loses only the tests with `k = 0`, maybe a third of them. The `int` count loses 1 or 2 tests. The brute force loses only the large tests. In an OA that is a score of 60 or 70 instead of 100, and you never see why. In an interview the same bugs cost more, because the interviewer asks "what happens when `k` is 0?" and watches you discover it live.

Then the stress test: many tiny random tests, the brute force against the fast code.

```
for i in $(seq 1 500); do
  echo "$i 8 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  python3 reference.py < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

The small mode uses balances from -10 to 10 and `k` from 0 to 5, so `k = 0`, repeats and negatives come up all the time. Our solution agreed with the brute force on all 500. The version that treats `k = 0` like other values failed on the very first seed with `k = 0`.

> **Note:** A stress test with small values finds the `k = 0` bug, but it never finds the overflow bugs: small values do not overflow. For those you need hand-made tests near the limits. Plan both kinds.

**Time complexity:** O(n log n) for the sort; the grouping and the pointer walk are O(n).

**Space complexity:** O(n) for the balances and the groups.

Interview follow-ups:

- **What if we must print the pairs, not count them?** The count can be 3.2·10^9, so first ask how many there can be. If the output is small, walk the same groups and print positions.
- **What if `k` can be negative?** `|a_i - a_j| = k` has no solution for `k < 0`, so print 0. Asking is still better than assuming.
- **What if the balances arrive 1 by 1 and we must answer after each one?** Keep a hash map of counts. When `x` arrives, add `cnt[x - k] + cnt[x + k]` (or `cnt[x]` when `k = 0`) before inserting `x`.
- **What if there are many questions, each with its own `k`?** Sort and group once. Each question is then 1 pointer walk over the groups, O(n) per question, with no new sort.
- **What if we count pairs with difference at most `k`?** Sort, and for each `i` move a pointer to the last value at most `a_i + k`. The same 2 pointers, a different count.

**Revision card:** sort, group equal values, and add `cnt(v) · cnt(v + k)` for `k > 0` or `c · (c − 1) / 2` for `k = 0`. 64-bit partner, 64-bit count, O(n log n).

**Before you write a line, ask about `k = 0`, negatives, repeats and the size of the answer: each question you skip is a bug you will write.**
