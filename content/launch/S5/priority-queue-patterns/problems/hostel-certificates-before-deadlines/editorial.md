## Problem

**Course `i` takes `d[i]` days and must finish by day `e[i]`. Courses are studied one after another from day 1, each at most once, in any order. Print the most courses that can finish in time, and the fewest total days among the plans with that many courses.**

```text
Input      Output
1          4 11
6
5 5
2 6
2 7
4 12
6 13
3 13
```

The best plans take the four short courses: 2, 2, 4 and 3 days. In deadline order they end on days 2, 4, 8 and 11, each by its last day (6, 7, 12 and 13). Five courses are impossible: the five shortest already need `2 + 2 + 3 + 4 + 5 = 16` days, but the last deadline is day 13.

## Understand The Problem

Let's not jump to code. Problems with deadlines tempt us to start with a rule like "shortest first" or "earliest first", and some of those rules are wrong in quiet ways. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "if I already knew which courses to take, could I check the plan quickly?" Here the answer is yes, and that check is the first step of the solution.

Let's break the statement into its **key parts**:

- She studies **one course at a time**, from **day 1**, without breaks inside a course.
- A course of `d` days that starts after `T` days of earlier study **finishes on day `T + d`**.
- It is in time if `T + d ≤ e`. **Finishing on the deadline day is fine.**
- She can choose **which** courses and **in which order**.
- We want the **most courses**; among plans with that many, the **fewest total days**.
- A course with `d > e` can **never** be done.
- `t` summers, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def best_plan(dur, due):
    # dur[i]: the days course i needs
    # due[i]: the last day on which course i may finish
    # return: (most courses, fewest total days for that many courses)
    ...
```

We don't know the body yet. But we know it gets one summer and returns two numbers.

### Questions about the input

- How many courses? **1 to `10^5`** in a summer, `10^5` over all summers.
- Are they sorted? **No.**
- Can two courses have the same deadline? **Yes.**
- How big are the numbers? **Up to `10^9`** days.

### Questions about a plan

- Do breaks between courses ever help? **No.** A break only pushes later courses later.
- Does the order inside a plan matter? **Yes**, and there is a best order: by deadline. We will see why below.
- Can a course be studied in parts? **No.** One course at a time, start to finish.

### Questions about the method

- May we try every set of courses? **Correct, but `2^n` sets.** Even 40 courses is about `10^12`.
- May we sort? **Yes.** Unlike problems about consecutive days, here the input order means nothing: the courses are a set, and we choose the order ourselves.
- Is there a known order that is always safe for a chosen set? **Yes, by deadline**, which we prove below. That turns "choose a set and an order" into "choose a set".
- Does a course ever come back after we decide against it? We will see that **no**, which is what lets one pass work.

### Questions about the output

- The count: from 0 to `n`. **0 is possible** when every course has `d > e`; then the total is 0 too.
- The total: at most the last deadline, so below `10^9`. But a running total **before** we drop a course can be `10^9 + 10^9`, which passes `2147483647`. **Use 64 bits.**
- Ties: many plans can have the most courses; we print the **smallest** total among them, which is one number, so the output is unique.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If she could study two courses at the same time, this would be a completely different problem.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(5, 4)          ->  0 0
```

**Why this example?** It is the case with no answer: 5 days cannot end by day 4. Our code must print `0 0`, not crash on an empty plan.

```text
(3, 3) (3, 6)   ->  2 6
```

**Why this example?** Both courses end **exactly** on their last day: day 3 and day 6. A program that treats "on the day" as late gets 1 course here.

```text
(10, 10) (1, 11) (1, 11)  ->  2 2
```

**Why this example?** The first course fits on its own, but it eats 10 days. If we keep it, only one more course fits (it ends on day 11), giving 2 courses in 11 days. If we drop it, both short courses fit, and we get 2 courses in only 2 days. Same count, smaller total. This is where "keep what you took" goes wrong.

```text
(7, 7) (2, 8) (3, 9) (2, 9)  ->  3 7
```

**Why this example?** A long course with an early deadline blocks three short ones. Keeping the 7-day course allows just one more course at most; dropping it allows three.

We will use the first sample for the hand run: it has a course that must be dropped after it was taken, a course that is dropped as soon as it comes, and two courses with the same deadline.

Some observations:

- **A plan can always run in deadline order.** If a plan works in some order, it also works when sorted by deadline. Take two neighbours where the later one has an earlier deadline, and swap them: the earlier-deadline course now ends sooner, and the other one now ends where the pair used to end, which was in time for the earlier deadline, so it is in time for its own later one too. Repeat until sorted.
- The swap can even repair a late order: courses `(3, 9)` then `(2, 4)` end on days 3 and 5, and day 5 is late for the second one. Swapped, `(2, 4)` then `(3, 9)` end on days 2 and 5: both in time. The pair still ends on day 5, but now the course that ends there has the later deadline.
- So a set of courses works **if and only if** in deadline order every prefix total is at most that course's deadline.
- With courses sorted by deadline, the **last** course of any chosen set ends at the **total** of the set. That is why "the total" and "the day the plan ends" are the same number.
- Short courses are good, but deadlines decide **when** they are needed. Neither "shortest first" nor "earliest deadline first, keep everything" uses both facts.

### Brute force

Let's start from index 0, as on paper. With `n` courses there are `2^n` sets. For each set, sort it by deadline and check every prefix. Keep the best (count, total). For 20 courses that is a million sets; for `10^5` it is unthinkable.

A table is better. Sort the courses by deadline. Let `dp[j]` = **the fewest days a plan of exactly `j` courses can take, using the courses seen so far**. At the start `dp[0] = 0` and the rest are infinite. For a course `(d, e)`, a plan of `j` courses can take it **last** (it has the largest deadline so far) if `dp[j] + d ≤ e`:

```python
cs.sort()  # by deadline
dp = [0] + [INF] * n
for i, (e, d) in enumerate(cs):
    for j in range(i, -1, -1):
        if dp[j] + d <= e:
            dp[j + 1] = min(dp[j + 1], dp[j] + d)
# answer: the largest j with dp[j] < INF, and dp[j]
```

Why is "fewest days" the right thing to store? Among plans of the same size, the shortest one can accept every course the others can, because it ends earliest.

Let's fill it by hand for the first sample, sorted by deadline: `(5,5) (2,6) (2,7) (4,12) (6,13) (3,13)`. A dash means "impossible".

```text
course    dp[0] dp[1] dp[2] dp[3] dp[4] dp[5]
start       0     -     -     -     -     -
(5, 5)      0     5     -     -     -     -
(2, 6)      0     2     -     -     -     -
(2, 7)      0     2     4     -     -     -
(4, 12)     0     2     4     8     -     -
(6, 13)     0     2     4     8     -     -
(3, 13)     0     2     4     7    11     -
```

The largest `j` with a value is 4, and `dp[4] = 11`: the answer `4 11`. Look at row `(2, 6)`: `dp[1]` drops from 5 to 2, because one 2-day course is a better 1-course plan than the 5-day one. Look at row `(6, 13)`: nothing changes, because adding 6 days to any plan ends after day 13. And in the last row `dp[3]` improves to 7: the plan 2, 2, 3.

This table is our `solutions/brute.py`. It is correct, but it costs `O(n^2)`: about `5 · 10^9` steps for `10^5` courses, and about `2.5 · 10^9` for the 70000 courses of our anti test, far too slow in Python and slow in any language.

Let's look at the **complexity boxes**:

- `O(n log n)`: sorting by deadline (we need it anyway), plus a heap with one push and at most one pop per course.
- `O(n)`: after the sort, `O(1)` per course. Not likely: we need "the longest course in the plan", which changes.
- `O(n^2)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. The one about deadline order lets us look at the courses one by one, always adding the new course at the **end** of the plan.

### Optimal

Let's try the most natural greedy first.

**Wrong turn: "sort by deadline; take a course if it still fits, else skip it."** Run it on `(10, 10) (1, 11) (1, 11)`. The 10-day course fits: total 10. The first 1-day course ends on day 11: fits, total 11. The second would end on day 12 > 11: skip. It prints 2 courses and 11 days. The count is right, but the total is not: dropping the 10-day course gives 2 courses in 2 days.

Now the sample, where even the count goes wrong. `(5, 5)`: total 5, fits. `(2, 6)`: would end on day 7 > 6, skip. `(2, 7)`: day 7 ≤ 7, take, total 7. `(4, 12)`: day 11, take. `(6, 13)`: day 17, skip. `(3, 13)`: day 14, skip. Three courses.

**But this is a wrong answer!** The true answer is 4. The 5-day course, taken first, blocked the cheap courses that came later. The lesson for our toolbox: **a greedy that only adds can never repair an early choice; let it take back the worst choice it made.**

So let's allow a take-back. The idea, in three steps:

1. Go through the courses **by deadline**, and **add** each one to the plan, at the end. The total grows by `d`.
2. If now `total ≤ e`, the plan is still in time: every earlier course was in time before, and the new one ends at `total ≤ e`.
3. If `total > e`, the plan is late, and exactly one course must go to fix it. **Remove the longest course in the plan.** It may be the new one or an older one.

Why does removing **one** course always fix it? Before adding, the plan was in time, so its total was at most the previous deadline, which is at most `e`. After adding `d` and removing the longest course `x ≥ d`, the total is `old total + d − x ≤ old total ≤ e`. And the courses before the removed one keep their end days, while the ones after it end `x` days earlier. So everything is in time again.

Why the **longest**? Two reasons. The count: any course we remove leaves the same count, so the count does not care. The room: removing the longest leaves the **smallest** total, the most room for future courses. A smaller total can never hurt later: each later course just needs `total + d ≤ e`.

Here is the **exchange argument** for the count, a little more carefully. After the first `i` courses (by deadline), say our plan has `k` courses. Could some plan of the first `i` courses have `k + 1`? Each time our plan grew, it grew by one; each time we removed, the new course could not join **any** plan of the old size: such a plan, ending with the new course, would need at least `(the smallest total for k courses) + d` days, and our total is that smallest total, which was already too much. So our count is always the most possible, and the total is always the smallest for that count. We also checked this against the table on thousands of small random summers.

A **recap**:

1. Sort by deadline.
2. For each course: push `d` into a **max-heap**, add `d` to `total`.
3. If `total > e`: pop the largest length and subtract it.
4. The answer is `(heap size, total)`.

The plan needs two operations: **add a length** and **remove the largest length**. That is a max-heap.

Here is the pseudocode:

```text
sort courses by deadline
heap = empty max-heap, total = 0
for each course (d, e):
    push d into heap
    total = total + d
    if total > e:
        total = total - pop the largest from heap
return (size of heap, total)
```

Let's run it by hand on the first sample, from index 0 of the sorted list.

```text
course (5, 5):   push 5   total 5    5 <= 5    heap {5}
course (2, 6):   push 2   total 7    7 > 6     pop 5, total 2      heap {2}
course (2, 7):   push 2   total 4    4 <= 7    heap {2, 2}
course (4, 12):  push 4   total 8    8 <= 12   heap {4, 2, 2}
course (6, 13):  push 6   total 14   14 > 13   pop 6, total 8      heap {4, 2, 2}
course (3, 13):  push 3   total 11   11 <= 13  heap {4, 3, 2, 2}
answer: 4 courses, 11 days
```

That is `4 11`, the same as the table and the expected output. Notice the two kinds of drop: at `(2, 6)` the dropped course is an **old** one, the 5-day course; at `(6, 13)` it is the **new** one, because it is the longest.

Let's also run the second sample's summer 2, `(3, 3) (3, 6)`:

```text
course (3, 3):   push 3   total 3    3 <= 3    heap {3}
course (3, 6):   push 3   total 6    6 <= 6    heap {3, 3}
answer: 2 courses, 6 days
```

Both checks are equalities. With `>=` instead of `>` the first course would already be dropped.

Now the fourth example, `(7, 7) (2, 8) (3, 9) (2, 9)`, where one long course blocks three short ones:

```text
course (7, 7):   push 7   total 7    7 <= 7    heap {7}
course (2, 8):   push 2   total 9    9 > 8     pop 7, total 2      heap {2}
course (3, 9):   push 3   total 5    5 <= 9    heap {3, 2}
course (2, 9):   push 2   total 7    7 <= 9    heap {3, 2, 2}
answer: 3 courses, 7 days
```

The 7-day course was in time when it came. One step later it was the longest course in a late plan, so it left, and it made room for two more courses.

**Why is the total the smallest possible, and not only the count the largest?** Think of the plan after each course as "the best plan of its size so far": the most courses, and among those the fewest days. When the new course fits, adding it gives the best plan of the next size, because any plan of that size must use the new course (the old courses alone could not reach that size) and the rest of it takes at least as many days as our old plan. When the new course does not fit, the size cannot grow, and the cheapest way to keep the size is to throw out the longest of the courses we hold, the new one included. In both cases the invariant survives, so at the end the total is the fewest days for the most courses.

**Remaining problem #1: the comparison.** Late means `total > e`. Finishing on day `e` is in time.

**Remaining problem #2: the heap direction.** We remove the **longest**, so the heap is a max-heap. Java's `PriorityQueue` and Python's `heapq` are min-heaps; with them by mistake, we remove the shortest course, and the plan can stay late.

**Remaining problem #3: courses with the same deadline.** Their order among themselves does not matter: each is added at the end, and the longest is removed whenever the total passes the shared deadline. Any stable or unstable sort by deadline is fine.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Do we **sort by deadline** first? Yes.
- Is the check **`total > e`**? Yes.
- Is the heap a **max-heap**? C++ `priority_queue<long long>` is one; Java needs `Collections.reverseOrder()`; Python pushes `-d`.
- Is `total` **64-bit**? Yes, it can briefly reach `2 · 10^9`.
- Do we remove **at most one** course per new course? Yes: we showed one is always enough.
- Does an empty plan print `0 0`? Yes: the heap is empty and the total is 0.
- C and JavaScript carry a small hand-written max-heap.

[[code-tabs]]

> **Note:** When a greedy feels right but you cannot fully prove it, test it. Write the slow table (or the `2^n` brute force for tiny inputs), make a few thousand random small summers, and compare the two answers. If they ever differ, the smallest failing input usually shows you the flaw in a minute. Learning from a concrete counterexample sticks much better than learning from a rule you were told, which is why each wrong turn in this editorial comes with its own small example.

> **Note:** See how short the loop is: push, add, maybe pop. The real work was the take-back idea and the reason it is safe: removing the longest course never lowers the count and leaves the most room.

## Testing / Reflection

Let's watch the code on the first sample. Each course is added; when the plan runs late, the longest course leaves.

[[visual:certificates-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n)`. Each course is pushed once and popped at most once, `O(log n)` each. The time complexity is `O(n log n)` per summer, and `O(N log N)` over the file with `N ≤ 10^5`. For our 70000-course anti test that is one sort and at most 140000 heap operations, each about 17 levels deep: a few million steps, against the `2.5 · 10^9` of the table.

### What is the space complexity?

The heap holds at most `n` lengths, and the sorted order takes `n` entries: `O(n)`. In fact the heap holds exactly the current plan, so its size at the end is the first number we print; no other list of chosen courses is needed. If you also want to print the courses themselves, the same heap can hold their indices. The table of the brute force also took only `O(n)` memory; it lost on time, not on memory.

### Interesting observations

- This is the "take back the worst choice" pattern. The heap remembers every choice in a way that makes the worst one cheap to find. Compare the bus problem of this chapter, where the heap remembered the pumps we did **not** take, to take one later.
- The deadline sort turns a scheduling question into a **one-pass** question: each new course has the latest deadline so far, so it always goes at the end of the plan.
- The same greedy answers both outputs at once. Dropping the longest course keeps the count at its best and, at the same time, keeps the total as small as it can be.
- Short is good, but **not** "shortest first": a long course with a very late deadline may fit easily, and short courses with very early deadlines may not fit at all. The deadline order and the heap together handle both.
- Two heap greedies, two directions. In the bus problem the heap held options we had **not** used, and we took the best of them when we had to. Here the heap holds the choices we **did** make, and we give up the worst of them when we have to. Both rest on one fact: the thing we change late costs nothing extra for being changed late.
- A dropped course never comes back. It was the longest in the plan when it left, and every later moment only makes the plan more crowded, so it would be the first to go again.

### Common mistakes

- **Skipping instead of swapping.** Taking a course only if it fits, and never removing one, misses plans with more short courses. Our `early` and `tight` tests catch it.
- **`>=` instead of `>`.** Finishing on the deadline day is in time. Our `exact` tests make every course end on its last day.
- **A min-heap.** Popping the shortest course can leave the plan late and the answer wrong.
- **Sorting by length.** It ignores deadlines: a short course with an early deadline can still be impossible. For example `(1, 9) (4, 4)`: shortest first studies the 1-day course on day 1 and then ends the 4-day one on day 5, too late; deadline order fits both.
- **`int` total.** Two courses of `10^9` days give a running total of `2 · 10^9` before the drop.
- **Not resetting between summers.** A heap or a total kept from the last summer adds old courses to the new plan. Every test file here has several summers.
- **The `O(n^2)` table on big input.** Correct, but too slow on our 70000-course test.

### Edge cases our tests check

A single course that just fits or never fits, two one-day courses with one deadline, courses of `10^9` days, two courses filling all `10^9` days exactly, every course ending exactly on its last day, a long early course that must make way for short ones, no course possible at all, equal courses with one shared deadline, plans with the same count but different totals, and up to `10^4` summers in a file.

### Interview follow-ups

- "Print the chosen courses." Store `(d, index)` in the heap; at the end the heap holds the plan; sort it by deadline to print the study order.
- "Each certificate has a value, and you want the most total value." Then dropping the longest is no longer right; the problem becomes a weighted one, and the usual tool is a table over time or a more careful exchange with a heap keyed by value per day.
- "She may skip at most `k` days for festivals." Shift every deadline by the lost days in front of it; the greedy stays the same.
- "Course `i` cannot start before day `r[i]`, when its videos come out." Release days break the deadline-order argument: an idle day may now be forced. This version is much harder in general, and a good answer in an interview is to say so and ask for limits.
- "Two students share the work." Now it is a two-machine scheduling problem, and the simple greedy no longer gives the best count.

**Reflection links a new idea to an old one: sorting by deadline gives the order of work, and a max-heap of what we have taken lets a greedy take back its worst choice, the same "remember the choices, use the best or drop the worst" idea as every heap pattern in this chapter.**
