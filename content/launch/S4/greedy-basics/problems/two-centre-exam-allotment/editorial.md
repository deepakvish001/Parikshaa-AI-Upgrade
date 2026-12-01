## Problem

**There are `2n` students and 2 exam centres with exactly `n` seats each. Student `i` pays `a[i]` to reach centre A and `b[i]` to reach centre B. Seat every student so that each centre gets exactly `n` students, and print the least total fare.**

```
Input:
3
40 10
15 35
30 32
8 20
25 5
12 50

Output:
82
```

Students 2, 4 and 6 go to centre A and pay `15 + 8 + 12 = 35`. Students 1, 3 and 5 go to centre B and pay `10 + 32 + 5 = 47`. The total is `35 + 47 = 82`, and no other split of the 6 students into 3 and 3 is cheaper.

## Understand The Problem

Let's slow down and say what is fixed and what we choose.

- **Fixed:** the fares. Every student has 2 numbers, `a[i]` and `b[i]`.
- **Fixed:** the seats. Exactly `n` at A and exactly `n` at B. Nobody stays home, nobody sits twice.
- **We choose:** which `n` students go to A. The other `n` go to B, so choosing the A group decides everything.
- **We print:** 1 number, the least possible total.

The rule "exactly `n` at each centre" is the heart of the problem. Without it the answer would be easy: every student goes where it is cheaper, and the total is the sum of `min(a[i], b[i])`. With it, some students cannot go to their cheaper centre, and the question becomes **who gives up their cheaper centre, and at what price?**

Here is Sample 1 as a table, with 1 extra row we will need soon:

| student | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| a (fare to A) | 40 | 15 | 30 | 8 | 25 | 12 |
| b (fare to B) | 10 | 35 | 32 | 20 | 5 | 50 |
| a - b | 30 | -20 | -2 | -12 | 20 | -38 |

Students 2, 3, 4 and 6 are cheaper at A. That is 4 students for 3 seats. So 1 of them must go to B, and the 3 students who go to A must be chosen with care.

The shape of the solution, before we know it:

```
read n and 2n pairs -> decide the n students for A -> add up the fares -> print 1 number
```

### Questions about the input

- How many students? **Exactly `2n`, with `1 ≤ n ≤ 10^5`, so up to 2 · 10^5.**
- How big is a fare? **From 0 to 10^9.** A fare of 0 is allowed (a student who lives next to the centre).
- Can `a[i] = b[i]`? **Yes.** Such a student does not care where they sit.
- Are the students in any order? **No order at all.** The input order means nothing, which is a hint that sorting is allowed.

### Questions about the output

- How many numbers? **1.**
- Do we print the split? **No, only the total.** Several splits can tie for the least total, but the total itself is unique, so the checker can compare exactly.
- How big can the total get? Up to `2 · 10^5` fares of up to `10^9` each, so up to `2 · 10^14`. **That needs 64 bits:** `long long` in C++, `long` in Java. An `int` stops at `2,147,483,647`, about `2.1 · 10^9`, which 3 students paying `10^9` each already pass.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand.

**Example 1:** Sample 1 above → `82`.

**Why this example?** 4 of the 6 students prefer A, so "everyone to their cheaper centre" is not allowed, and we must decide who gives up A. It also has students who strongly prefer B (students 1 and 5), so both sides of the choice matter.

**Example 2:** `n = 1`, students `(5, 5)` and `(7, 3)` → `8`.

**Why this example?** Student 1 does not care, student 2 strongly prefers B. The answer puts student 1 at A even though A is not cheaper for them. A student with `a = b` is a free "filler" for whichever centre needs one.

**Example 3:** `n = 2`, students `(1, 100)`, `(2, 50)`, `(3, 90)`, `(4, 10)` → `64`.

**Why this example?** Everyone prefers A. The 2 smallest A fares belong to students 1 and 2, but sending them gives `1 + 2 + 90 + 10 = 103`. The right pair is students 1 and 3, the 2 students who would **lose the most** by going to B. This example kills the most natural wrong greedy, as we will see.

Let's start from the beginning on Example 3 and list every split. There are `C(4, 2) = 6` ways to choose the 2 students for A:

- A = {1, 2}: `1 + 2 + 90 + 10 = 103`.
- A = {1, 3}: `1 + 3 + 50 + 10 = 64`.
- A = {1, 4}: `1 + 4 + 50 + 90 = 145`.
- A = {2, 3}: `2 + 3 + 100 + 10 = 115`.
- A = {2, 4}: `2 + 4 + 100 + 90 = 196`.
- A = {3, 4}: `3 + 4 + 100 + 50 = 157`.

The least is 64. Now look at why {1, 3} wins. Every student is cheaper at A, so whoever goes to B pays extra. Student 2 pays `50 - 2 = 48` extra at B, student 4 pays `10 - 4 = 6` extra. Those are the 2 smallest extras, so they are the 2 who should go to B. Student 1 would pay `99` extra and student 3 would pay `87` extra: they must stay at A.

Observations:

- **The size of a fare does not matter by itself.** What matters is the gap between a student's 2 fares. Student 2 has the second smallest A fare, but a small gap.
- **A student's choice only changes their own fare.** There is no interaction between students except the seat count.
- **So each student carries 1 number that says how much they care: `a[i] - b[i]`.** Negative means A is cheaper, positive means B is cheaper, 0 means no preference.

**A wrong turn first.** The greedy that comes to mind first is "fill centre A with the students who pay the least to reach it": sort by `a[i]`, take the first `n` for A, the rest go to B. It sounds reasonable, since we want small fares. On Example 3 it picks students 1 and 2 and pays 103. **But this gives the wrong answer!** The answer is 64. An even smaller counter-example: `n = 1`, students `(1, 0)` and `(2, 100)`. Sorting by the A fare sends student 1 to A (fare 1) and student 2 to B (fare 100): total 101. Swapping them gives `2 + 0 = 2`. The greedy looked only at `a` and forgot that student 1 could ride to B for free. **Lesson: a greedy that looks at only 1 of the 2 costs is judging half the decision. Every choice here is "A instead of B", so the right key must involve both fares.**

**A second wrong turn.** A smarter attempt: "send everyone to their cheaper centre first. If A is over `n`, move some of the A students to B. Move the ones who are cheapest at B, since they pay the least there." Try `n = 1` with `(50, 60)` and `(1, 40)`. Both prefer A. The fix-up moves the student who is cheapest at B, student 2 (fare 40): total `50 + 40 = 90`. But moving student 1 instead gives `1 + 60 = 61`. **But this gives the wrong answer!** Sample 1 breaks it too: it prints 92, not 82. The fix-up compares the B fares, but the cost of a move is not the B fare. It is the **extra** paid: `b[i] - a[i]`. Student 2 pays 40 at B instead of 1 at A, an extra 39; student 1 pays 60 instead of 50, an extra 10. **Lesson: when a greedy moves something, measure the change the move causes, not the value it ends at.**

> **Note:** Before trusting any greedy, try to break it with 2 or 3 items. Most wrong greedies here fail with just `n = 1`: 2 students, 2 possible splits. If your rule picks the worse of 2 splits on a case you can check in your head, you saved yourself a wrong submission.

### Brute force

The plain way: try every set of `n` students for centre A, compute the total of each split, keep the least.

```
best = infinity
for each set S of n students out of 2n:
    cost = sum of a[i] for i in S + sum of b[i] for i not in S
    best = min(best, cost)
print best
```

It is obviously correct, because it looks at every allowed split. How slow is it? The number of sets is `C(2n, n)`. For `n = 10` that is `184,756`, fine. For `n = 20` it is about `1.4 · 10^11`, hopeless, and `n` goes up to `10^5`. It is still useful: our `brute.py` uses it for up to 16 students to check the fast solution.

### Better

A table removes the repeated work. Go through the students 1 by 1 and keep `dp[j]`: the least total so far if exactly `j` of the students seen so far sit at A. A new student either sits at A (`dp[j - 1] + a[i]` becomes a candidate for `dp[j]`) or at B (`dp[j] + b[i]`), as long as neither centre goes over `n`. After all `2n` students, `dp[n]` is the answer.

This is correct and much faster than the brute force: `2n` students times `n + 1` counts, so `O(n^2)`. At `n = 10^5` that is `2 · 10^5 · 10^5 = 2 · 10^10` steps. Our C++ version of it runs far longer than 5 seconds on the largest tests, against a 1 second limit. It is the right tool if every student had 3 or more choices with different seat counts, but here we can do much better, because the students do not interact.

### Optimal

Change the point of view. **Start with everyone at centre B.** That costs `B_total = b[1] + b[2] + ... + b[2n]`, and it is not allowed yet (A is empty), but it is a fine starting point. Now we must move exactly `n` students from B to A. Moving student `i` changes the total by

```
d[i] = a[i] - b[i]
```

because the student stops paying `b[i]` and starts paying `a[i]`. A negative `d[i]` is a saving; a positive one is an extra cost. The key fact: **the change from moving student `i` does not depend on who else moves.** So the final total is

```
total = B_total + (sum of d[i] over the n students who move to A)
```

`B_total` is the same for every split. So we only need the `n` values of `d` with the smallest sum, and the `n` smallest values of a list have the smallest sum. **Sort `d` and add the first `n`.**

Let's walk Example 1. `B_total = 10 + 35 + 32 + 20 + 5 + 50 = 152`. The differences are `30, -20, -2, -12, 20, -38`. Sorted: `-38, -20, -12, -2, 20, 30`. The first 3 add up to `-70`. Total: `152 - 70 = 82`. The students behind those 3 values are 6, 2 and 4, exactly the A group from the Problem section.

Example 3: `B_total = 100 + 50 + 90 + 10 = 250`. Differences `-99, -48, -87, -6`, sorted `-99, -87, -48, -6`. The first 2 add up to `-186`. Total: `250 - 186 = 64`. The 2 students who move are 1 and 3, the same as in our hand search.

Example 2: `B_total = 5 + 3 = 8`, differences `0, 4`. The smallest is 0, so the total is `8 + 0 = 8`. Student 1 moves to A at no cost.

**Why is it correct? The exchange argument.** Take any optimal split, with group `A*` at centre A. Suppose it differs from the greedy group `G` (the `n` smallest `d`). Then some student `x` is in `A*` but not in `G`, and some student `y` is in `G` but not in `A*`. Because `G` holds the `n` smallest differences, `d[y] ≤ d[x]`. Now swap them: send `y` to A and `x` to B. Both centres still have `n` students. The total changes by `d[y] - d[x] ≤ 0`, so the new split is no worse, which means it is still optimal. And it now shares 1 more student with `G`. Repeat the swap at most `n` times and the optimal split has turned into `G` without ever getting worse. So `G` is optimal too. **That is the exchange argument: we never proved that the greedy is "clever", only that any optimal answer can be changed step by step into the greedy answer without losing anything.**

A quick check of the argument on the wrong greedy from before. With `(1, 0)` and `(2, 100)`, the differences are `1` and `-98`. Sorting by `a` put student 1 (d = 1) in A and student 2 (d = -98) in B. The swap changes the total by `-98 - 1 = -99`, from 101 to 2. The argument tells us exactly how much the wrong greedy lost.

**What about ties?** If 2 students have the same `d`, either of them can be the last one to move, and the total is the same. That is why the statement asks only for the total: the split may not be unique, but the least total is.

**The same answer from the other side.** Nothing is special about B. Start with everyone at A instead, pay `a[1] + ... + a[2n]`, and move the `n` students with the smallest `b[i] - a[i]` to B. Those are exactly the `n` students with the **largest** `a[i] - b[i]`, the ones the first method left at B. On Example 1 the A fares add up to `130`, the values `b - a` sorted are `-30, -20, 2, 12, 20, 38`, and the first 3 add up to `-48`: `130 - 48 = 82` again. If your 2 versions ever disagree, one of them has a sign slip.

**A hand run from index 0.** Let's trace the code itself on Example 1, the way the computer does it. `total = 0`. Index 0 (student 1): `total = 10`, `d[0] = 30`. Index 1: `total = 45`, `d[1] = -20`. Index 2: `total = 77`, `d[2] = -2`. Index 3: `total = 97`, `d[3] = -12`. Index 4: `total = 102`, `d[4] = 20`. Index 5: `total = 152`, `d[5] = -38`. The sort makes `d = -38, -20, -12, -2, 20, 30`. Then `k = 0` adds `-38` (114), `k = 1` adds `-20` (94), `k = 2` adds `-12` (82). The loop stops at `k = 3 = n`, and 82 is printed. Notice that the sorted list forgets which student each difference came from. That is fine: the total needs only the values.

**A picture that helps.** Put every student on a number line at the point `d[i]`. Students far to the left love A; students far to the right love B; students near 0 hardly care. The `n` seats at A go to the `n` leftmost points. It does not matter where the cut falls (it may be to the left of 0, when most students prefer B, or to the right of 0, when most prefer A). Everyone left of the cut sits at A.

**C++.**

```cpp
long long total = 0;
vector<long long> d(2 * n);
for (int i = 0; i < 2 * n; i++) {
    total += b[i];
    d[i] = a[i] - b[i];
}
sort(d.begin(), d.end());
for (int k = 0; k < n; k++) total += d[k];
```

`d[i]` lies between `-10^9` and `10^9` and fits in an `int`, but `total` does not, so both are `long long` to keep the arithmetic in 1 type.

**Java.**

```java
long total = 0;
long[] d = new long[2 * n];
for (int i = 0; i < 2 * n; i++) {
    total += b[i];
    d[i] = a[i] - b[i];
}
Arrays.sort(d);
for (int k = 0; k < n; k++) total += d[k];
```

`Arrays.sort` on a primitive `long[]` is fast (it does not create objects). In Java an `int` total would not crash on overflow: it would wrap and print a wrong number, often negative.

**Complexity boxes.** The brute force is exponential and the table is `O(n^2)`. Can we beat `O(n log n)`? We only need the `n` smallest values, not a full sort, so a selection algorithm (`nth_element` in C++) gives `O(n)` on average. For `2 · 10^5` numbers the sort takes a few milliseconds, so the simple sort is the better choice in code that others will read.

## Writing The Solution

The idea is short; the code is shorter. Sanity checks before writing it:

- Do we read exactly `2n` pairs, not `n`?
- Is `d[i]` computed as `a[i] - b[i]`, and do we start from the sum of the `b` fares? (If you start from the `a` fares, use `b[i] - a[i]` and move to B. Mixing the 2 versions is the classic slip.)
- Do we add exactly `n` differences after sorting?
- Are `total` and the differences 64-bit?
- Is the input read fast? 2 · 10^5 lines are about 800 KB; C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, Java uses the small `In` class.

**A tiny stress test.** Write a loop that makes random inputs with `n` from 1 to 6 and fares from 0 to 9, runs the fast solution and the brute force, and stops at the first difference. The 2 wrong greedies above fail within a handful of tries. Small fares create many ties in `d`, which checks that ties do not change the total. What a small stress test will not find is the `int` overflow: that needs a test with huge fares, which is why the hidden tests include 38000 students paying close to `10^9` each.

**What overflow looks like.** In the test where every fare is `10^9` and there are 38000 students, the answer is 38000000000000. A Java solution with an `int` total prints a number that differs from it by a multiple of 2^32. Nothing crashes, nothing warns.

[[code-tabs]]

The C++, Java and Python versions follow the same 3 steps: add up the B fares while computing the differences, sort the differences, add the first `n`. The C version sorts with `qsort` and a comparator that returns `(p > q) - (p < q)`, never `p - q`, because the subtraction of 2 `long long` values could overflow the `int` that a comparator returns. JavaScript sorts a `Float64Array`, which sorts by numeric value (a plain array's `sort()` would compare the numbers as strings). Every total stays below `2^53`, so plain numbers are exact.

## Testing / Reflection

Let's run the code on Sample 1. First every fare to B is added up while the differences are written down; then the 3 smallest differences are added, 1 move at a time.

[[visual:exam-centre-dry-run]]

The B fares add up to 152. After sorting, the moves add `-38`, `-20` and `-12`, and the total falls to 114, 94 and finally 82.

**Time complexity:** `O(n log n)` for the sort; the 2 loops are `O(n)`. For `2 · 10^5` students that is a few million simple steps, against `2 · 10^10` for the table and far more for the brute force.

**Space complexity:** `O(n)` for the differences. The fares themselves need not be stored: the C version reads each pair, adds `b`, stores `a - b`, and forgets the pair.

Interesting observations:

- **Turn a 2-sided choice into 1 number per item.** "A or B" became "move or not, at price `d[i]`". Many assignment problems with 2 options and fixed counts fall to this trick.
- **A baseline makes the cost of a choice visible.** Starting from "everyone at B" made each move independent, and independence is what lets a greedy work.
- **The cut can fall anywhere.** If most students prefer B, some movers have a positive `d` and the total goes up while moving; that is fine, the seats must be filled.
- **Students with `a = b` are free movers.** They have `d = 0`, sit in the middle of the sorted list and fill whichever centre needs them.
- **The proof is the exchange argument in its purest form.** 1 swap, 1 inequality `d[y] ≤ d[x]`, repeat.

How we tested it:

- The brute force (all splits for up to 16 students, the table above that) checked every small test.
- Tests where everyone prefers A, or everyone prefers B, force the cut far from 0.
- A test where the smallest A fares belong to students who ride to B for free catches sorting by `a[i]`.
- A test where the student cheapest at B loses the most by moving catches the fix-up by the other fare; so does Sample 1.
- Tests with `a = b` for everyone, every difference equal, and every fare 0 check ties and the answer 0.
- 38000 students with fares near `10^9` catch an `int` total.
- 2 · 10^5 students with 1-digit fares catch the `O(n^2)` table.

Common mistakes:

- Sorting by `a[i]` (or by `b[i]`) alone.
- Fixing the overflow of the cheaper-centre split by the fare at the other centre instead of by the extra cost.
- Sorting by `a[i] - b[i]` but then sending the **largest** differences to A.
- Reading `n` pairs instead of `2n`.
- An `int` total.

Related problems in this chapter: `cheapest-pairing-of-rates` (another sort-then-match greedy with an exchange-argument proof), `most-shows-one-hall` (the chapter's activity-selection core, proved with the same swap idea) and `kabaddi-lineup-most-wins` (2 sorted lists and a greedy match).

Interview follow-ups:

- **What if centre A has `p` seats and centre B has `2n - p`?** The same idea: start from all at B and move the `p` smallest differences. Nothing in the proof used `p = n`.
- **What if centre A has `p` seats and centre B has `q` seats, with `p + q > 2n`?** Now the number of movers `k` may vary between `2n - q` and `p`. Walk the sorted differences: the first `2n - q` students must move (B has no room for them), and after that keep moving students while `d` is negative and A still has a seat.
- **What if there are 3 centres?** The students now have 3 options and no single number captures a choice. That needs a minimum-cost flow or an assignment algorithm, not a sort.
- **Can you print the split too?** Sort the student ids by `d` (ties by smaller id for a unique answer) and mark the first `n` as A.
- **Can you do it in `O(n)`?** Yes, with a selection of the `n`-th smallest difference (`nth_element`), then sum everything to its left.

**Revision card:** start everyone at B; `d[i] = a[i] - b[i]`; sort `d`, add the first `n` to the sum of `b`; `O(n log n)`; 64-bit total; proof: swap any chosen student with a bigger `d` for an unchosen one with a smaller `d`, never worse.

**When every item must pick 1 of 2 sides with a fixed count on each side, put everyone on 1 side first and sort the items by what it costs them to cross.**
