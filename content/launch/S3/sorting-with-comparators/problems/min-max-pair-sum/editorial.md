## Problem

**Given `2n` job times, split them into `n` pairs so that the largest pair sum is as small as possible, and print that sum.**

```
Input:
3
4 9 1 7 3 6

Output:
10
```

Sorted, the times are 1, 3, 4, 6, 7, 9. Put the shortest job with the longest one, the 2nd shortest with the 2nd longest, and so on: 1 + 9, 3 + 7 and 4 + 6. Every machine finishes at 10. No pairing can do better, because the job of 9 needs a partner, and even the shortest partner, 1, makes 10.

## Understand The Problem

Let's not jump to code. The answer is 1 number, but behind it is a choice among a huge number of pairings. We need to know which pairing is best, and **why**. Let's read the statement slowly.

Break the statement into parts:

- **Every machine runs exactly 2 jobs.** So we split `2n` jobs into `n` pairs. Every job is used exactly once.
- **A machine finishes after the sum of its 2 times.** All machines start together, so the team waits for the **largest** pair sum.
- **We choose the pairs.** The goal is to make that largest sum as small as possible: a "minimise the maximum" task.
- **We print only the value.** Not the pairs. Many pairings may reach the same best value; that is fine.

The shape of the solution, before we know it:

```
read the times -> decide which job goes with which -> print the largest pair sum of that choice
```

> **Note:** "Make the largest as small as possible" is called a **minimax** goal. A good first step for such tasks is to look at the most extreme item, here the longest job, and ask what is best for it. That often settles the rest.

### Questions about the input

- How many machines? **From 1 to 4 · 10^4**, so up to 8 · 10^4 jobs.
- How long is a job? **From 1 to 2 · 10^9 microseconds.** Each time fits in a 32-bit `int`, whose largest value is 2147483647. But the **sum** of 2 times can be 4 · 10^9, and that does not fit.
- Can times repeat? **Yes.**

### Questions about the output

- How many numbers? **1**: the best possible largest pair sum.
- How big can it be? **Up to 4 · 10^9**, so it needs a 64-bit type: `long long` in C++, `long` in Java.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand.

**Example 1:** times `4 9 1 7 3 6` → `10`.

**Why this example?** It shows the pattern clearly: after sorting, 1 + 9, 3 + 7 and 4 + 6 are all 10. It also shows how bad the "natural" pairing of neighbours is: 1 + 3, 4 + 6, 7 + 9 gives 16, because it puts the 2 longest jobs on 1 machine.

**Example 2:** times `1500000000 2000000000 1000000000 1700000000` → `3200000000`.

**Why this example?** Sorted, the pairs are 1000000000 + 2000000000 = 3 · 10^9 and 1500000000 + 1700000000 = 3.2 · 10^9. Both sums are bigger than 2147483647. A program that adds in 32-bit `int` gets 2 negative numbers here. This example makes that bug visible.

**Example 3:** times `5 5 5 5 1 1 1 1` → `6`.

**Why this example?** Only 2 different times. The best plan gives every machine 1 short and 1 long job: 6 each. If 2 jobs of 5 share a machine, that machine needs 10. The example shows that "spread the long jobs out" is the heart of the problem.

What did we do by hand each time? We looked at the **longest** job and gave it the **shortest** partner we had. Then we did the same with what was left: the longest remaining job with the shortest remaining one. Every time we "balanced" a long job with a short one.

Observations:

- The longest job sets a floor: the answer is at least longest + shortest, because the longest job needs some partner, and no partner is shorter than the shortest job.
- Giving the longest job the shortest partner looks right. But is it always right? A different choice might help the other machines. We need a proof.
- After sorting, "the shortest left and the longest left" are just the 2 ends of the array, moving inwards.
- The floor longest + shortest is not always the answer. For `1 8 9 10` the pair 1 + 10 is 11, but the other machine gets 8 + 9 = 17. So we must look at every pair, not only the outer one.

### Brute force

The plain way is to try every pairing. Take the first job, try it with each other job, and solve the rest the same way.

```
best_of(jobs):
    if jobs is empty: return 0
    take the first job f
    answer = infinity
    for each other job g:
        worst = max(f + g, best_of(jobs without f and g))
        answer = min(answer, worst)
    return answer
```

This is clearly correct: it looks at every possible pairing. But how many are there? The first job has 2n − 1 choices, the next free job 2n − 3, then 2n − 5, and so on. For 12 jobs that is 11 · 9 · 7 · 5 · 3 · 1 = 10395 pairings. For 40 jobs it is about 3 · 10^23. We use it only on tests with at most 12 jobs.

Now the tempting wrong turn. "Sort the times and pair neighbours: a[0] with a[1], a[2] with a[3], and so on. Similar jobs together sounds tidy." **But this gives the wrong answer!** In Example 1 it pairs 7 with 9, and that machine needs 16. Pairing neighbours is the best way to make the pair sums **different** from each other; it puts the 2 longest jobs together, which is the worst thing for the largest sum.

A second, subtler wrong turn: split the sorted list into a short half and a long half, and pair them in the same order, a[i] with a[n + i]. For `1 2 3 4` that gives 1 + 3 and 2 + 4 = 6, but the best is 1 + 4 and 2 + 3 = 5. The longest job got the **longest** of the short jobs. The halves must be paired in opposite directions.

### Optimal

The plan: **sort, then pair from the 2 ends inwards**: a[0] with a[2n − 1], a[1] with a[2n − 2], …, a[n − 1] with a[n]. The answer is the largest of these n sums.

**Why it is right: the exchange argument.** Sort the times. Let `m` be the shortest job and `x` the longest. Take **any** pairing at all, maybe the best one. In it, `x` is paired with some job `y`, and `m` with some job `z`. (If `x` is already with `m`, there is nothing to do.) Now swap partners: make the pairs (x, m) and (y, z). Look at the 2 new sums:

- x + m ≤ x + y, because m is the shortest, so m ≤ y.
- y + z ≤ y + x, because x is the longest, so z ≤ x.

Both new sums are at most x + y, which was already a sum in the old pairing. All other pairs did not change. So the largest sum did **not** grow. That means: there is always a best pairing in which the longest job is with the shortest one.

Let's watch 1 swap on Example 1. Suppose someone pairs (9, 3), (1, 7) and (4, 6). The sums are 12, 8 and 10, so the last machine finishes at 12. Here x = 9 is with y = 3, and m = 1 is with z = 7. Swap partners: (9, 1) and (3, 7). The new sums are 10 and 10, and (4, 6) is still 10. The largest sum fell from 12 to 10. The swap never hurts, and here it even helps.

Ties do not break the argument. If several jobs share the shortest time, `m` can be any of them, and m ≤ y still holds. The same goes for the longest.

Now remove `x` and `m`. What is left is the same problem with 1 machine fewer, and the same argument says: pair the longest remaining job with the shortest remaining one. Repeating this n times gives exactly a[i] with a[2n − 1 − i]. So our pairing is as good as the best one: it is optimal.

> **Note:** This "take any best answer and swap 2 things without making it worse" proof is called an **exchange argument**. It is the standard way to show that a greedy choice is safe. You will use it again and again for sorting-based greedy problems.

**C++: the sort and its comparator.**

```cpp
sort(a.begin(), a.end(), [](int x, int y) { return x < y; });
```

The lambda says "x goes before y when x is smaller": short to long. It is strict, `x < y`, so 2 equal times are "not before" each other in both directions, as `sort` needs. Then a[0] is the shortest job and a[2n − 1] the longest, and the pairs are read from the 2 ends. Equal times can come out in any order, but that cannot change any sum, so we do not need a stable sort here.

**The sum must be 64-bit.**

```cpp
long long s = (long long)a[i] + a[2 * n - 1 - i];
```

The cast comes **before** the plus, so the addition is done in 64 bits. Writing `(long long)(a[i] + a[2 * n - 1 - i])` is too late: the `int` addition has already wrapped. For Example 2, 1500000000 + 1700000000 in 32 bits is 3200000000 − 4294967296 = −1094967296. Java is the same: `long s = (long) a[i] + a[2 * n - 1 - i];`. A Java program that keeps the sum in an `int` prints −1094967296 for Example 2, a negative finishing time.

**Java: `Arrays.sort` on `int[]`.** It sorts small to big and takes no comparator. That is exactly the order we need, so `Arrays.sort(a)` is the whole sort. If you ever want the long jobs first, sort and then read the array from the other end; for an `int[]` there is no reverse comparator, and you do not need one here.

**Python and JavaScript.** Python's `sorted` and its big integers make the code 3 lines: sort, then `max(a[i] + a[2 * n - 1 - i] for i in range(n))`. JavaScript needs `a.sort((x, y) => x - y)`; without the function it sorts the times as text. Its numbers hold 4 · 10^9 exactly.

Let's check the plan on Example 3. Sorted: 1, 1, 1, 1, 5, 5, 5, 5. The pairs are a[0] + a[7] = 6, a[1] + a[6] = 6, a[2] + a[5] = 6, a[3] + a[4] = 6. The largest is 6. Correct.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the array sorted small to big before pairing?
- Is the partner of a[i] the element a[2n − 1 − i], not a[i + 1] and not a[n + i]?
- Is the loop over i from 0 to n − 1, exactly n pairs?
- Is the sum a `long long` (C++) or `long` (Java), cast before the plus?
- Do we print the **largest** of the sums, not the smallest or the total?
- Is the input read fast? There can be 8 · 10^4 numbers.

[[code-tabs]]

The C++ and Java code match: read the 2n times, sort, walk i from 0 to n − 1, keep the largest pair sum, print it. The C++ reader takes the whole input with 1 `fread`; the Java reader builds each number from the bytes of a `DataInputStream`. In C, `qsort` uses a compare function that returns `(x > y) - (x < y)`, and the sum is a `long long`, printed with `%lld`.

Why does the loop stop at i = n − 1? Each i uses 2 jobs: a[i] from the short end and a[2n − 1 − i] from the long end. At i = n − 1 the partner is a[n], the job right after it, and the 2 ends have met. Going further would pair the same jobs again, in the other direction.

The same loop can be written with 2 pointers, `lo = 0` and `hi = 2n − 1`, moving towards each other until they meet. It is the same pairs; choose the form you find easier to read.

> **Note:** The answer has a quick check: it is always at least longest + shortest, and at least the total time divided by n, because the n machines together run every job. If your output is ever below either bound, your pairing or your sum is wrong.

## Testing / Reflection

Let's run the code on 8 times: `9 2 8 10 1 7 4 9`. We watch the sort, each pair from the 2 ends, and every time the largest sum grows.

[[visual:pairs-dry-run]]

The sort gives 1, 2, 4, 7, 8, 9, 9, 10. Machine 1 gets 1 + 10 = 11, the first best. Machine 2 gets 2 + 9 = 11, no change. Machine 3 gets 4 + 9 = 13, a new best. Machine 4 gets 7 + 8 = 15, a new best again. So the last machine finishes at 15. Notice that the largest sum here comes from the **middle** pair, not from the longest job: that is why we must check all n pairs, not just a[0] + a[2n − 1].

**Time complexity:** O(n log n) for sorting the 2n times, about 1.3 · 10^6 comparisons for 8 · 10^4 times. The pairing loop is O(n). Reading is O(n).

**Space complexity:** O(n) for the times.

Interesting observations:

- **Sorting tells you which pairs to form.** After sorting, the best pairing is just "the 2 ends, moving in".
- **Greedy needs a proof.** The exchange argument turns "it looks right" into "it is right".
- **Sums double the range.** Times fit in 32 bits; their sums need 64.

How we tested it:

- The brute force tried every pairing on every test with at most 12 jobs.
- Random and sorted tests catch pairing neighbours.
- Small tests like `1 2 3 4` catch pairing the halves in the same order.
- Tests where every time is between 1.5 · 10^9 and 2 · 10^9, and the samples with sums of 3 · 10^9 and more, catch a 32-bit sum.

Common mistakes:

- Pairing neighbours after sorting.
- Pairing a[i] with a[n + i].
- Adding 2 `int`s and casting afterwards.
- Printing only a[0] + a[2n − 1]: the largest sum can come from a middle pair.
- Forgetting the compare function in JavaScript.

Related problems in this chapter: `closest-gap-pairs` (sorting to decide which pairs matter) and `kth-after-sort` (sort once, then read positions).

Interview follow-ups:

- **What if the goal is to make the smallest pair sum as large as possible?** The same pairing works. Run the exchange argument from the other side: the shortest job is best helped by the longest partner.
- **What if you must also print the pairs?** Print a[i] and a[2n − 1 − i] for each i. If the input positions are needed, sort an index array with a comparator that reads the times, `[&](int i, int j) { return t[i] < t[j]; }`, and pair the indices from the 2 ends.
- **What if a machine can run at most 2 jobs, but the number of machines is free, and every machine must finish by a deadline T?** Sort, then use 2 pointers: if the shortest and the longest left fit together within T, pair them; otherwise the longest runs alone. Each step uses 1 machine. This greedy, also proved by an exchange argument, gives the fewest machines.
- **What if there are 2n + 1 jobs, so 1 machine runs only 1 job?** Let the longest job run alone, then pair the rest from the 2 ends. The same swap proves it: if the longest job x is paired with y while some job w runs alone, make x run alone and pair w with y. Then x ≤ x + y and w + y ≤ x + y, so nothing gets worse.
- **What if each machine runs 3 jobs?** The 2-ends idea no longer works directly, and the problem gets much harder in general. A safe answer in an interview is to say so, then discuss a brute force for small inputs.
- **What if the jobs come one by one and you must keep the answer up to date?** Keep the times in a sorted structure, but note that 1 new job shifts every pair, so the answer can change in many pairs at once. Rebuilding with 1 pass after each insert is O(n).

**Revision card:** sort small to big, pair a[i] with a[2n − 1 − i], answer = the largest of those sums in 64 bits (`(long long)a[i] + …`, Java `(long)`); O(n log n). Proof: swap partners so the longest job is with the shortest, the maximum never grows. Never pair neighbours, never pair the halves in the same order, never add in `int`.

**To keep the worst pair small, balance the extremes: the longest job always goes with the shortest one.**
