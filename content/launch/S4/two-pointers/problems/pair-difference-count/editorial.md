## Problem

**Given the heights `h[1..n]` of `n` students (repeats allowed) and a block height `k ≥ 0`, count the pairs of students `i < j` whose heights differ by exactly `k`: `|h[i] - h[j]| = k`.**

```
Input:
8 2
152 150 156 149 154 152 150 158

Output:
8
```

Sorted, the heights are `149, 150, 150, 152, 152, 154, 156, 158`. The pairs with a difference of exactly 2 are: each of the 2 students of 150 with each of the 2 students of 152 (4 pairs), each of the 2 students of 152 with the student of 154 (2 pairs), 154 with 156 (1 pair) and 156 with 158 (1 pair). In all `4 + 2 + 1 + 1 = 8`.

## Understand The Problem

Let's not jump to code. A counting problem with repeats hides small traps, and a careful reading finds them before they cost a wrong answer. Let's break the statement into its key parts.

- **We count pairs of students, not pairs of heights.** Student 3 and student 5 are a pair; their heights are just numbers attached to them. If 2 students are 150 cm and 2 are 152 cm, there are 4 different pairs, not 1. **This is the most important sentence of the statement.**
- **`i < j`.** Each pair is counted once. The pair (student 2, student 7) is the same as (student 7, student 2).
- **`|h[i] - h[j]| = k`, exactly.** A difference of `k + 1` does not count, and neither does `k - 1`. The absolute value means it does not matter which of the 2 is taller.
- **`k` can be 0.** Then a pair needs 2 students of the same height. A student is never paired with itself, so 1 student of height 150 gives 0 pairs, 2 give 1 pair, 3 give 3 pairs.
- **The heights come in no order.** Nothing is sorted for us.

> **Note:** In an interview, ask "are we counting index pairs or value pairs?" before anything else. With repeats the 2 answers are different numbers, and both look reasonable. The interviewer will be glad you asked.

The shape of the solution, before we know it:

```
read n, k and h[1..n] -> count the pairs -> print 1 number
```

### Questions about the input

- How many students? **From 1 to 2 · 10^5.** With 1 student the answer is 0.
- How tall? **From 1 to 10^9.** All positive, and heights can repeat.
- How big is `k`? **From 0 to 10^9.** `k = 0` is allowed and changes the rules a little, as we will see.
- Are the heights sorted? **No.** We may sort them ourselves, because the answer does not depend on the order: a pair is a pair wherever the 2 students stand in the input.

### Questions about the output

- What is printed? **1 integer, the count.** It can be 0.
- How big can it get? The number of pairs of `n` students is `n · (n - 1) / 2`. With `n = 2 · 10^5` and everyone the same height and `k = 0`, every pair counts: `2 · 10^5 · 199999 / 2 = 19999900000`, about `2 · 10^10`. **That does not fit in a 32-bit `int`**, which stops at `2,147,483,647`. The count needs `long long` in C++ and `long` in Java.
- Can `h[i] + k` overflow? It can reach `10^9 + 10^9 = 2 · 10^9`, just above the `int` limit. We keep heights in 64 bits too, so the sum is safe.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's answer a few examples by hand.

**Example 1:** Sample 1, `k = 2`, heights `152 150 156 149 154 152 150 158` → `8`.

**Why this example?** It has repeats on both sides of a pair (2 of 150, 2 of 152), a chain where one height is part of 2 different matches (152 matches both 150 and 154), and a student with no partner at all (149, because nobody is 151). It is small enough to check every pair in the head.

**Example 2:** Sample 2, `k = 0`, heights `160 155 160 160 155 170` → `4`.

**Why this example?** It is the special case. With `k = 0` the partner of a student is someone of the same height. The 3 students of 160 make 3 pairs, not 9 and not 6.

**Example 3:** Sample 3, `k = 10`, heights `150 151 152` → `0`.

**Why this example?** No pair works at all. A solution must print 0 and not crash or print nothing.

**Example 4:** `k = 2`, heights `1 3 3 5 5 5` → `8`.

**Why this example?** It is a chain 1, 3, 5 with growing repeats. 1 pairs with each 3 (2 pairs), each 3 pairs with each 5 (`2 · 3 = 6` pairs). It shows that one height can be the taller partner in one match and the shorter partner in the next.

Let's start from student 1 and count Example 1 by hand, pair by pair, with `h = 152 150 156 149 154 152 150 158`:

- Student 1 (152): with 150 (student 2) → `|152 - 150| = 2` ✓; with 156 → 4; with 149 → 3; with 154 (student 5) → 2 ✓; with 152 → 0; with 150 (student 7) → 2 ✓; with 158 → 6. **3 pairs.**
- Student 2 (150): with 156 → 6; 149 → 1; 154 → 4; 152 (student 6) → 2 ✓; 150 → 0; 158 → 8. **1 pair.**
- Student 3 (156): with 149 → 7; 154 → 2 ✓; 152 → 4; 150 → 6; 158 → 2 ✓. **2 pairs.**
- Student 4 (149): with 154 → 5; 152 → 3; 150 → 1; 158 → 9. **0 pairs.**
- Student 5 (154): with 152 (student 6) → 2 ✓; 150 → 4; 158 → 4. **1 pair.**
- Student 6 (152): with 150 (student 7) → 2 ✓; 158 → 6. **1 pair.**
- Student 7 (150): with 158 → 8. **0 pairs.**

The total is `3 + 1 + 2 + 0 + 1 + 1 + 0 = 8`. We checked `7 + 6 + 5 + 4 + 3 + 2 + 1 = 28` pairs for 8 students.

Observations:

- **Order does not matter.** The answer is about which heights exist and how many times, not where they stand. So sorting is free.
- **Only heights and their counts matter.** If 150 appears 2 times and 152 appears 2 times, the pairs between them are `2 · 2 = 4`, whoever those students are.
- **For a height `x`, the partners have height `x + k` (or `x - k`).** If we count only the "taller partner" `x + k` for every `x`, each pair is counted exactly once, from its shorter student. That is how `i < j` is respected without thinking about indexes.
- **`k = 0` breaks that rule.** The "taller partner" of `x` is `x` itself, so the same student would be counted as its own partner, and every pair would be found from both sides.

### Brute force

The hand count above is the brute force: try every pair.

```
count = 0
for i = 1 .. n:
    for j = i + 1 .. n:
        if |h[i] - h[j]| == k: count += 1
print count
```

It is plainly correct, `k = 0` included: `j` starts at `i + 1`, so a student is never paired with itself, and each pair is seen once.

How slow is it? It checks `n · (n - 1) / 2` pairs. For `n = 2 · 10^5` that is about `2 · 10^10` checks. Even at 10^9 simple checks per second that is 20 seconds against a 1 second limit; our C++ version of it takes about 15 seconds on the large tests. It is a fine checker for small tests, and nothing more.

Where is the waste? For student 1 (152) we compared with every other student, although only the students of height 150 and 154 could ever match. If the heights were sorted, those students would sit right next to each other in one block. We would not need to look at the rest.

### Optimal

**Step 1: sort.** Sorting costs `O(n log n)` and the answer does not change.

**Step 2: group equal heights into runs.** After sorting, equal heights sit together. We squeeze each block into a pair (height, how many): `vals[t]` and `cnts[t]`. For Example 1:

| t | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| vals[t] | 149 | 150 | 152 | 154 | 156 | 158 |
| cnts[t] | 1 | 2 | 2 | 1 | 1 | 1 |

Now every height appears once in `vals`, and `vals` is strictly increasing.

**Step 3, `k > 0`: 2 pointers moving the same way.** For each run `i` we want the run whose height is `vals[i] + k`. Call that target `want`. As `i` moves right, `vals[i]` grows, so `want` grows too. So the place where `want` sits in `vals` can only move right as well. That is the key: we keep a second pointer `j` that never goes back.

```
j = 0
for i = 0 .. m - 1:
    want = vals[i] + k
    while j < m and vals[j] < want: j += 1
    if j < m and vals[j] == want: ans += cnts[i] * cnts[j]
```

After the `while`, `j` is the first run with height `≥ want`. If that height is exactly `want`, every student of run `i` pairs with every student of run `j`: `cnts[i] · cnts[j]` pairs. If it is bigger, nobody has height `want`, and run `i` adds nothing.

**Step 3, `k = 0`: choose 2 from each run.** A run of `c` students of the same height has `c · (c - 1) / 2` pairs: each of the `c` students picks one of the other `c - 1`, and every pair is picked twice. For `c = 3` that is 3 pairs, for `c = 1` it is 0.

Let's walk Example 1 with the table above, `k = 2`:

- `i = 0` (149): `want = 151`. `j` moves past 149 and 150 and stops at run 2 (152). 152 ≠ 151, add 0. **ans = 0.**
- `i = 1` (150): `want = 152`. `j` is already at run 2, and 152 is not `< 152`, so it stays. Match: add `2 · 2 = 4`. **ans = 4.**
- `i = 2` (152): `want = 154`. `j` moves to run 3 (154). Match: add `2 · 1 = 2`. **ans = 6.**
- `i = 3` (154): `want = 156`. `j` moves to run 4. Match: add `1 · 1 = 1`. **ans = 7.**
- `i = 4` (156): `want = 158`. `j` moves to run 5. Match: add 1. **ans = 8.**
- `i = 5` (158): `want = 160`. `j` moves past the end, `j = 6 = m`. Add 0. **ans = 8.**

The answer is 8, as by hand. Notice how little `j` moved: 6 steps in all, for 6 runs.

Example 4 is worth a run too, because its matches form a chain. The heights `1 3 3 5 5 5` with `k = 2` give the runs `1 ×1`, `3 ×2`, `5 ×3`.

- `i = 0` (1): `want = 3`. `j` moves from run 0 to run 1 (3). Match: add `1 · 2 = 2`. **ans = 2.**
- `i = 1` (3): `want = 5`. `j` moves to run 2 (5). Match: add `2 · 3 = 6`. **ans = 8.**
- `i = 2` (5): `want = 7`. `j` moves past the end. Add 0. **ans = 8.**

Run 1 (the 2 students of 3) is the taller partner in the first match and the shorter partner in the second. Both matches are found, each from its shorter side, and the 3 students of 5 are never used as the shorter side because nobody is 7 cm. And Example 2 with the `k = 0` branch: the runs `155 ×2`, `160 ×3`, `170 ×1` add `1 + 3 + 0 = 4`.

**Why is no pair missed?** Take any valid pair, a shorter student of height `x` and a taller one of height `x + k`. Height `x` is some run `i`, and `x + k` is some run `t > i`. When the loop is at run `i`, the `while` stops `j` at the first run with height `≥ x + k`, which is run `t` itself, as long as `j` was not already past `t`. Could it be? `j` only passed runs with height `< want` of an earlier `i'`, and an earlier `want` is `vals[i'] + k < vals[i] + k = x + k`. So `j` never passed a run of height `x + k`. The match is found, and it adds all `cnts[i] · cnts[t]` student pairs at once. **And no pair is counted twice**, because a pair is only ever counted from its shorter height, which is 1 run.

**Why does `k = 0` need its own rule?** Run the same loop with `k = 0` on Example 2, runs `155 ×2`, `160 ×3`, `170 ×1`. For `i = 0`, `want = 155`, `j` stays at run 0, a "match" with itself: add `2 · 2 = 4`. Then `3 · 3 = 9` and `1 · 1 = 1`: total 14 instead of 4. The 4 for the run of 155 counts (A, A), (A, B), (B, A), (B, B): 2 students paired with themselves and the real pair twice. **Lesson: when the partner can come from the same group, the formula changes from `a · b` to `c · (c - 1) / 2`.**

**A wrong turn first.** It is tempting to skip the runs and use a set: "for each different height `x`, if `x + k` is in the set, count 1". On Example 1 it finds 150-152, 152-154, 154-156 and 156-158 and prints 4. **But this gives the wrong answer!** The answer is 8. The set forgets how many students share a height. **Lesson: when the question counts people, keep the count of each value, not just the value.**

**A second wrong turn.** The pair-sum lesson used pointers from both ends: `l` at the shortest, `r` at the tallest, and move one of them by comparing `h[r] - h[l]` with `k`. Let's try it on the sorted Example 1, `149 150 150 152 152 154 156 158`: `158 - 149 = 9 > 2`, so move... which one? Moving `r` left makes the difference smaller, but so does moving `l` right. Both moves shrink the difference, so the comparison does not tell us which one is safe. For a sum, the 2 moves pull in opposite directions; for a difference, they pull the same way. **Lesson: for a difference, put both pointers at the start and move them the same way; for a sum, start them at opposite ends.**

**Complexity boxes.** The brute force is `O(n^2)`. Sorting gives `O(n log n)`. After that the 2 pointers are `O(n)`: `i` moves `m` times, `j` moves at most `m` times in all, because it never goes back. A hash map of counts would also give `O(n)` after reading: for each height `x` look up `x + k`. That is a fine solution too. We use 2 pointers because this chapter is about them, and because the sorted runs make the `k = 0` case and the proof easy to see.

> **Note:** The `while` loop sits inside the `for` loop, but the total work is not `m · m`. Count the moves of `j` instead of the loops: it starts at 0, only grows, and stops at `m`. So all the `while` steps together are at most `m`. This "amortised" count is the heart of every same-direction 2-pointer proof.

## Writing The Solution

The idea is clear, so the code is short. Sanity checks first:

- Are the heights sorted before the runs are built?
- Is each run (height, count) built in 1 pass, adding to the last run when the height repeats?
- Does `k = 0` take its own branch with `c · (c - 1) / 2`?
- For `k > 0`, does `j` start at 0 once, outside the `for` loop, and never reset?
- Is the `while` condition `j < m && vals[j] < want`, with the bound first so `vals[j]` is never read past the end?
- Are `ans`, the counts and `want` 64-bit?

**C++.**

```cpp
sort(h.begin(), h.end());
vector<long long> vals, cnts;
for (long long x : h) {
    if (!vals.empty() && vals.back() == x) cnts.back()++;
    else { vals.push_back(x); cnts.push_back(1); }
}
int m = vals.size();
long long ans = 0;
if (k == 0) {
    for (long long c : cnts) ans += c * (c - 1) / 2;
} else {
    int j = 0;
    for (int i = 0; i < m; i++) {
        long long want = vals[i] + k;
        while (j < m && vals[j] < want) j++;
        long long here = (j < m && vals[j] == want) ? cnts[j] : 0;
        ans += cnts[i] * here;
    }
}
```

`cnts` is `long long` on purpose: `cnts[i] * here` multiplies 2 counts that can each be up to `10^5`, and the product `10^10` would overflow an `int` before it is even added to `ans`.

**Java.**

```java
Arrays.sort(h);
long[] vals = new long[n], cnts = new long[n];
int m = 0;
for (long x : h) {
    if (m > 0 && vals[m - 1] == x) cnts[m - 1]++;
    else { vals[m] = x; cnts[m] = 1; m++; }
}
long ans = 0;
if (k == 0) {
    for (int t = 0; t < m; t++) ans += cnts[t] * (cnts[t] - 1) / 2;
} else {
    int j = 0;
    for (int i = 0; i < m; i++) {
        long want = vals[i] + k;
        while (j < m && vals[j] < want) j++;
        long here = (j < m && vals[j] == want) ? cnts[j] : 0;
        ans += cnts[i] * here;
    }
}
```

`h` is a `long[]`, so `Arrays.sort` sorts primitives in place, fast. In Java the arrays `vals` and `cnts` are allocated with room for `n` runs, and `m` says how many are used. An `int` count would not crash on overflow: it would wrap around silently and print a wrong, often negative, number.

**About the input size.** The largest tests have 2 · 10^5 heights, close to 800 KB of input. C++ uses `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and Java uses the small `In` class (a `BufferedReader` with a `StringTokenizer`). The output is 1 number, so printing costs nothing here. The sort is the slowest part of every version, and at 2 · 10^5 numbers it takes a few milliseconds.

**Test it against the brute force.** A short stress script makes random inputs with `n` up to 10 and heights from 1 to 6, so that repeats and matches are common, and compares the fast program with the brute force on each. Small heights matter: with heights up to 10^9 a random test almost never has 2 equal heights, and the bugs around repeats and `k = 0` would hide. Such a loop finds the "distinct heights" bug and the `c · c` bug within a few tries. It will not find the `int` overflow, because small tests have small counts; that needs a test with many equal heights on purpose, which is why the hidden tests have one with 2 · 10^5 students of the same height.

[[code-tabs]]

The 5 programs do the same steps. The C version sorts with `qsort` and a comparator that returns `(x > y) - (x < y)`; writing `x - y` as the comparator would overflow for 64-bit values far apart. The JavaScript version sorts a `Float64Array`, which sorts numbers by value (a plain array's `sort()` would compare them as strings, putting 1000 before 999). Its count stays below `2^53`, so a plain number holds it exactly.

## Testing / Reflection

Let's run the code on Sample 1. We watch pointer `i` walk the runs, pointer `j` creep forward to the height `vals[i] + 2`, and the count grow.

[[visual:pair-difference-dry-run]]

The count goes `0, 4, 6, 7, 8, 8`, and `j` moves from run 0 to run 6 only once in all.

**Time complexity:** `O(n log n)` for the sort, `O(n)` for the runs and `O(m) ≤ O(n)` for the 2 pointers, so `O(n log n)` in all. For `n = 2 · 10^5` that is a few million steps, against about `2 · 10^10` for the brute force.

**Space complexity:** `O(n)` for the heights and the runs.

Interesting observations:

- **Sum or difference decides where the pointers start.** Pair sum: opposite ends, moving toward each other. Pair difference: both at the start, moving the same way.
- **Runs turn repeats into multiplication.** Instead of pairing students one by one, we pair groups: `cnts[i] · cnts[j]` at once.
- **Counting from the shorter student counts each pair once.** That is a cheap way to respect `i < j` without indexes.
- **`k = 0` is a different shape.** Pairs inside 1 group, `c · (c - 1) / 2`, not pairs between 2 groups, `a · b`.
- **The count grows like `n^2`.** Even when the inputs are small numbers, the answer can need 64 bits.
- **After sorting, the pointer never goes back.** When the target `want` only grows, its place only moves forward. That 1-line argument is what turns `O(n^2)` into `O(n)`, and it comes back in many problems of this chapter: merging, the smallest gap, or a window.

How we tested it:

- The brute force, checking all pairs, checked every small test.
- The samples and random tests with repeats catch counting distinct heights.
- Tests with `k = 0`, including all equal heights, catch `c · c` and pairing a student with itself.
- 2 · 10^5 students with only 2 heights, and all equal heights with `k = 0`, push the count to about `10^10` and `2 · 10^10`, which catches an `int` count.
- `k = 10^9` and the largest difference `10^9 - 1` check the bounds and `vals[i] + k` near `2 · 10^9`.
- 2 · 10^5 students catch the `O(n^2)` loop over all pairs.

Common mistakes:

- Counting pairs of heights instead of pairs of students.
- Using `c · c` or `c · c / 2` for `k = 0` instead of `c · (c - 1) / 2`.
- Resetting `j` to 0 (or to `i`) for every `i`, which brings back `O(n^2)` on many distinct heights.
- Reading `vals[j]` before checking `j < m`.
- Keeping the count, or a product of 2 counts, in a 32-bit `int`.

Related problems in this chapter: `budget-pair-count-sorted` (count pairs with a sum within a budget, pointers from both ends), `closest-pair-to-target` (the pair sum closest to a target) and `smallest-gap-two-lists` (the smallest difference between 2 sorted lists, pointers on 2 sequences).

Interview follow-ups:

- **What if the question is "difference at most `k`"?** Then for each `i`, all heights in `[vals[i], vals[i] + k]` count. Keep a window: `j` moves while `h[j] - h[i] ≤ k`, and add `j - i - 1` per student. Still `O(n log n)`.
- **What if you may not sort (the order matters elsewhere)?** Use a hash map from height to count. For `k > 0` add `cnt[x] · cnt[x + k]` over the distinct `x`; for `k = 0` add `c · (c - 1) / 2`. `O(n)` expected.
- **What if you must list the pairs, not count them?** The output itself can have `2 · 10^10` lines, so ask for limits first. Then walk the 2 runs and print each combination.
- **What if `k` can be negative?** `|h[i] - h[j]|` is never negative, so the answer is 0. Say it and handle it before the loop.
- **What if there are 2 different blocks, of `k1` and `k2` cm?** Do the same count for each block separately and add them, as long as `k1 ≠ k2`; if both are equal, a pair would be counted twice, so count it once. This question shows that you really understood the "each pair once" rule.
- **What if the heights arrive one by one and you must answer after each?** Keep a hash map of counts; a new height `x` adds `cnt[x - k] + cnt[x + k]` new pairs (or `cnt[x]` for `k = 0`) before it is added itself.

**Revision card:** sort; runs (height, count); `k > 0`: same-direction pointers, `j` only forward to `vals[i] + k`, add `cnts[i] · cnts[j]`; `k = 0`: `c · (c - 1) / 2` per run; 64-bit count; `O(n log n)`.

**For a pair difference, start both pointers at the same end and let the second one only move forward; for repeats, count groups, not people one by one.**
