## Problem

**A student must finish `n` files, one at a time, from hour 0. File `i` needs `p[i]` hours and is due at hour `d[i]`. Its lateness is `max(0, finish - d[i])`. Choose the order of the files so that the largest lateness is as small as possible, and print it.**

```text
Input      Output
1          2
4
5 6
1 3
2 4
3 9
```

Do the files in order of their due hours: 3, 4, 6, 9. They end at hours 1, 3, 8 and 11. The first two are early. The 5-hour file is due at hour 6 and ends at hour 8: late by 2. The last one is due at hour 9 and ends at hour 11: late by 2. So the largest lateness is 2, and no order does better.

## Understand The Problem

Let's not jump to code. Scheduling problems come with many rules that "sound right": shortest first, most urgent first, least spare time first. Some of them are right for other questions and wrong for this one. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "what exactly is being measured?" Here it is not the number of late files, not the total lateness, but the **largest** lateness. Each of those three questions has a different best order.

Let's break the statement into its **key parts**:

- **One file at a time**, from **hour 0**, with **no breaks** and no splitting a file.
- If the files before file `i` took `T` hours, it ends at hour **`T + p[i]`**.
- Its lateness is **`max(0, finish - d[i])`**. Ending **exactly** at `d[i]` is on time.
- **Every** file must be done, late or not. We do not skip files.
- We choose the **order**.
- We want the **largest** lateness to be as **small** as possible.
- `t` students, each on their own.

Before any logic, let's write the shape of the function we will fill in:

```python
def least_lateness(hours, due):
    # hours[i]: hours file i needs
    # due[i]:   the hour at which file i is due
    # return:   the smallest possible largest lateness
    ...
```

We don't know the body yet. But we know it gets one student and returns one number.

### Questions about the input

- How many files? **1 to `10^5`** for a student, `10^5` over the whole file.
- Are they sorted? **No.**
- Can two files be due at the same hour? **Yes.**
- Can a file be impossible to finish on time, like `p = 5, d = 1`? **Yes.** It just has some lateness.
- How big are the numbers? **Up to `10^9`** each.

### Questions about the schedule

- Does a break ever help? **No.** A break pushes every later file later.
- Does the order change when the last file ends? **No.** The last file always ends at `P = p[1] + ... + p[n]`.
- Then what does the order change? **Which file ends late, and by how much.**

### Questions about the output

- Can the answer be 0? **Yes**, when every file can be on time. **Never negative**: an early file has lateness 0, not a negative lateness.
- How big can it be? The clock can reach `10^5 · 10^9 = 10^14`, far past `2147483647`. **Use 64 bits.**
- Is there always an answer? **Yes**, every order is allowed and gives some number.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If the student could skip files, or if the marks were cut by the **number** of late files, we would need a different method, with a heap.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(4, 10)            ->  0
```

**Why this example?** One file that ends at hour 4, six hours early. Its lateness is 0, not -6. Our code must print 0 here, and a code that forgets the `max(0, ...)` prints -6.

```text
(1, 1) (3, 2)      ->  2
```

**Why this example?** The smallest case where "least spare time first" fails. The spare time, or slack, is `d - p`: 0 for the first file, -1 for the second. Least slack first does the 3-hour file first: it ends at 3 (late by 1), and the 1-hour file ends at 4 (late by 3). Answer 3. Due hour first does the 1-hour file first: it ends at 1 (on time), and the 3-hour file ends at 4 (late by 2). Answer 2.

```text
(1, 10) (1, 10) (8, 9)   ->  0
```

**Why this example?** Here "shortest first" fails. It does the two 1-hour files first, and the 8-hour file ends at hour 10, late by 1. Due hour first does the 8-hour file first (due 9, ends at 8), then the short files end at 9 and 10, exactly on time. Answer 0.

```text
(5, 1) (5, 1) (5, 1)     ->  14
```

**Why this example?** Every file is hopeless, and the answer is large. Whatever the order, the last file ends at hour 15, and it was due at hour 1: late by 14. The answer is decided by the total, not by a clever order.

We will use the first sample, `(5, 6) (1, 3) (2, 4) (3, 9)`, for the hand runs. It has 4 files: small enough to keep in mind, but the input order (largest lateness 4), shortest first (5), least slack first (4) and the right order (2) all give different answers.

Some observations:

- The last file always ends at `P`, the total of all hours. So the answer is at least `P - (the latest due hour)`.
- Each file `i` ends at least `p[i]` hours after hour 0: the answer is at least `p[i] - d[i]` for every `i`.
- A file with an **early due hour** is in danger late in the order. A file with a **late due hour** can wait.
- The length of a file matters only through the clock: every file pushes every later file by its hours, whatever we do.

### Brute force

Let's start from index 0, as on paper. With `n` files there are `n!` orders. For each order, run the clock, compute `max(0, clock - d)` for each file, and take the largest. The smallest of these "largest" values over all orders is the answer.

```python
best = None
for order in permutations(files):
    clock = 0
    worst = 0
    for p, d in order:
        clock += p
        worst = max(worst, clock - d)
    if best is None or worst < best:
        best = worst
```

Let's run a few orders of the first sample by hand. The files are `A = (5, 6)`, `B = (1, 3)`, `C = (2, 4)`, `D = (3, 9)`.

```text
order A B C D:  A ends 5 (late -1); B ends 6 (late 3); C ends 8 (late 4); D ends 11 (late 2)  -> 4
order B C D A:  B ends 1 (late -2); C ends 3 (late -1); D ends 6 (late -3); A ends 11 (late 5) -> 5
order B C A D:  B ends 1 (late -2); C ends 3 (late -1); A ends 8 (late 2); D ends 11 (late 2)  -> 2
```

The second order is "shortest first", and it is the worst of the three: the 5-hour file, due at hour 6, is pushed to the very end. The third order is "due hour first", and it gives 2. Trying all 24 orders confirms 2.

This is our `solutions/brute.py`. It is correct, but `n!` explodes: 10 files give 3628800 orders, 20 files about `2.4 · 10^18`. For `10^5` files it is hopeless.

Let's look at the **complexity boxes**:

- `O(n log n)`: sorting by the right key. Great, if we find it.
- `O(n)`: one pass without sorting. Not likely: the order clearly matters.
- `O(n! · n)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. "A file with an early due hour is in danger late in the order" is the one that leads to the key.

### Optimal

Let's try the natural greedies first, and check each one against the brute force.

**Wrong turn 1: "shortest file first".** It finishes many files quickly, and it is the best rule for the **average** finishing hour. Run it on `(1, 10) (1, 10) (8, 9)`: the 8-hour file ends at 10, late by 1. **But this is a wrong answer!** The answer is 0. Shortest first never looks at the due hours, so a long file due soon goes last.

**Wrong turn 2: "least slack first".** Slack is `d - p`, the hours a file can wait before it must start. It sounds like the cleverest rule. Run it on `(1, 1) (3, 2)`: slacks 0 and -1, so the 3-hour file goes first, and the answer is 3. **But this is a wrong answer too!** The answer is 2. The 3-hour file is hopeless either way; making it go first only pushes the short file late as well.

The lesson for our toolbox: **a key that sounds clever is not a proof. Prove the key with a swap, or test it against a brute force.**

So let's prove a key. We use the **exchange argument on neighbours**. Take any order, and look at two files `i` and `j` next to each other, `i` just before `j`. Say the files before them end at hour `T`.

If `i` goes first:

```text
i ends at T + p[i],          lateness T + p[i] - d[i]
j ends at T + p[i] + p[j],   lateness T + p[i] + p[j] - d[j]
```

If `j` goes first:

```text
j ends at T + p[j],          lateness T + p[j] - d[j]
i ends at T + p[i] + p[j],   lateness T + p[i] + p[j] - d[i]
```

(We write the lateness without the `max(0, ...)`; adding the 0 at the end does not change the comparison.) Everything before the pair is the same. Everything after the pair is the same too, because the pair **always ends at hour `T + p[i] + p[j]`**, in either order.

Now suppose `d[i] ≤ d[j]`. With `i` first, the two lateness values are `T + p[i] - d[i]` and `T + p[i] + p[j] - d[j]`. Both are at most `T + p[i] + p[j] - d[i]`: the first because `p[j] ≥ 0`, and the second because `d[j] ≥ d[i]`. And `T + p[i] + p[j] - d[i]` is exactly the lateness of `i` in the **other** order. So the larger of the pair's two lateness values with `i` first is **at most** the larger one with `j` first.

In words: **the pair always ends at the same hour, so the file that ends there should be the one due later.** Of two neighbours, the one due earlier goes first. Swapping a pair that breaks this rule never makes the answer worse.

**Recap**:

1. Any order can be turned into "sorted by due hour" by swapping neighbours that break the rule, like bubble sort.
2. Each such swap never makes the largest lateness larger.
3. So the order sorted by due hour is at least as good as the best order: it **is** a best order.

This rule is called **earliest due first**. Notice that the hours `p` did not appear in the comparison at all. That is why "shortest first" and "least slack first", which both use `p`, are traps.

Here is the pseudocode:

```text
sort files by due hour, earliest first
clock = 0, worst = 0
for each file (p, d) in this order:
    clock = clock + p
    worst = max(worst, clock - d)
return worst
```

Starting `worst` at 0 does the `max(0, ...)` for us: if every file is early, `worst` stays 0.

Let's run it by hand on the first sample, from index 0 of the sorted list. Sorted by due hour: `(1, 3) (2, 4) (5, 6) (3, 9)`.

```text
file (1, 3):  clock 0 + 1 = 1     late 1 - 3 = -2     worst 0
file (2, 4):  clock 1 + 2 = 3     late 3 - 4 = -1     worst 0
file (5, 6):  clock 3 + 5 = 8     late 8 - 6 = 2      worst 2
file (3, 9):  clock 8 + 3 = 11    late 11 - 9 = 2     worst 2
answer: 2
```

That is 2, the same as the brute force. Two files tie for the largest lateness; that is fine, we only print the number.

Let's run `(1, 1) (3, 2)`, the trap for least slack first. Sorted by due hour: `(1, 1) (3, 2)`.

```text
file (1, 1):  clock 1    late 0     worst 0
file (3, 2):  clock 4    late 2     worst 2
answer: 2
```

And `(4, 10)`, the single early file:

```text
file (4, 10): clock 4    late -6    worst 0
answer: 0
```

The lateness is -6, but `worst` started at 0 and stays 0. That is the rule "never negative".

**Remaining problem #1: the clock is big.** It is a sum of up to `10^5` values of up to `10^9`. Use `long long` in C and C++, `long` in Java. Python never overflows. In JavaScript every value here stays below `2^53`, so a `Number` is exact.

**Remaining problem #2: the start value of `worst`.** Start at 0, not at the smallest number and not at the first file's lateness. Both of those can give a negative answer.

**Remaining problem #3: ties on the due hour.** Files due at the same hour can go in any order: with `d[i] = d[j]` the swap argument works both ways. So any sort by due hour is fine, stable or not.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we sort by **due hour**, earliest first? Yes.
- Do we ignore `p` in the sort? Yes, `p` only moves the clock.
- Does `worst` start at **0**? Yes.
- Is the clock **64-bit**? Yes.
- Is a file that ends exactly at `d` counted as on time? Yes: `clock - d = 0`.
- Do the pairs `(p, d)` stay together while sorting? Yes: we sort indices, or structs in C.

[[code-tabs]]

> **Note:** See how short the loop is: add, subtract, keep the largest. The real work was the swap, which showed that only the due hours decide the order. Writing the two cases of the swap side by side, as we did above, makes such proofs almost mechanical.

> **Note:** Testing a greedy against a brute force is the fastest way to kill a wrong idea. Both wrong turns of this editorial fail on random tests with only 2 or 3 files, and the tiny failing case shows the flaw at once.

## Testing / Reflection

Let's watch the code on the first sample. Each step adds a file to the clock, then compares the clock with its due hour and keeps the worst lateness.

[[visual:project-files-dry-run]]

### What is the time complexity?

Sorting `n` files costs `O(n log n)`. The loop is `O(n)`. The time complexity is `O(n log n)` per student, and `O(N log N)` over the whole file with `N ≤ 10^5`: well under a second in every language.

### What is the space complexity?

The two arrays and the array of indices: `O(n)`. The clock and the worst lateness are two numbers.

### Interesting observations

- The best order uses **only the due hours**. The hours `p` change the clock, but never the order. This surprises many people, and it is the heart of the proof.
- Three similar questions, three different keys: the largest lateness wants **earliest due first**; the average finishing hour wants **shortest first**; the most files on time wants due order **plus a max-heap** that drops the longest file, as in the lesson.
- The pair argument used one fact: the pair always ends at the same hour. The same fact gave "slowest eater first" in the paratha problem. When two neighbours together always end at the same moment, ask which of them can best afford to end there.
- Earliest due first also answers a yes/no question: "can every file be on time?" Yes exactly when the answer is 0. In the lesson, the same check sits inside a binary search for the smallest press speed.
- The answer does not depend on the order among files with equal due hours, so many orders can be best. We print the number, so we never have to choose.

### Common mistakes

- **Shortest first.** Our `trap` tests have long files due early.
- **Least slack first.** Our `slack` tests are built from pairs like `(1, 1) (3, 2)`.
- **A negative answer.** Starting `worst` at the smallest number prints a negative lateness when everyone is early. Our `early` tests and the second sample catch it.
- **An `int` clock.** On the big tests the clock passes `2147483647`.
- **`>=` thinking.** A file that ends exactly at `d` is on time; here that is automatic, since `clock - d = 0` does not raise `worst` above 0.
- **Sorting `p` and `d` as two separate lists.** Then hours and due hours belong to different files.

### Edge cases our tests check

One file on time, one file that must be late, two equal files; the largest values with a clock past `2147483647`; a huge file due at hour 1; the slack trap `(1, 1) (3, 2)` and `(4, 3) (1, 1)`; the shortest-first trap; every file exactly on time; every file hopeless; one shared due hour; and `2000` small students in one file.

### Interview follow-ups

- "Print the order." Return the indices sorted by due hour.
- "Minimise the **number** of late files instead." Then use due order with a max-heap of hours, and drop the longest file whenever the clock passes a due hour; the dropped files are the late ones. That is the regret greedy of the lesson.
- "Minimise the **total** lateness." This one is much harder (it has no simple greedy); for small `n` use a DP over subsets, and say so in the interview.
- "Some files are only given to you at hour `r[i]`." Release hours break the swap argument: then the best rule is to always work on the available file due earliest, and even that needs a file to be paused to stay exact. Ask whether pausing is allowed.
- "There are two students sharing the files." Two machines in parallel: in general a hard problem. A good answer names the difficulty and offers a brute force for small cases.

**Reflection links a new idea to an old one: when two neighbours always end together, the one that can bear the end best goes last; for lateness that is the file due latest, so the whole order is earliest due first, proved by the same neighbour swap as every order key in this chapter.**
