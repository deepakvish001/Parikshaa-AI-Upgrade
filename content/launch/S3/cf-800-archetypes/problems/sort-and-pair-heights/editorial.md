## Problem

**For each of `t` test cases, split `2n` numbers into `n` pairs so that the largest difference inside a pair is as small as possible, and print that smallest possible largest difference.**

```
Input:
3
2
1520 1400 1540 1500
1
1650 1600
3
1700 1700 1700 1700 1700 1700

Output:
100
50
0
```

In the first evening, sort the heights: `1400 1500 1520 1540`. Pair `1400` with `1500` (difference 100) and `1520` with `1540` (difference 20). The largest is 100, and no other split does better. The second evening has only 1 pair. In the third, all dancers are equally tall.

## Understand The Problem

In our own words: we have an even number of integers. We must group them into pairs, and every number is used exactly once. For each pair we look at the difference of its 2 numbers. Among all pairs, take the largest difference. We want a pairing that makes this largest difference as small as possible, and we print that value.

The phrases that matter:

- **"every dancer is in exactly 1 pair".** Nobody sits out, and nobody dances in 2 pairs. With `2n` dancers we always get exactly `n` pairs.
- **"the largest height difference over all pairs as small as possible".** This is a "minimise the maximum" goal. We do not care about the sum of the differences, only about the worst pair. A plan with 1 bad pair and many perfect pairs is worse than a plan with all pairs a little off. For example, differences 0, 0 and 90 (largest 90) lose to differences 40, 40 and 40 (largest 40).
- **"only this value is printed, not the pairs".** We do not have to show the pairing. Different pairings can reach the same value, and we print just the value.
- **"`1 ≤ h_i ≤ 3000`" and "the sum of `2n` is at most 2 · 10^5".** Differences are at most 2999, so there is no overflow anywhere. The limit on `n` is what matters: 1 evening can have 2 · 10^5 dancers.

The budget: how many pairings are there? For 4 dancers there are 3. For 6 there are 15, for 10 there are 945, and for 20 there are already over 650 million. For 2 · 10^5 dancers the number is beyond imagination. So we cannot look at pairings. We need a rule.

Where do these counts come from? The first dancer can take any of the other `2n - 1` dancers as a partner. Then the first dancer still alone has `2n - 3` choices, then `2n - 5`, and so on. For 4 dancers that is 3 · 1 = 3, for 6 it is 5 · 3 · 1 = 15, and for 10 it is 9 · 7 · 5 · 3 · 1 = 945. The product grows faster than any power of 2.

This chapter sorts easy problems into families. This 1 is a **sorting** problem: the input is a bag of numbers in no useful order, and the question is about which numbers are close to each other. "Close to each other" is exactly what sorting makes visible.

> **Note:** The first question to ask in a sorting problem: if the numbers stood in order, from smallest to largest, what would a good answer look like? Very often the answer uses neighbours in sorted order.

## Coming Up With The Solution

**The first question to ask:** if the dancers stood in a line from shortest to tallest, who should the shortest dancer dance with?

The shortest dancer must have some partner, and every partner is at least as tall as the dancer next in line. So the best partner for the shortest dancer is the next one in line. Then the same thought applies to the dancers who are left. This suggests: sort, and pair neighbours `(h[0], h[1])`, `(h[2], h[3])`, and so on. We test this on small cases by hand.

**Example 1:** `1520 1400 1540 1500` → 100.

**Why this example?** It is the first sample, and the input is not sorted. Sorted, it is `1400 1500 1520 1540`. There are only 3 pairings of 4 dancers:

| pairing | differences | largest |
|---|---|---|
| (1400, 1500), (1520, 1540) | 100, 20 | 100 |
| (1400, 1520), (1500, 1540) | 120, 40 | 120 |
| (1400, 1540), (1500, 1520) | 140, 20 | 140 |

Pairing neighbours wins with 100. Notice also what the input order would give: `(1520, 1400)` and `(1540, 1500)`, which is the second row, 120. We must sort first.

**Example 2:** `1 2 10 11` → 1.

**Why this example?** Sorted neighbours give `(1, 2)` and `(10, 11)`, both with difference 1. The gap between 2 and 10 is 8, the largest gap in the sorted line, but it is **between** 2 pairs, not inside 1. This example will matter for the tempting wrong turn below.

**Example 3:** `1300 1450 1450 1460 1600 1610` → 150.

**Why this example?** It is sample 2, sorted. Neighbour pairs are `(1300, 1450)`, `(1450, 1460)`, `(1600, 1610)`, with differences 150, 10 and 10. The answer 150 feels big. Can we avoid pairing 1300 with 1450? The dancer of 1300 needs some partner, and every other dancer is at least 1450. So 150 is forced. A good check on our idea: the worst pair is forced by the shortest dancer.

**Example 4:** `10 10 10 20 20 20` → 10.

**Why this example?** 3 dancers of 10 and 3 of 20. However we pair them, the 3 short dancers cannot all pair among themselves, because 3 is odd. So at least 1 pair is `(10, 20)`, and the answer is at least 10. Neighbour pairs `(10, 10)`, `(10, 20)`, `(20, 20)` give exactly 10. This "odd group" thought is the whole proof, as we will see.

**Example 5:** `1600 1650` → 50, and `7 7` → 0.

**Why this example?** With `n = 1` there is only 1 pairing. Our rule should simply print the 1 difference.

Is the first thought, "the shortest dancer should take the next one in line", already a proof? Not quite. It shows that this choice is best for the shortest dancer alone. But maybe taking that partner hurts someone else later, and a different choice would make the worst pair smaller. Greedy thoughts like this one are often right, and sometimes badly wrong, so we still need an argument about the whole pairing.

**The guess:** sort the heights. The answer is the largest of `h[1] - h[0]`, `h[3] - h[2]`, ..., `h[2n-1] - h[2n-2]`.

It fits all examples. But we have seen in this chapter that fitting examples is not a proof, so we prove it below. First, the trap.

**The tempting wrong turn.** Look at the 3 samples after sorting. In each of them, the answer is also the largest gap between **any** 2 neighbours. So a program that sorts and prints the largest of all gaps `h[i+1] - h[i]` passes all 3 samples. **But this gives the wrong answer!** On `1 2 10 11` it prints 8, the gap between 2 and 10. That gap is between the pairs `(1, 2)` and `(10, 11)`, and no pair has to cross it. The right answer is 1. Only every second gap is inside a pair. The samples happened to put their biggest gap inside a pair each time.

### Brute force

Try every pairing. Take the first dancer still without a partner, try each other dancer as the partner, and solve the rest the same way. Keep the pairing with the smallest largest difference.

```
best(list):
    if list is empty: return 0
    first = list[0]
    answer = infinity
    for each other dancer x in list:
        rest = list without first and x
        answer = min(answer, max(|first - x|, best(rest)))
    return answer
```

It looks at every pairing, so it is correct. For 10 dancers that is 945 pairings, fine. For 20 dancers it is over 650 million. We keep it for the stress test, on at most 10 dancers.

### Optimal

Sort the heights so that `h[0] ≤ h[1] ≤ ... ≤ h[2n-1]`. Let `D` be the largest of the neighbour differences `h[2i+1] - h[2i]`, and say it is reached at some index `i`, so `D = h[2i+1] - h[2i]`.

**Proof, part 1: the neighbour pairing reaches `D`.** By definition, every pair `(h[2j], h[2j+1])` has a difference of at most `D`, and the pair at index `i` has exactly `D`. So the largest difference of this pairing is `D`.

**Proof, part 2: no pairing does better than `D`.** Take any pairing at all. Look at the group `S` of the `2i + 1` shortest dancers: `h[0], h[1], ..., h[2i]`. The size of `S` is odd. Pairs inside `S` use up dancers 2 at a time, so they can never cover an odd group completely. So at least 1 dancer of `S` is paired with a dancer outside `S`. That outside dancer is 1 of `h[2i+1], ..., h[2n-1]`, so it is at least `h[2i+1]`. The dancer from `S` is at most `h[2i]`. So this pair has a difference of at least `h[2i+1] - h[2i] = D`. Every pairing has a pair with difference at least `D`.

Let us check part 2 on the table of Example 1. There `D = 100`, reached at `i = 0`, so the odd group is just the shortest dancer, 1400. In every row of the table, 1400 is paired with someone of at least 1500, so every row has a difference of at least 100. Rows 2 and 3 pair 1400 with 1520 and 1540, and their largest differences, 120 and 140, are both bigger.

Both parts together: the smallest possible largest difference is exactly `D`. Example 4 was this proof in miniature: the odd group was the 3 dancers of height 10.

Notice how the proof also kills the wrong turn. It says that the answer is decided by a gap `h[2i+1] - h[2i]`, a gap **inside** a neighbour pair. The odd-group argument does not work for a gap `h[2i+2] - h[2i+1]` between 2 pairs: the group below that gap has `2i + 2` dancers, an even number, and they can pair among themselves.

```
answer(h):
    sort h
    best = 0
    for i = 0, 2, 4, ..., 2n-2:
        best = max(best, h[i+1] - h[i])
    return best
```

Sorting costs `O(n log n)`; the loop is `O(n)`.

**Wrong turn 2: shortest with tallest.** Some students remember a different pairing problem: to make the **sums** of pairs equal, pair the smallest with the largest. Here that is exactly backwards. On sample 1 it pairs `1400` with `1540` and `1500` with `1520`, and prints 140 instead of 100. Before you reuse a pairing trick, check whether the problem is about sums or about differences.

**Wrong turn 3: no sort.** Pairing the dancers in input order, 1 with 2 and 3 with 4, works only when the input happens to be sorted. Sample 1 is not: the first pair would be `1520` and `1400`, difference 120.

> **Note:** "Minimise the maximum" problems often have a proof of this shape: find a group that is forced to send someone across a gap, and that gap is a lower limit for every plan. Then show a plan that reaches that limit.

**C++ details.** Read into a `vector<int>` of size `2n`, `sort` it, and loop with `i += 2`. Heights are at most 3000, so `int` is plenty. Read with `cin` after `ios::sync_with_stdio(false)`, and build the output in 1 string.

**Java details.** Read into an `int[]` and use `Arrays.sort`. For primitive arrays this is fast for 2 · 10^5 values. Use a fast byte reader and a `StringBuilder`. In JavaScript, take care: a plain array's `sort()` compares numbers as text, so `[1000, 200].sort()` keeps `1000` first. Our JavaScript version sorts an `Int32Array`, which compares by value.

**Python details.** Read all tokens at once with `sys.stdin.buffer.read().split()` and take `2n` tokens for each evening. Forgetting the factor 2 does not crash at once: it shifts every later evening, and the answers become nonsense. `list.sort()` on 2 · 10^5 integers is fast.

## Writing The Solution

A checklist from the statement, before typing:

- Do we read exactly `2n` heights for each evening, not `n`?
- Do we sort before pairing?
- Do we look only at the gaps `h[i+1] - h[i]` for even `i`?
- Do we reset `best` to 0 for every evening?

[[code-tabs]]

All 5 versions sort and step through the pairs 2 at a time. The C version uses `qsort` with a comparison function that avoids overflow by returning `(x > y) - (x < y)` instead of `x - y`, a good habit even though heights are small.

## Testing / Reflection

Let us watch the code on sample 1: `1520 1400 1540 1500`, `1650 1600` and 6 dancers of 1700.

[[visual:pair-heights-dry-run]]

For the first evening the sorted heights are `1400 1500 1520 1540`. The pairs have differences 100 and 20, so the answer is 100. For the second evening there is 1 pair, `1600 1650`, difference 50. For the third, every pair has difference 0.

First, run the 3 samples. They catch the "shortest with tallest" and the "no sort" programs, but not the "all gaps" program. So we add hand tests:

- `1 2 10 11` → 1. The largest gap is between pairs.
- `5 1 6 2` → 1. Unsorted input: sorted, it is `1 2 5 6`.
- `10 10 10 20 20 20` → 10. An odd group forces 1 crossing pair.
- `1000 1001 1001 2000` → 999. 1 far dancer forces a big pair, and no pairing avoids it.
- `7 7` → 0, and `9 2` → 7. `n = 1`.

Then the stress test: the brute force against our solution on many small evenings with heights from 1 to 20, so that equal heights and big gaps both show up.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched for us. The "all gaps" program fails in round 1. A random small test very often has its largest gap between 2 pairs, which is why the samples had to be chosen with care to hide it.

For the big tests we also use a generator mode that builds tight pairs far apart from each other, such as 2 dancers near 1, 2 dancers near 1000 and 2 dancers near 2000. There, every gap between pairs is much bigger than every gap inside a pair, so a program that looks at the wrong gaps cannot be right by luck.

For time, the largest evening matters: 2 · 10^5 heights. Sorting them takes the C++ solution about 0.02 seconds and the Python solution about 0.1 seconds.

> **Note:** When you guess "pair neighbours after sorting", check the gaps you are **not** using. If your program looks at them, it is answering a different question.

**Time complexity:** O(n log n) per evening for the sort, plus O(n) for the loop.

**Space complexity:** O(n) for the heights.

Interesting observations:

- **Sorting turns "close" into "next to each other".** Once sorted, the best partner of the shortest dancer is the next one, and so on.
- **Odd groups force crossings.** The `2i + 1` shortest dancers cannot all pair among themselves, so 1 pair crosses the gap after them. That gives a lower limit that the neighbour pairing reaches.
- **The answer is 0 exactly when every height appears an even number of times.** Then sorted neighbours are equal in every pair; otherwise some pair must join 2 different heights.
- **Only half the gaps count.** The gaps `h[2i+1] - h[2i]` are inside pairs; the gaps `h[2i+2] - h[2i+1]` are between pairs and never matter.

Common mistakes:

- Taking the largest of all neighbour gaps.
- Pairing the shortest with the tallest.
- Forgetting to sort, or sorting numbers as text in JavaScript.
- Reading `n` heights instead of `2n`.

Related problems in this chapter: `min-max-gap-fix` (another min/max question that sorting answers) and `parity-swap-sort` (a proof with bubble sort that only allowed swaps are needed).

Interview follow-ups:

- **What if we want to minimise the sum of the differences instead?** The same neighbour pairing is best. Proof idea: if 2 pairs overlap, like `(a, c)` and `(b, d)`, or `(a, d)` and `(b, c)`, with `a ≤ b ≤ c ≤ d`, changing partners to `(a, b)` and `(c, d)` never increases the sum. Repeat until no pairs overlap.
- **What if there are `2n + 1` dancers and exactly 1 sits out?** Sort, and try each dancer as the 1 who sits out; the rest are paired as neighbours. With the largest pair difference of every prefix and every suffix computed in advance, each try costs `O(1)`, so the whole search is `O(n)` after sorting.
- **What if the pairs must also be printed?** Print the sorted heights 2 at a time. If the original indices are needed, sort pairs `(height, index)` instead of plain heights.

**Sort first, pair neighbours, and look only at the gaps inside pairs: an odd group of the shortest dancers proves that no pairing can do better.**
