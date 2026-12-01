## Problem

**Split `n ≤ 20` students (an even number) into two teams of exactly `n / 2`. Print the smallest difference between the two teams' rating sums, and how many splits reach it. A split and the same split with the teams swapped count once.**

```text
Input           Output
6               3 2
12 6 5 1 7 2
```

The total is 33. Team A `{12, 5, 1}` = 18 against `{6, 7, 2}` = 15, and team A `{12, 1, 2}` = 15 against `{6, 5, 7}` = 18: two splits with difference 3, and none better.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions change the answer completely: "must the teams have the same size?" and "is a split counted again when the teams are swapped?" A wrong guess on either one gives a different number on every test.

Let's break the statement into its **key parts**:

- There are `n` students, and `n` is **even**.
- Each team gets **exactly `n / 2`** students. Not "about half": exactly half.
- A team's strength is the **sum** of its ratings.
- We want the **smallest** `|sumA - sumB|`, and the **number of splits** that reach it.
- The teams have **no names**. `{12, 5, 1} | {6, 7, 2}` and `{6, 7, 2} | {12, 5, 1}` are **one** split.
- Students with equal ratings are **still different students**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<long long, long long> splitTeams(const vector<long long>& r) {
    // return {smallest difference, number of splits that reach it}
}
```

We don't know the body yet. But we know it returns two numbers, and that we will have to look at many splits, because the ratings are arbitrary.

### Questions about the input

- Can `n` be 2? **Yes.** Then there is exactly one split.
- Is `n` always even? **Yes.**
- Can ratings repeat? **Yes.** Equal ratings often create many best splits.
- Are the ratings sorted? **No.** The order does not matter for the answer.
- How big is `n`? **At most 20.**

### Questions about the numbers

- How big is a team's strength? **At most `10 · 10^6 = 10^7`.** It fits easily in 32 bits; we still use 64-bit sums out of habit.
- How many splits are there? **`C(20, 10) / 2 = 92378`** for `n = 20`.
- Can the difference be 0? **Yes**, but only if the total is even.

### Questions about the output

- Two numbers? **Yes**: the difference, then the count.
- Is the count always at least 1? **Yes.** Some split is always the best.
- What if all ratings are equal? **Every split** has difference 0, so the count is the number of all splits.

> **Note:** "Count the ways" questions hide a trap in what counts as "one way". Write down two arrangements and ask: are these the same or different? Here, swapping the teams is the same; swapping two equal-rated students between the teams is different.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Each student must go to team A or team B. That is the **pick/not-pick** recursion of the lesson, read as "join A" or "join B". A first plan: try every assignment, keep those with equal sizes, and compute the difference.

Let's look at three examples first.

```text
n = 2, r = [5, 9]   ->  4 1
```

**Why this example?** The smallest case. There is only one split, `{5} | {9}`. If a solution prints `4 2` here, it counts the swapped split again.

```text
n = 4, r = [7, 7, 7, 7]   ->  0 3
```

**Why this example?** All ratings are equal. The first student can be paired with any of the other 3, so there are 3 splits, each with difference 0. Counting "team A can be any 2 of 4 students" gives `C(4, 2) = 6`, which counts each split twice.

```text
n = 6, r = [12, 6, 5, 1, 7, 2]   ->  3 2
```

**Why this example?** The total is 33, odd, so 0 is impossible. Two different splits reach the best difference 3. It is small enough to run by hand (10 splits) and has a tie at the best value. This is our main example.

One more small case is worth keeping in mind: `r = [5, 5, 1, 1]`. The first student (5) can be paired with the other 5, giving `{5, 5} | {1, 1}`, difference 8; or with either 1, giving `{5, 1} | {5, 1}`, difference 0. The two splits with difference 0 look identical when you write only the ratings, but one pairs the first student with `r[2]` and the other with `r[3]`. So the answer is `0 2`. A solution that removes duplicate ratings, or stores the teams as sets of **values**, prints `0 1` and is wrong.

Some observations:

- **Observation 1:** a split is fixed by team A alone: team B is "everyone else". So we only need to choose `n / 2` students for team A.
- **Observation 2:** if we choose team A freely, each split appears **twice**: once with the first team as A, once with the second team as A. To see each split once, **fix the first student in team A**. Then team B is the team without the first student, and there is no second copy.
- **Observation 3:** `sumB = total - sumA`, so `|sumA - sumB| = |total - 2 · sumA|`. Knowing one team's sum is enough.
- **Observation 4:** once one team has `n / 2` students, the choices for the students left are **forced**: all of them go to the other team. The search can stop right there.

### Brute force

The simplest correct method: every bitmask with exactly `n / 2` bits set is a team A. Keep only the masks that contain the first student (bit 0), compute `sumA`, and compare `|total - 2 · sumA|` with the best so far.

```python
best, ways = None, 0
for mask in range(1 << n):
    if mask & 1 == 0 or bin(mask).count("1") != n // 2:
        continue
    sum_a = sum(r[i] for i in range(n) if mask >> i & 1)
    diff = abs(total - 2 * sum_a)
    if best is None or diff < best:
        best, ways = diff, 1
    elif diff == best:
        ways += 1
```

It looks at `2^n` masks and keeps `C(n - 1, n/2 - 1)` of them. For `n = 20` that is about `10^6` masks, and here it is fast enough. So why do anything else? Because the brute force throws most of its work away: of the `2^20 = 1048576` masks, only 92378 are real splits. The recursion below visits the real splits and almost nothing else, and the idea of **pruning** it teaches is what makes bigger searches possible.

Notice also the "keep the best and count it" pattern. When a smaller difference appears, the count **restarts at 1**. When the same difference appears again, the count goes **up by 1**. Both branches matter: forgetting the restart keeps counting splits of an old, worse difference.

### Optimal

Let's place the students one by one. A frame knows:

- `i`: the next student to place;
- `size_a`, `sum_a`: how many students team A has, and their total;
- `size_b`, `sum_b`: the same for team B.

From a frame, student `i` joins team A (one call) or team B (the other call). That is the whole recursion, plus two stopping rules from Observation 4:

- if `size_a == n / 2`, team A is full. Every student from `i` on joins team B. Their total is `suffix[i] = r[i] + r[i+1] + ... + r[n-1]`, so team B ends with `sum_b + suffix[i]`. Record the difference and return.
- if `size_b == n / 2`, team B is full. Team A ends with `sum_a + suffix[i]`. Record and return.

```python
def go(i, size_a, sum_a, size_b, sum_b):
    if size_a == half:
        record(abs(sum_a - (sum_b + suffix[i])))
        return
    if size_b == half:
        record(abs(sum_a + suffix[i] - sum_b))
        return
    go(i + 1, size_a + 1, sum_a + r[i], size_b, sum_b)  # student i joins A
    go(i + 1, size_a, sum_a, size_b + 1, sum_b + r[i])  # student i joins B
```

The first call is `go(1, 1, r[0], 0, 0)`: the first student, `r[0]`, is already in team A, and we start deciding from `r[1]`. That is Observation 2 in code.

The suffix sums are a small table from the prefix-sum stage, built from the right:

```python
suffix = [0] * (n + 1)
for i in range(n - 1, -1, -1):
    suffix[i] = suffix[i + 1] + r[i]
```

Do we ever reach `i == n`? No. Team A and team B together get `n` students, each at most `n / 2`. Before the last student is placed, one team must already be full, and the frame stops there. So the two pruning checks are also the base cases.

#### The tree, drawn

Here is the tree for the first sample. Each line shows the two teams after one more student is placed. A leaf is reached as soon as a team has 3 students.

```text
A={12} B={}
├── 6 joins A: A={12,6} B={}
│   ├── 5 joins A: A={12,6,5}  A is full, B gets 1,7,2: 23 vs 10, diff 13
│   └── 5 joins B: A={12,6} B={5}
│       ├── 1 joins A: A={12,6,1}  A is full: 19 vs 14, diff 5
│       └── 1 joins B: A={12,6} B={5,1}
│           ├── 7 joins A: A={12,6,7}  A is full: 25 vs 8, diff 17
│           └── 7 joins B: B={5,1,7}  B is full, A gets 2: 20 vs 13, diff 7
└── 6 joins B: A={12} B={6}
    ├── 5 joins A: A={12,5} B={6}
    │   ├── 1 joins A: A={12,5,1}  A is full: 18 vs 15, diff 3
    │   └── 1 joins B: A={12,5} B={6,1}
    │       ├── 7 joins A: A={12,5,7}  A is full: 24 vs 9, diff 15
    │       └── 7 joins B: B={6,1,7}  B is full, A gets 2: 19 vs 14, diff 5
    └── 5 joins B: A={12} B={6,5}
        ├── 1 joins A: A={12,1} B={6,5}
        │   ├── 7 joins A: A={12,1,7}  A is full: 20 vs 13, diff 7
        │   └── 7 joins B: B={6,5,7}  B is full, A gets 2: 15 vs 18, diff 3
        └── 1 joins B: B={6,5,1}  B is full, A gets 7,2: 21 vs 12, diff 9
```

The leaves, from top to bottom, have differences 13, 5, 17, 7, 3, 15, 5, 7, 3, 9. That is 10 leaves: exactly `C(5, 2) = 10`, the number of ways to choose team A's other two students from the 5 students after the first student.

#### Hand run from index 0

Let's follow the first few frames as the stack grows, with `half = 3` and `suffix = [33, 21, 15, 10, 9, 2, 0]`. Here `r[i]` is the student at index `i`:

```text
go(1, A: 1 the first student2, B: 0 students 0)       r[1] = 6 joins A
  go(2, A: 2 students 18, B: 0)               r[2] = 5 joins A
    go(3, A: 3 students 23, B: 0)             A is full: B = 0 + suffix[3] = 10, diff |23 - 10| = 13
                                              best = 13, ways = 1
  go(2, ...) continues: r[2] = 5 joins B
    go(3, A: 2 students 18, B: 1 student 5)   r[3] = 1 joins A
      go(4, A: 3 students 19, B: 5)           A is full: B = 5 + suffix[4] = 14, diff 5
                                              best = 5, ways = 1
      go(4, A: 2 students 18, B: 2 students 6) r[3] went to B; r[4] = 7 joins A
        go(5, A: 3 students 25, B: 6)         A is full: B = 6 + 2 = 8, diff 17      no change
        go(5, A: 2 students 18, B: 3 students 13)  B is full: A = 18 + 2 = 20, diff 7  no change
```

The running best goes 13, then 5. Later the leaf `A = {12, 5, 1}` gives 3: smaller, so `best = 3`, `ways = 1`. Further on, `A = {12, 1, 2}` gives 3 again: equal, so `ways = 2`. No leaf gives less than 3. The answer is `3 2`.

Here is what `record` does at each of the 10 leaves, in the order the tree reaches them:

```text
leaf  team A        diff   what record does          best  ways
1     {12, 6, 5}     13    first split: start          13     1
2     {12, 6, 1}      5    smaller: restart            5      1
3     {12, 6, 7}     17    bigger: nothing             5      1
4     {12, 6, 2}      7    bigger: nothing             5      1
5     {12, 5, 1}      3    smaller: restart            3      1
6     {12, 5, 7}     15    bigger: nothing             3      1
7     {12, 5, 2}      5    bigger: nothing             3      1
8     {12, 1, 7}      7    bigger: nothing             3      1
9     {12, 1, 2}      3    equal: add one              3      2
10    {12, 7, 2}      9    bigger: nothing             3      2
```

Three kinds of update, and each one appears. A test where the best value is found first and never again checks the "start" case; a test with many ties, like all-equal ratings, checks the "add one" case thousands of times.

Notice the frame `go(5, A: 2 students 18, B: 3 students 13)`. Team A is **not** full, team B is. The last student, `r[5] = 2`, is forced into team A. The check on `size_b` handles it; without that check, the recursion would also try "`r[5]` joins B", making team B too big.

#### Hand run on the second sample

`r = [7, 7, 7, 7]`, `half = 2`, `suffix = [28, 21, 14, 7, 0]`. The first student is in team A with 7.

```text
go(1, A: 1 student 7, B: 0)          r[1] joins A
  go(2, A: 2 students 14, B: 0)      A is full: B = 0 + suffix[2] = 14, diff 0   best = 0, ways = 1
go(1, ...) continues: r[1] joins B
  go(2, A: 1 student 7, B: 1 student 7)    r[2] joins A
    go(3, A: 2 students 14, B: 7)    A is full: B = 7 + suffix[3] = 14, diff 0   ways = 2
  go(2, ...) continues: r[2] joins B
    go(3, A: 1 student 7, B: 2 students 14)  B is full: A = 7 + suffix[3] = 14, diff 0   ways = 3
```

Three leaves, three splits: the first student with `r[1]`, with `r[2]`, or with `r[3]`. The ratings are all equal, but the students are not, so the three splits are different. And there is no fourth, fifth or sixth leaf, because the first student never leaves team A.

#### How much does pruning save?

Without any size rule, the pick/not-pick tree has `2^(n-1)` leaves (the first student is fixed): 524288 for `n = 20`, most of them with unequal teams. With the two pruning checks, the leaves are exactly the real splits, `C(n-1, n/2-1)`:

```text
n      plain tree leaves 2^(n-1)    pruned leaves C(n-1, n/2-1)
6      32                           10
10     512                          126
16     32768                        6435
20     524288                       92378
```

For `n = 20` the pruned tree has about 5.7 times fewer leaves, and each leaf does `O(1)` work, because the suffix sum replaces a loop over the students left. The gain grows with `n`: the share of real splits among all assignments shrinks roughly like `1 / sqrt(n)`.

> **Note:** This is the first kind of **pruning**: cutting off a branch because the rest of it is **forced** or **impossible**, not because it looks bad. It is always safe, because no valid answer is lost. The second kind, cutting a branch because it **cannot beat** the best answer so far, needs a proof each time; for this problem it is tricky, because we also have to count ties.

#### Carrying sums, not lists

The lesson's backtracking keeps the chosen items in a list `cur`, with a push before the call and a pop after it. We could do that here too: keep team A as a list, push `r[i]` before "joins A" and pop it after. But look at what the answer needs: only the two sizes and the two sums. Passing them as arguments means **nothing has to be undone**: each frame has its own copies, and returning to the parent automatically restores the parent's values. That is why this recursion has no `pop`.

```python
# with a list: every change must be undone
team_a.append(r[i])
go(i + 1, ...)
team_a.pop()

# with arguments: the parent's values are untouched
go(i + 1, size_a + 1, sum_a + r[i], size_b, sum_b)
```

The list version is needed only when the answer is the team itself, for example in the follow-up "print one best split". Then the list is copied at the moment a new best appears.

#### Could we prune more?

The full-team rule cuts branches whose rest is forced. A stronger idea is a **bound**: if even the best possible finish of a branch cannot reach the current best difference, skip it. For example, if team A already has more than `total / 2 + best / 2`, every finish gives a difference bigger than `best`, so the branch can be skipped.

That works when we only want the minimum. But we also count ties, so the rule must skip a branch only when every finish is **strictly** worse; skipping an equal one would lose a split from the count. It also needs care with the order of students: sorting the ratings from big to small makes the bound bite earlier. For `n ≤ 20` the simple full-team rule is already fast, so the references keep only that. **Lesson: add a pruning rule only when you can prove it never removes an answer, and only when it is needed.**

#### Why fixing the first student is correct

Every split has two teams, and exactly one of them contains the first student. Call that team "A". This gives each split exactly one name, so each split is counted once. In the other direction, every choice of team A that contains the first student and has `n / 2` students is a real split. So the leaves of our tree and the splits match one to one.

#### Wrong turns worth seeing

**Wrong turn 1: no size count.** The plain pick/not-pick tree, with a leaf only at `i == n`, also tries teams of 1 and 5 students, or 2 and 4. On the first sample it finds `{12, 5} | {6, 1, 7, 2}`, 17 against 16, difference 1, which is not allowed: the teams have 2 and 4 students. It prints `1 1` instead of `3 2`. **Lesson: every rule of the statement must become either a check in the base case or a value carried in the arguments.**

**Wrong turn 2: counting each split twice.** Starting from `go(0, 0, 0, 0, 0)`, the first student may join either team. Every split is then found twice, and the count doubles: the second sample prints `0 6` instead of `0 3`. The difference is still right, so this mistake survives a quick check of the first number. **Lesson: when the two sides are interchangeable, fix one element to one side to break the symmetry.**

**Wrong turn 3: the pruned leaf forgets the students left.** When team A is full, it is tempting to compare `sum_a` with `sum_b` as it is. But the students from `i` on are not in team B yet; they must be added. On the first sample, the very first leaf compares 23 with 0 and records 23 instead of 13. **Lesson: when you stop early, write down what the stopped part would have done, and add it yourself. Here a suffix sum says it in one number.**

**Wrong turn 4: not restarting the count.** If the count is only ever increased when `diff <= best`, the splits of earlier, worse differences stay in it. In the hand run, `ways` would be 3 after the leaf with difference 3, counting the leaves with 13 and 5 too. **Lesson: a "best and its count" pair is updated in two different ways, and both must be written.**

#### Why it is correct: a short proof

By the leap of faith, assume `go(i, ...)` records the difference of **every** valid completion of the current partial split exactly once. At a frame where a team is full, there is exactly one valid completion (everyone left joins the other team), and we record it. At any other frame, both teams have room, so student `i` can go to either side; the two calls cover the completions with student `i` in A and those with student `i` in B, which are all the completions and do not overlap. Starting from the first student in team A, the root covers every split exactly once. `record` keeps the minimum and the number of times it was seen, so the output is correct.

#### How deep and how fast?

Each call places one student, so the depth is at most `n = 20` frames below the root. The number of leaves is `C(n-1, n/2-1) = 92378` for `n = 20`; inner nodes are a few times more. All of this is well under a second in any language, even Python.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the first call put the first student in team A: `go(1, 1, r[0], 0, 0)`? Yes.
- Are both "team full" checks at the top of `go`, before any recursive call? Yes.
- When a team is full, is `suffix[i]` added to the **other** team? Yes.
- Is `suffix` of size `n + 1`, with `suffix[n] = 0`, so `suffix[i]` is safe for every `i`? Yes.
- Does `record` restart the count at 1 for a smaller difference and add 1 for an equal one? Yes.
- For `n = 2`, does it work? Yes: after `r[0]` joins A, team A is full at once, and `r[1]` joins B.

The Python, C++ and Java references keep `diff` in a variable before recording it, so the dry run can show each split's difference.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame where a team becomes full is one split. Watch the two teams' sizes and sums, and the difference of each split.

[[visual:teams-dry-run]]

### What is the time complexity?

The tree has `C(n-1, n/2-1)` leaves, each found in `O(1)` thanks to the suffix sums, and a few times as many inner nodes. So the time complexity is `O(C(n, n/2))`: 92378 leaves for `n = 20`. The brute force over bitmasks is `O(2^n · n)`.

### What is the space complexity?

The recursion is at most `n + 1` frames deep: `O(n)`. The suffix sums take `O(n)`. Nothing else is stored: we keep only the best difference and its count, not the splits.

### Interesting observations

- The two pruning checks are also the base cases. A good stopping rule often makes the plain base case `i == n` unreachable.
- Fixing one student to one side halves the work and fixes the counting at the same time. Symmetry breaking is both a speed trick and a correctness trick.
- A suffix sum turned "add up the rest" from a loop into one lookup. Small tables from earlier stages keep paying off inside recursions.
- Only `C(n, n/2)` of the `2^n` assignments have equal teams, about `2^n · sqrt(2 / (π n))`. For `n = 20` that is about one in six, and counting each split once halves it again.
- We never stored a team. Carrying sizes and sums in the arguments was enough, because the answer only depends on them.
- The count can be large even when the best difference is obvious: with all ratings equal, every one of the 92378 splits for `n = 20` is a best split, and each must be reached and counted.

### Common mistakes

- Allowing teams of unequal size.
- Letting the first student join either team, which doubles the count.
- Forgetting to add the students left when a team is full.
- Updating the count only with `+1`, never restarting it when a better difference appears.
- Comparing with `<=` when updating the best and restarting the count each time, which loses the earlier ties.
- Counting equal-rated students as one, which undercounts the splits.
- Building `suffix` with `n` entries instead of `n + 1`, so that `suffix[i]` for `i = n` reads past the end in C++ or Java (here `i = n` is never reached, but the habit is risky).

### Edge cases our tests check

`n = 2` (one split); all ratings equal (92378 ties for `n = 20`, and 24310 for `n = 18`); an odd total; powers of two, where every team sum is different; one very strong student; equal pairs ("twins"), which make difference 0 reachable in many ways; ratings from only 3 values; ratings near `10^6`; and random cases from `n = 4` to `n = 20`.

### Interview follow-ups

- "Print one best split, not the count." Keep the current team A in a list with push and pop (backtracking), and copy it when a new best appears.
- "Teams of sizes `k` and `n - k`." Change `half` into two limits, `k` for team A and `n - k` for team B. When `k ≠ n - k`, the teams are no longer interchangeable, so do not fix the first student.
- "What if `n` is up to 40?" `C(40, 20)` is about `1.4 · 10^11`, too many. Use meet in the middle: for each half and each size `c`, list the sums of choosing `c` students; then match left size `c` with right size `n/2 - c`, sort, and find the closest sums with binary search. That is the idea of the problem on splitting truck loads.
- "Three teams of `n / 3`." The same recursion with three sizes and three sums; fix the first student in team A, and the first student not in A in team B, to remove the 6 orderings.
- "Ratings can be negative." Nothing changes in the search: it never used the sign.
- "Each student also has a role, and each team needs exactly one captain." Carry one more argument per team, the number of captains so far, and prune when a team would get a second captain or can no longer get one. Every extra rule becomes an argument and a check.

**Reflection links a new idea to an old one: the pick/not-pick tree of the lesson becomes "join A or join B", the size limit becomes a pruning rule, and the suffix sum from the prefix-sum stage finishes a pruned branch in one step. Fixing the first student is the same trick as counting unordered pairs `i < j`: give each object one name, and count it once.**
