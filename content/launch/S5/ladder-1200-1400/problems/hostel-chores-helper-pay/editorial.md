## Problem

**Chore `i` needs strength at least `r[i]` and pays `p[i]`. Student `j` has strength `s[j]`. Each student does at most one chore and each chore is done at most once. Print the largest total pay. Up to `4 · 10^4` chores and `4 · 10^4` students.**

```text
Input          Output
4 3            26
1 5 3 4
10 9 4 7
2 5 4
```

The chores are `(need 1, pay 10)`, `(5, 9)`, `(3, 4)` and `(4, 7)`; the students have strength 2, 5 and 4. The weakest student, 2, can only do the first chore: 10. The student of strength 4 can do chores with need 3 and 4, and takes the better one, 7. The strongest, 5, now chooses among the need-3 chore (pay 4) and the need-5 chore (pay 9): 9. Total `10 + 7 + 9 = 26`.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. We have two groups, chores and students, and we match them one to one under a rule ("strong enough") to make a sum as large as possible. In general, matching is a hard topic. But here the rule has a special shape: a stronger student can do **everything** a weaker one can. That nesting is what makes a simple **greedy** work, and a **heap** makes the greedy fast.

> **Note:** In an interview, for any "assign workers to jobs" question, ask first: "can one worker do several jobs, or one job be shared?", "is the rule a threshold (strong enough) or something more complex?" and "must every worker get a job?". Here: one each, a threshold, and no. The threshold is the key: it lets us sort both sides.

Let's break the statement into its **key parts**:

- A student of strength `s` can do chore `i` exactly when `r[i] ≤ s`.
- **One to one**: a student does at most one chore, and a chore is done at most once.
- Nobody has to work: students and chores may stay unused.
- Every pay is **positive**, so giving a student some chore he can do is never worse than giving him none.
- We print only the **largest total pay**.

Before any logic, let's write the shape of the function we will fill in. The three lists come in separately, so the code must keep each need next to its own pay when it sorts:

```python
def best_pay(r, p, s):
    # r[i], p[i]: need and pay of chore i; s[j]: strength of student j
    # return the largest total pay of a one-to-one assignment with r[i] <= s[j]
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many chores and students? **1 to `4 · 10^4` each.**
- How big are needs, pays and strengths? **1 to `10^5`.**
- Are they sorted? **No.**
- Can two chores have the same need or the same pay? **Yes.**

### Questions about the method

- May we try every assignment? **No.** Even 10 students and 10 chores have millions of assignments.
- May every student, from the weakest up, scan all chores for the best free one he can do? **It is correct, as we will prove, but slow**: `n · m = 1.6 · 10^9` checks.
- Which student should choose first? **The weakest.** Everything he can do, the others can do too, so if he waits he may lose his only chance; if the strong ones wait, they lose nothing.
- What does the weakest student take? **The best-paying chore he can do.** We will prove that this is safe with an exchange argument.
- How do we find "the best-paying chore I can do and is still free" fast? **Sort chores by need and keep a max-heap of pays.** As students get stronger, more chores become possible, so chores only ever **enter** the heap; the student takes the top.

### Questions about the output

- How big can the total be? `4 · 10^4` chores of `10^5`: `4 · 10^9`, past `2^31 − 1`. **64 bits.**
- Can it be 0? **Yes**, if no student is strong enough for any chore.

### Which tool and why

The clue was "match items under a threshold rule, maximise a sum". Because the rule is a threshold, the students can be **sorted**, and the chores each student can do form a **growing** set as we go up in strength. "Take the best item of a growing set, many times" is the classic use of a **max-heap**. The order (weakest first) and the choice (best pay) come from an **exchange argument**. So the tool is **sorting plus a heap, with an exchange argument**.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
chores (1, 10), (5, 9);  students 1, 5          ->  19
```

**Why this example?** If the **strongest** student chooses first, he takes the best-paying chore, 10. Then the weak student (strength 1) finds nothing he can do, because the need-5 chore is too hard for him: total 10. If the weakest chooses first, he takes 10, and the strong one takes 9: total 19. The order matters, and the weak must go first.

```text
chores (1, 10), (2, 1);  student 2                 ->  10
```

**Why this example?** A popular idea is "best fit": give each student the **hardest** chore he can do, to save easy chores for weaker students. Here the only student can do both chores. Best fit gives him the need-2 chore, which pays 1, while the need-1 chore pays 10. There is no weaker student to save the easy chore for, and even if there were, a fit by need ignores the pay. The answer is `10`.

```text
chores (6, 100), (2, 3);  students 1, 3          ->  3
```

**Why this example?** It is the second sample. The student of strength 1 can do nothing, and he simply takes no chore. The need-6 chore pays a lot, but nobody can do it. The answer is `3`. A solution that forces every student to take a chore, or every chore to be done, breaks here.

```text
40000 chores paying about 10^5 each, enough strong students   ->  about 4 · 10^9
```

**Why this example?** The total is past `2^31`. An `int` total wraps around.

Let's write down what we notice:

- If student `a` is weaker than student `b`, every chore `a` can do, `b` can do too.
- So the weakest student is the most limited. Whatever he does not take, someone stronger may still take; whatever a stronger student takes, the weakest may lose forever.
- The chores the current student can do are all chores with `r ≤ s`. As we go from weaker to stronger students, this set only **grows**, apart from the chores already taken.

### Brute force

The first correct idea tries every assignment, student by student, with a bitmask of the chores already taken:

```python
from functools import lru_cache

def best_pay(r, p, s):
    n, m = len(r), len(s)

    @lru_cache(maxsize=None)
    def best(j, used):
        if j == m:
            return 0
        res = best(j + 1, used)                      # student j does nothing
        for i in range(n):
            if not used >> i & 1 and r[i] <= s[j]:
                res = max(res, p[i] + best(j + 1, used | 1 << i))
        return res

    return best(0, 0)
```

It is correct, but the bitmask has `2^n` values: it works for about 12 chores, not for `4 · 10^4`.

A second, much faster wrong turn is the right greedy written slowly: sort the students by strength, and let each one **scan all chores** for the best free one he can do. The choices are right, but each scan is `O(n)`, so the whole run is `O(n · m)`, about `1.6 · 10^9` checks. That is our **wrong turn**: the greedy is correct, but "find the best of a set" was done from scratch every time. The lesson: when the set of candidates only grows, keep it in a heap and take the top.

### Optimal

```text
sort chores by need
sort students by strength
heap = empty max-heap of pays; total = 0; i = 0
for each student, weakest first, with strength st:
    while i < n and need[i] <= st:
        push pay[i] into heap; i += 1      # these chores are now possible
    if heap not empty:
        total += pop max from heap          # the best-paying possible chore
return total
```

Every chore enters the heap once and leaves at most once, so the whole loop is `O((n + m) log n)` after the two sorts. Notice what the heap does **not** need: it never removes a chore that became impossible, because in this problem a chore never becomes impossible again. That is a big simplification compared with problems where candidates expire, which need lazy deletion.

Why is "weakest first, best pay" right? Here is the **exchange argument**. Let `w` be the weakest student, and let `c` be the best-paying chore he can do (if he can do none, he is useless to every plan, and we skip him). Take any best plan `P`.

- If `P` gives `c` to nobody: give `c` to `w` instead of whatever `w` had (or nothing). The pay changes by `p(c) − p(old) ≥ 0`, because `c` is the best `w` can do. The plan stays valid.
- If `P` gives `c` to another student `h`: swap. `h` takes the chore `w` had in `P` (if any), and `w` takes `c`. `h` is at least as strong as `w`, so he can do `w`'s old chore. The total pay is the same.

Either way there is a best plan in which `w` does `c`. Now remove `w` and `c` and repeat the argument on the rest: the next weakest student takes the best chore he can do among those left. That is exactly what the heap loop does, so the loop's total equals the best total.

Let's run the first sample by hand, from index 0. Chores sorted by need: `(1, 10)`, `(3, 4)`, `(4, 7)`, `(5, 9)`. Students sorted: `2, 4, 5`.

| student | chores pushed (need ≤ strength) | heap after pushes | taken | total |
|---|---|---|---|---|
| 2 | need 1 (pay 10) | 10 | 10 | 10 |
| 4 | need 3 (pay 4), need 4 (pay 7) | 7 4 | 7 | 17 |
| 5 | need 5 (pay 9) | 9 4 | 9 | 26 |

The chore with need 3 and pay 4 is the only one left over, and nobody misses it. The output is `26`.

Look at student 4: he could do the need-3 chore and the need-4 chore, and he takes the one that pays more, 7. The need-3 chore stays in the heap, and it is still possible for every stronger student. That is why waiting costs nothing for the strong students.

### The wrong orders on the first sample

Let's run the two tempting wrong orders on the first sample, to see the damage in numbers.

- **Strongest first.** The student of strength 5 can do every chore and takes the best pay, 10 (need 1). The student of strength 4 can do needs 1, 3 and 4; the need-1 chore is gone, so he takes 7. The student of strength 2 can only do the need-1 chore, which is gone: nothing. Total `10 + 7 = 17`, against the right `26`.
- **Best fit by need.** The student of strength 2 takes the hardest chore he can do, need 1 (pay 10). Strength 4 takes need 4 (pay 7). Strength 5 takes need 5 (pay 9). Total 26, right here, because the needs and pays happen to line up. The "trap" tests, where easy chores pay the most, break it.

The strongest-first order loses 9 rupees because one strong student "ate" the only chore a weak student could do. That is the whole idea of the exchange argument, seen from the other side.

### The exchange argument on the first sample

Take a valid but poor plan: strength 2 does nothing, strength 4 does the need-3 chore (pay 4), strength 5 does the need-1 chore (pay 10). Total 14. Now apply the argument to the weakest student, strength 2. The best chore he can do is need 1, pay 10, and the plan gives it to strength 5. Swap: strength 2 takes need 1, and strength 5 takes what strength 2 had, which is nothing. The total is still 14, but now strength 5 is free. Next, strength 4: his best possible chore among the rest is need 4, pay 7, which nobody does in the plan; he drops the need-3 chore and takes it: total 17. Last, strength 5: his best among the rest is need 5, pay 9, unused: he takes it: total 26. Each step kept the plan valid and never lowered the total, and the plan ended exactly at the greedy answer.

### Why the heap never holds a chore the current student cannot do

Chores enter the heap only when their need is `≤` the current strength. The students come in increasing strength, so every later student is at least as strong. A chore in the heap was possible for an earlier, weaker student, so it is possible for every later one. The heap is always exactly the set of chores that are possible now and not yet taken. This is the **invariant** of the loop, and it holds because both lists are sorted.

### A third wrong turn: sort chores by pay and give each to anyone

Another greedy goes over the chores from the best pay down and gives each one to **any** free student who can do it. That works only if it gives the chore to the **weakest** free student who can do it; giving it to a strong student may use him up for a chore that a weaker one could have done. With the "weakest free student who is strong enough" rule and a sorted multiset of students, this chore-first greedy is also correct and also `O((n + m) log m)`. It is the mirror image of our method. Both are fine; the student-first version needs only a heap, which every language has.

### The sweep, drawn

The loop is a sweep up the strength axis with one pointer into the sorted chores. For the first sample:

```text
strength axis:  1     2     3     4     5
chores:         c1          c3    c4    c5        (needs 1, 3, 4, 5; pays 10, 4, 7, 9)
students:             S2          S4    S5
heap at S2:     [10]                            -> S2 takes 10
heap at S4:     [4 7]                           -> S4 takes 7
heap at S5:     [4 9]                           -> S5 takes 9, the pay-4 chore is left
```

The pointer moves only forward, so all the pushes together cost `n` steps, plus the heap work. Each student looks only at the top of the heap. This is the same shape as many "events in sorted order, best candidate in a heap" problems, such as scheduling jobs by deadline or choosing projects with a growing budget.

### When the greedy would fail

The proof used one fact: a stronger student can do everything a weaker one can. Suppose instead that each chore had a **range** of allowed strengths, too weak or too strong being useless. Then strength 5 might be unable to do a chore that strength 2 can do, and the swap step in the exchange argument breaks: we can no longer give the weak student's old chore to the strong one. For example, with chores allowed only for strengths 1 to 2 (pay 5) and 4 to 5 (pay 9), and students 2 and 5, the order matters in a different way, and a careless greedy can pair the wrong ones. The lesson: before trusting an exchange argument, check that every swap it makes is still allowed.

## Writing The Solution

The plan in code:

1. Read `n`, `m`, the needs, the pays and the strengths.
2. Sort the chores by need (keeping each need with its pay), and the strengths.
3. Run the heap loop above. Add each taken pay to a 64-bit total.
4. Print the total.

A few details matter in every language:

- **Keep need and pay together when sorting.** Python sorts `zip(r, p)`; C++ sorts pairs; Java and C pack `need · 2^20 + pay` into one `long`, because pays are below `2^20`, so one sort of numbers orders by need. JavaScript sorts indices by need.
- **A max-heap**: `priority_queue<int>` in C++ is one already; Java uses `Collections.reverseOrder()`; Python negates the pays in `heapq`; C and JavaScript write a small heap.
- **`<=` for "strong enough"**: a student with strength exactly equal to the need can do the chore.
- **A student with an empty heap simply does nothing.** No special case is needed.
- **64-bit total**: `long long`, `long`; Python and JavaScript are exact here.

### Why every student either takes the top or nothing

Could it ever help a student to skip a chore he can do, to leave it for someone else? No: every chore in the heap is possible for every later student, so if a later student wanted that chore, the exchange argument shows he could take another one instead with no loss. And pays are positive, so taking something is never worse than taking nothing. That is why the loop has no "skip" option.

[[code-tabs]]

## Testing / Reflection

[[visual:chores-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- One chore, one strong enough student: the chore's pay, whatever the other values are.
- One chore, one student who is too weak: `0`.
- Every student strong enough for every chore: the sum of the `min(n, m)` best pays.
- Every chore too hard for every student: `0`.

### A second hand run: the second sample

Chores `(6, 100)` and `(2, 3)`, students `1` and `3`. Sorted chores: `(2, 3)`, `(6, 100)`. Sorted students: `1, 3`.

| student | chores pushed | heap after pushes | taken | total |
|---|---|---|---|---|
| 1 | none (need 2 > 1) | empty | nothing | 0 |
| 3 | need 2 (pay 3) | 3 | 3 | 3 |

The need-6 chore never enters the heap: nobody is strong enough. The output is `3`. The big pay of 100 is a distraction; a solution that sorts chores by pay and forgets to check the strength would try to give it to someone.

### Testing the code yourself

1. Run the two samples.
2. Write the bitmask brute force and compare it with your heap code on a few hundred random tests with up to 7 chores and 5 students, values up to 20.
3. Use a "trap" mode where easy chores pay a lot and hard chores pay little: it catches strongest-first and best-fit at once. Add a mode where most students are too weak for most chores, so the heap is often empty when a student arrives.
4. Make one large test with `4 · 10^4` chores and students and pays near `10^5`: it checks speed and the 64-bit total.

### How fast is fast enough?

| Method | Work for `n = m = 4 · 10^4` | Time |
|---|---|---|
| every assignment | astronomical | never |
| right greedy, scanning all chores | about `1.6 · 10^9` | seconds |
| sort and a heap | about `4 · 10^4 · 16` heap steps | a few ms |

### Reading the clue in a contest

The story may be about workers and jobs, buses and passengers, or keys and locks. The signs that stay the same: **two groups matched one to one**, a **threshold rule** (bigger can do everything smaller can), and a **sum to maximise**. When you see them, sort both groups, go from the most limited side, and keep the candidates in a heap. If the rule is not a threshold (for example, a job needs strength **between** two values), the nesting is gone, and the greedy may fail; then look for a different argument, or a matching algorithm.

### Time and space

The time complexity is **`O(n log n + m log m)`**: two sorts, then each chore pushed and popped at most once. The extra space is **`O(n)`** for the sorted chores and the heap.

The scanning greedy is `O(n · m)`.

### Observations

- **Thresholds create nesting.** When "stronger" means "can do everything weaker can, and more", the weakest has the fewest options and must choose first.
- **The best of a growing set is a heap.** Candidates enter as the strength grows and never become impossible again.
- **Exchange arguments justify the choice.** Swap the greedy's choice into any best plan and show the total does not drop.
- **Positive pays mean no skipping.** If pays could be negative or zero, "take nothing" would need to be considered.
- **Check every swap of an exchange argument.** The proof is only as strong as its weakest swap; here every swap relies on "the stronger student can do the weaker one's chore".

### Common mistakes

- **Strongest student first.** He takes an easy, well-paid chore that only a weak student could have used.
- **Best fit by need**, ignoring pay.
- **`<` instead of `<=`** for "strong enough".
- **Forgetting to keep need and pay together** when sorting.
- **`int` total**: about `4 · 10^9` passes `2^31`.
- **Scanning all chores for each student**: correct choices, but `O(n · m)`.

### Edge cases tested

- One chore and one student, strong enough and not.
- Students too weak for everything; chores too hard for everyone.
- Many equal needs, pays and strengths.
- Easy chores with high pay and hard chores with low pay (the trap).
- `4 · 10^4` chores and students with pays near `10^5`.

### Interview follow-ups

- **"A student may do up to `c` chores."** Treat each student as `c` copies; the same loop works, popping up to `c` times per student.
- **"Each chore also has a maximum strength (too strong breaks things)."** The nesting is gone; sort by the upper bound instead and use the chore-first greedy with a multiset of students, or fall back to a matching algorithm.
- **"Print which student does which chore."** Push `(pay, chore id)` into the heap, and record the pair when a student pops it. Keep the students' original numbers too, since sorting moves them.
- **"Minimise the number of chores left undone instead of maximising pay."** Then all pays count as 1, and the same loop with any chore from the heap works; even simpler, a two-pointer match of sorted needs against sorted strengths gives the count.
- **"New chores and new students arrive over the day, and after each arrival you must print the best total."** Now the order of arrival is not sorted, and the static greedy is not enough; this is an online matching problem, and a good answer says so and offers to recompute in `O((n + m) log n)` per arrival as a first step.
- **"Pays can be negative."** Then never push a chore with pay `≤ 0`: taking it only lowers the total.

**Reflection: when a stronger worker can do everything a weaker one can, let the weakest choose first and take the best job he can do; a heap of the jobs that have become possible makes every choice cost `O(log n)`.**
