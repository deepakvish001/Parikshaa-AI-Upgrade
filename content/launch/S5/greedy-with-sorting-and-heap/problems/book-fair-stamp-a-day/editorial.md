## Problem

**Stall `i` is open on the days `s[i]` to `e[i]`. Riya visits at most one stall a day and gets one stamp per stall. Print the largest number of stamps she can collect.**

```text
Input      Output
1          4
5
1 3
1 1
2 2
2 3
5 6
```

Five stalls, but only four stamps. Days 1, 2 and 3 have four stalls that want them: the windows `1..3`, `1..1`, `2..2` and `2..3` all end by day 3. Four stalls cannot fit into three days, so one of them is missed. Day 5 goes to the stall `5..6`.

## Understand The Problem

Let's not jump to code. This problem looks like a counting question, but it is really a **choice** made every day: which open stall gets today? If we understand that choice with a system, the code becomes short.

> **Note:** In an interview, when every item has a window of days and each day can serve one item, say it out loud: "this is a matching between items and days". Then ask which item should get the current day. That question leads straight to the greedy.

Let's break the statement into its **key parts**:

- There are `n` stalls. Stall `i` has a **window** of days `s[i] .. e[i]`, both ends included.
- Each day, Riya visits **at most one** stall.
- Each stall gives **at most one** stamp. Visiting it again is useless.
- We print the **number** of stamps, not the plan.
- Days go up to `10^9`. The number of stalls is up to `4·10^4` over all fairs.

Before any logic, let's write the shape of the function we will fill in:

```python
def most_stamps(starts, ends):
    # starts[i], ends[i]: the first and the last open day of stall i
    # return: the largest number of stalls that can each get their own day
    ...
```

We don't know the body yet. But we know it takes one fair and returns one count.

### Questions about the input

- Can a window be a single day? **Yes**, when `s[i] = e[i]`.
- Can two stalls have the same window? **Yes.**
- Are the stalls given in any order? **Yes**, any order. We will sort them.
- How big can a day number be? **Up to `10^9`.**

### Questions about the answer

- Can the answer be 0? **No.** There is at least 1 stall, and Riya can visit it on its first day.
- Can the answer be `n`? **Yes**, when the windows leave room for everyone.
- Does it matter which stall she visits on a day, as long as the count is right? **No.** We print only the count.

### Questions about the slow ideas

- Can we walk through every day from 1 to the last day? **No.** That is up to `10^9` days for one fair, and there can be many fairs.
- Can we try every plan? **No.** Even with 20 stalls the number of plans is huge.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
windows: 1..1, 1..1, 2..2     ->  2
```

**Why this example?** Two stalls want day 1 and only day 1. One of them must be missed, whatever we do. It shows that the answer can be less than `n` even when the fair has free days later.

```text
windows: 4..6, 4..4, 5..5     ->  3
```

**Why this example?** It is the trap. The stall `4..6` opens first. If Riya visits it on day 4, the stall `4..4` is lost for ever. The right plan is `4..4` on day 4, `5..5` on day 5 and `4..6` on day 6. The stall with **more time left** should wait.

```text
windows: 1..1000000000, 1000000000..1000000000     ->  2
```

**Why this example?** The days are huge and far apart. Walking from day 1 to day `10^9` one by one is far too slow. Our code must **jump** over the empty days.

We will use the first sample for the hand run: it has a missed stall, a stall that runs out of time, and a jump from day 4 to day 5.

Some observations:

- A day is either used by one stall or wasted. We want to waste as few useful days as we can.
- A stall that closes **soon** has fewer chances left than a stall that closes **late**.
- Between the opening days of stalls, nothing changes: no new stall arrives. If no stall is open, the next useful day is the next opening day.

A useful **upper bound** helps us check answers by hand. Pick any stretch of days `A..B`. Every stall whose whole window lies inside `A..B` must be visited on one of those `B - A + 1` days. So if more than `B - A + 1` windows fit inside the stretch, some of them are lost. In the first sample, the stretch `1..3` holds four windows, `1..3`, `1..1`, `2..2` and `2..3`, but only three days: at least one stall is lost, so the answer is at most `5 - 1 = 4`. The greedy reaches 4, so it is the best. This bound is also a good way to explain the answer in an interview: show the crowded stretch, then show a plan that loses only what the stretch forces.

### Brute force

The first correct idea is to try everything. Give each stall a day from its window, or no day, such that no two stalls share a day, and count the stalls that got a day. With a smart search this is a **matching** between stalls and days: take the stalls one by one, and try to give each a free day; if all its days are taken, try to move the stall that holds one of them to another day (an augmenting path).

```python
def place(i, seen):
    for d in range(starts[i], ends[i] + 1):
        if d in seen:
            continue
        seen.add(d)
        if owner[d] is None or place(owner[d], seen):
            owner[d] = i
            return True
    return False
```

It is correct, and our `brute.py` uses it on small tests. One trick keeps it small: a stall never needs a day after `s[i] + n - 1`, because at most `n - 1` other stalls can sit on the days before it. But it is still about `n` days per stall and `n` stalls per search, roughly `O(n^3)` work. For `4·10^4` stalls that is hopeless.

Let's see why the bound `s[i] + n - 1` is safe with a tiny case. Take 3 stalls, all with the window `1..1000`. Any plan can be moved so that they use days 1, 2 and 3: push every visit as early as it can go, and no stall ever needs day 4 or later. In general, if a best plan puts stall `i` on a day after `s[i] + n - 1`, then among the `n` days `s[i] .. s[i] + n - 1` at least one is free (only `n - 1` other stalls exist), and moving stall `i` to that free day keeps the plan valid. So the brute force only needs about `n` candidate days per stall.

The other slow idea is to keep the good greedy (we will find it next) but walk **every** day from 1 to the last closing day. On a fair with one stall on day 1 and one on day `10^9`, the loop runs `10^9` times and finds work on only 2 of those days.

How slow is that, really? A simple loop body in C++ runs maybe `10^9` times in one second on a good day. Our tests put 20 fairs like that in one file, so the day-by-day loop needs about `2·10^10` steps: twenty seconds or more, against a limit of one second. The fix is not a faster loop. The fix is to notice that a day with no open stall is a day where **nothing can happen**, so we never need to stand on it.

### Optimal

Let's think about **one day**. It is day `D`. Some stalls are open today and Riya has not visited them yet. Which one should get today?

**Greedy rule: visit the open stall that closes first, the smallest `e`.**

Why is that safe? Let's use the **exchange argument**. Take any best plan `P`. Say the greedy picks stall `x` on day `D`, with the smallest end among the open stalls. Look at what `P` does on day `D`:

1. `P` also visits `x` on day `D`. Then `P` already agrees with the greedy.
2. `P` visits another stall `y` on day `D`, and visits `x` later, on day `D2`. Swap them: `x` on day `D`, `y` on day `D2`. Is that allowed? `x` is open on `D`. And `D < D2 ≤ e[x] ≤ e[y]`, so `y` is still open on `D2`. Same count, and now the plan agrees with the greedy on day `D`.
3. `P` visits `y` on day `D` and never visits `x`. Replace `y` with `x` on day `D`. Same count.
4. `P` visits nobody on day `D`. Put `x` on day `D` (and if `P` visited `x` later, free that later day). The count stays the same or grows by 1.

In every case we turn a best plan into a best plan that does what the greedy does on day `D`. Doing this day after day shows that the greedy plan is a best plan.

Here is case 2 drawn as a picture. The bars are the windows, `x` closes on day 5 and `y` closes on day 7. Today is day 2.

```text
day:        1  2  3  4  5  6  7
x window:      [==========]           e[x] = 5
y window:   [=================]       e[y] = 7
plan P:        y        x             y on day 2, x on day 4
after swap:    x        y             x on day 2, y on day 4
```

After the swap, `y` sits on day 4. Its window runs to day 7, so day 4 is fine. The swap can only fail if `y` closed before the day it receives, and that cannot happen, because `y` closes no earlier than `x`, and `x` was already happy on that day.

> **Note:** The exchange argument always has the same shape: "take a best answer that differs from the greedy at the first place; change it at that place to match the greedy; show it is still valid and not worse." The key line here is `D2 ≤ e[x] ≤ e[y]`: the stall that closes later can always take the later day.

Now, how do we find "the open stall that closes first" fast, day after day? This is **sort by one key, heap by the other**:

- **Sort** the stalls by opening day `s`. A pointer `i` walks through them. On day `D`, every stall with `s ≤ D` is moved into the heap.
- The **heap** is a min-heap of closing days `e`. Its top is the open stall that closes first.
- Before we use the top, we throw away stalls with `e < D`. They closed before today, so they can never be visited.
- If the heap is empty, no stall is open today. We **jump** `D` to the opening day of the next stall. No day in between can be used.

Here is the loop:

```python
while i < len(order) or open_ends:
    if not open_ends and i < len(order) and day < starts[order[i]]:
        day = starts[order[i]]
    while i < len(order) and starts[order[i]] <= day:
        heapq.heappush(open_ends, ends[order[i]])
        i += 1
    while open_ends and open_ends[0] < day:
        heapq.heappop(open_ends)
    if open_ends:
        heapq.heappop(open_ends)
        stamps += 1
        day += 1
```

Each pass of the loop does one of three things: it visits a stall (day moves on by 1), it throws away a dead stall, or it jumps. Visits and throw-aways happen at most `n` times each, because each stall enters the heap once and leaves once. Jumps happen only when the heap is empty, and each jump is followed by at least one push. So the loop runs at most about `3n` times, no matter how big the days are.

Let's run it by hand on the first sample. Sorted by opening day, the stalls are `1..3`, `1..1`, `2..2`, `2..3`, `5..6`.

```text
day  pushed           heap (ends)   action                  stamps
0    -                -             jump to day 1           0
1    3, 1             1 3           visit the one ending 1  1
2    2, 3             2 3 3         visit the one ending 2  2
3    -                3 3           visit one ending 3      3
4    -                3             3 < 4: throw it away    3
4    -                -             jump to day 5           3
5    6                6             visit the one ending 6  4
```

Four stamps. The stall thrown away on day 4 is one of the two windows that end on day 3; days 1, 2 and 3 were all used, so it never had a chance.

Let's also run the third fair of the second sample, the windows `4..6`, `4..4`, `5..5`. Sorted by opening day: `4..6`, `4..4`, `5..5`.

```text
day  pushed   heap (ends)   action                  stamps
0    -        -             jump to day 4           0
4    6, 4     4 6           visit the one ending 4  1
5    5        5 6           visit the one ending 5  2
6    -        6             visit the one ending 6  3
```

On day 4 two stalls are open. The heap puts `4..4` on top, because it closes first, and the long stall `4..6` waits. It is still open on day 6, when its turn comes. Three stamps, all stalls served.

And the second fair, the windows `1000000000..1000000000` and `1..1000000000`. After sorting, the long one comes first. The heap is empty at the start, so the code jumps to day 1, pushes the long stall and visits it. Now the heap is empty again and `day` is 2. The next stall opens on day `10^9`, so the code jumps straight there, pushes it and visits it. Two passes of the loop do the work that the day-by-day walk spreads over a billion days.

A **wrong turn** worth seeing: "visit the stalls in order of their opening day, each on the first free day of its window". It sounds fair: first come, first served. Sort by `s` (and by `e` on ties), keep the last used day, and give each stall the day `max(last + 1, s)` if that is still inside its window.

```python
order = sorted(range(n), key=lambda i: (starts[i], ends[i]))
day = 0
for i in order:
    d = max(day, starts[i])
    if d <= ends[i]:
        stamps += 1
        day = d + 1
```

On the windows `4..6`, `4..4`, `5..5` it fails. The tie rule puts `4..4` first, and it gets day 4. Then `4..6` takes day 5, and `5..5` finds its only day taken: the answer is 2, not 3. Another case: `1..3`, `1..3`, `2..2`. Sorted, the two long stalls come first and take days 1 and 2. The stall `2..2` finds day 2 taken and gets nothing: the answer is 2. The right answer is 3: `1..3` on day 1, `2..2` on day 2, `1..3` on day 3. **Lesson: the order in which stalls open is not the order in which they should be served. Urgency is measured by the closing day, and the decision is made per day, not per stall.**

Another wrong turn is forgetting to throw away dead stalls. If the heap still holds a stall that closed on day 3 and today is day 4, its end is the smallest, so it sits on top. Popping it and counting it gives a stamp from a closed stall. The windows `1..1`, `1..1`, `1..1`, `2..2` show it: the right answer is 2, but without the throw-away step the code counts all 4.

A third wrong turn is the **wrong heap**. In Python `heapq` is a min-heap, which is what we want. In C++ `priority_queue` is a max-heap by default, and in Java `PriorityQueue` is a min-heap. If you forget `greater<long long>` in C++, the top is the stall that closes **last**. On the windows `4..6`, `4..4`, `5..5` the max-heap visits `4..6` on day 4, then on day 5 throws nothing away (the top is `5..5`, still open), visits it, and on day 6 finds `4..4` long dead: 2 stamps instead of 3. The code compiles, runs fast and is wrong. **Lesson: when you use a heap, say out loud which item must be on top, then check that the language's default gives you that item.**

How do we know the greedy is right beyond our proof? We checked it the way you should check any greedy: write the brute force, generate thousands of small random fairs (up to 8 stalls, days up to about 12, many ties and many one-day windows), and compare the two answers. They agree on every fair. The wrong greedy by opening day disagrees within the first few dozen fairs, which is how the counter-example `1..3`, `1..3`, `2..2` was found. A brute force on small cases is the cheapest proof checker you have.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we sort by the **opening** day and keep a **min-heap** of closing days? Yes.
- Do we throw away stalls with `e < day` **before** using the top? Yes.
- Do we jump only when the heap is **empty**? Yes. If the heap has an open stall, today is useful.
- Is `day` big enough? It can reach `10^9 + 4·10^4`, still inside a 32-bit `int`, but we keep it in a 64-bit `long long` / `long` so that `day + 1` is never a worry.
- Does the loop end? Every pass either pushes, pops or jumps to a day where a push happens next, so yes.

[[code-tabs]]

The C version writes its own small min-heap, because C has no priority queue. The JavaScript version does the same with a tiny class.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is either a visit (the top of the heap gets today) or a throw-away (a stall that closed before today leaves the heap).

[[visual:stamp-a-day-dry-run]]

### What is the time complexity?

Sorting takes `O(n log n)`. Each stall is pushed once and popped once, each in `O(log n)`. The jumps are at most `n`. So the time complexity is `O(n log n)` per fair, and `O(N log N)` over all fairs, where `N ≤ 4·10^4` is the total number of stalls. It does not depend on how big the day numbers are.

### What is the space complexity?

The sorted order and the heap hold at most `n` items: `O(n)`.

For the largest fair that is `4·10^4` numbers in the order array and at most as many in the heap, a few megabytes at most. The brute force, by contrast, keeps a table of up to `n^2` candidate days, which is another reason it only runs on the small tests.

### Interesting observations

- The answer depends only on **which days are used**, not on which stall uses them. That is why swapping two stalls in the proof is free.
- The same greedy says something more: if at some moment the heap holds `h` stalls that all close by day `X`, and there are fewer than `h` days left up to `X`, some of them must be lost. Our code loses exactly the ones that are forced.
- The heap never needs to know the opening days. Once a stall is open, only its closing day matters.
- The count of stamps grows by exactly 1 on every visit and never goes down. There is no undo here: once a stall is visited, the exchange argument tells us that choice was safe for ever.
- There is a second correct greedy: sort the stalls by **closing** day, and give each one the first free day from `s[i]` on. Finding "the first free day" fast needs a special structure (a disjoint set union over days, with the days compressed). The heap version is simpler.

### Why the jump is safe

The jump moves `day` from its current value straight to the next opening day, skipping maybe millions of days. Could one of those skipped days have been useful? A day is useful only if some unvisited stall is open on it. When we jump, the heap is empty, so every stall that opened so far is either visited or already closed. Every stall that has not opened yet opens at or after the next opening day. So on every skipped day no unvisited stall is open, and skipping it loses nothing.

### Common mistakes

- Serving stalls in order of **opening** day: the trap of sample 2 and of the `1..3`, `1..3`, `2..2` case.
- A **max-heap** instead of a min-heap: it serves the stall with the most time left and wastes the urgent ones.
- Forgetting to throw away closed stalls: counts stamps from stalls that are already shut.
- Walking every day from 1: correct, but `10^9` steps on a fair with far-apart windows.
- Jumping even when the heap is not empty: it skips days on which an open stall could have been visited.

### How the tests catch each mistake

The anti tests are built for the slow and wrong ideas above. Twenty fairs with half the stalls near day 1 and half near day `10^9` make the day-by-day walk run for many seconds. Large fairs made of the trap pattern (a few long windows that open one day before the same number of one-day stalls) break the opening-day order. Fairs where many one-day stalls share the same day leave dead stalls at the top of the heap, so code that forgets to throw them away counts too much. And one fair of `4·10^4` one-day stalls on different days checks that the biggest answer comes out right.

### Edge cases our tests check

A single stall; many stalls with the same window; many one-day stalls on the same day; windows nested inside a long window; the trap where long windows open first; stalls on day 1 and day `10^9` in the same fair; `4·10^4` one-day stalls that all get a stamp; and thousands of small fairs in one file.

### Interview follow-ups

- "Print which stall gets which day." Store the stall number with its closing day in the heap, and record `(day, stall)` at each visit.
- "Each stall must be visited `c[i]` times on different days." Push the stall back with one less visit needed, as long as it is still open: the same greedy works.
- "Riya can visit two stalls a day." On each day, pop up to two stalls from the heap; the exchange argument does not change.
- "Each stamp has a value, maximise the total value." The rule changes completely: now sort by closing day and keep a min-heap of **values**, dropping the cheapest when too many stalls compete for the days. That is the deadline-and-fee idea from the lesson, but with windows that start late it needs more care.
- "The stalls arrive online: you learn about stall `i` only on day `s[i]`." Our code already works that way. It never looks at a stall before its opening day, so it is an online algorithm in disguise.
- "How many days does Riya visit no stall although some stall is still to come?" Count the days skipped by jumps and the days lost when the heap was empty; the same loop gives it with one more counter.

**Reflection: a greedy that decides "who gets this day" is safe when it serves the most urgent item first; the heap keeps the most urgent item on top, and jumping over empty days keeps the work independent of the size of the calendar.**
