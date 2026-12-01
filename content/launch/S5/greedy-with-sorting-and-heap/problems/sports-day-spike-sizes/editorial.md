## Problem

**Runner `i` fits any pair of spikes with a size from `l[i]` to `r[i]`. There are `m` pairs with given sizes. Each runner gets at most one pair and each pair goes to at most one runner. Print the largest number of runners who get a pair that fits.**

```text
Input      Output
1          4
4 4
3 5
1 10
4 4
6 8
4 5 7 2
```

Give size 2 to the runner `1..10`, size 4 to the runner `4..4`, size 5 to `3..5` and size 7 to `6..8`. All four runners get spikes. If size 4 went to `3..5` instead, the runner `4..4` could not use any other pair, and only three would get spikes.

## Understand The Problem

Let's not jump to code. Matching problems look like they need heavy graph tools, and the general tools are heavy indeed. But this one has a special shape: every runner accepts a **range** of sizes on one line. That shape is what lets a greedy work. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, ask: "what does one item accept: any set, or a range?" If a runner accepted any odd set of sizes, we would need a general matching algorithm. Because he accepts one unbroken range, a sort and a heap are enough.

Let's break the statement into its **key parts**:

- Runner `i` accepts **every size from `l[i]` to `r[i]`**, both ends included.
- Each pair has **one size**. Sizes can **repeat**: two pairs of size 5 are two separate pairs.
- **One pair per runner, one runner per pair.**
- We want the **largest number of runners** with spikes. Unused pairs and runners without spikes are fine.
- Runners and pairs come in **no order**; we may sort both.
- `t` schools, each on its own.

Before any logic, let's write the shape of the function we will fill in:

```python
def most_runners(lo, hi, sizes):
    # lo[i], hi[i]: runner i fits sizes lo[i] .. hi[i]
    # sizes[j]:     the size of pair j
    # return:       the largest number of runners who get a pair that fits
    ...
```

We don't know the body yet. But we know it gets one school and returns one number.

### Questions about the input

- How many runners and pairs? **1 to `10^5`** each, and `10^5` of each over the whole file.
- Can a range be a single size, like `4..4`? **Yes.**
- Can two runners have the same range? **Yes.** Two pairs the same size? **Yes.**
- Can `n` and `m` differ? **Yes**, either can be bigger.
- How big are the numbers? Up to **`10^9`**. They are only compared, never added, so 32-bit `int` is enough for them, but we use 64-bit in the references to be safe.

### Questions about a matching

- Does it matter **which** runner gets a pair, as long as it fits? **Yes**: a wrong choice can leave another runner with nothing, as the sample shows.
- Is the answer at most `min(n, m)`? **Yes**: each match uses one runner and one pair.
- If a pair fits nobody, can it ever help? **No.** It is simply left over.

### Questions about the method

- May we try every way to hand out the pairs? **Correct, but hopeless**: even 10 runners and 10 pairs allow millions of assignments.
- May we sort? **Yes.** Neither the runners nor the pairs come in a meaningful order, so we choose the order that helps.
- Is there a known exact method for any matching? **Yes**, augmenting paths, but it is slow. We will use it only as the brute force.
- Will one pass over the pairs be enough? We will see that **yes**, if each pair is handed to the right runner at once and never taken back.

### Questions about the output

- At least 0, at most `min(n, m)`.
- One number per school. Ties between different matchings do not matter: we print only the count.

> **Note:** Questions are short but important; if one answer changes, the solution changes. "Each runner accepts one range" is the answer that makes this an easy greedy instead of a hard graph problem.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
runners 5..5          pairs 6          ->  0
```

**Why this example?** The case with no match. Size 6 is outside `5..5`. Our code must print 0 and not give a pair to a runner it does not fit.

```text
runners 3..7          pairs 7          ->  1
```

**Why this example?** The top end of a range is allowed. A code that treats the range as `3..6` (top excluded) prints 0.

```text
runners 1..10, 2..2   pairs 2 5        ->  2
```

**Why this example?** A wide runner and a narrow runner. If the wide runner gets size 2, the narrow runner `2..2` has nothing. The wide runner should take size 5, which he also fits. This breaks "serve the runners in order of their smallest size".

```text
runners 1..10, 3..3   pairs 3 7        ->  2
```

**Why this example?** The same danger from the other side. Going through the pairs from small to large, size 3 fits both runners. The wide runner **started earlier** (at 1), so "first come, first served" gives him size 3, and the narrow runner `3..3` loses. The narrow runner's range **ends earlier**, and that is what matters.

We will use the first sample for the hand runs: runners `3..5`, `1..10`, `4..4`, `6..8` and pairs `4 5 7 2`. It has a wide runner, a one-size runner, two runners competing for one size, and an answer where everyone is matched.

Some observations:

- Going through the pairs from **smallest to largest** is natural: the smallest pair has the fewest runners who can still use something smaller.
- When we look at size `s`, every runner with `l ≤ s ≤ r` can wear it. Among them, the runners with a **small `r`** have few sizes left; the runners with a **big `r`** can wait for bigger pairs.
- A runner whose range has **ended** (`r < s`) can never be used again: all later pairs are even bigger.
- A runner whose range has **not started** (`l > s`) is not useful **yet**, but may be later.

### Brute force

Let's start from index 0, as on paper. The honest brute force is a **maximum matching**: take the runners one by one, and for each one look for a pair that fits; if the pair is already taken, try to move its owner to another pair that fits him, and so on. This is the classic augmenting-path method, and it finds the true maximum for any accept-sets, ranges or not.

```python
def try_runner(i, seen):
    lo, hi = runners[i]
    for j in range(m):
        if lo <= sizes[j] <= hi and not seen[j]:
            seen[j] = True
            if owner[j] == -1 or try_runner(owner[j], seen):
                owner[j] = i
                return True
    return False
```

Let's run it on `1..10, 2..2` with pairs `2 5`. Runner `1..10` tries size 2: free, he takes it. Runner `2..2` tries size 2: taken by `1..10`, so we try to move `1..10`: size 5 fits him and is free, he moves there. Now `2..2` takes size 2. Count 2.

Now the first sample, with the runners in input order `3..5`, `1..10`, `4..4`, `6..8` and the pairs `4 5 7 2`. Runner `3..5` takes size 4, the first pair that fits. Runner `1..10` also tries size 4; we try to move `3..5`, who takes size 5, and `1..10` gets size 4. Runner `4..4` wants size 4, held by `1..10`; we try to move `1..10`: size 5 is held and cannot be freed in this search, but size 7 is free, so `1..10` moves to 7 and `4..4` takes 4. Runner `6..8` fits only size 7, held by `1..10`; we move `1..10` again, and after failing on 4 and 5 he takes size 2. Count 4. The brute force moved the wide runner three times: exactly the work a good greedy avoids by choosing well the first time.

This is our `solutions/brute.py`. It uses no greedy idea at all, which makes it a fair judge of our greedy. But each runner may scan all pairs and re-route many runners: up to about `n · m · (n + m)` steps, far too slow for `10^5`.

A simpler slow method uses the greedy we are about to prove, but finds the runner by a plain scan: for each pair, from small to large, scan **all** runners still without spikes and give the pair to the fitting one whose range ends first. That is `O(n · m)`: correct, and our TLE solution `solutions/wrong-scan-all.py`. For 30000 runners and 30000 pairs it makes about `9 · 10^8` checks.

Let's look at the **complexity boxes**:

- `O((n + m) log n)`: sort both, then one pass with a heap. That would fit easily.
- `O(n + m)`: no sorting. Not likely: we need the sizes in order.
- `O(n · m)`: the scan we have.

> **Note:** Don't decide yet which observation will help; look at all of them. "The runner whose range ends first has the fewest chances left" is the one that becomes the rule, and "a runner whose range has ended is gone forever" is the one that makes the heap work.

### Optimal

Let's try the natural greedies first, and check each one against the brute force.

**Wrong turn 1: "serve the runners in order of their smallest size; each takes the smallest free pair that fits".** It sounds tidy. Run it on `1..10, 2..2` with pairs `2 5`: runner `1..10` comes first and takes size 2; runner `2..2` finds nothing. It prints 1. **But this is a wrong answer!** The answer is 2. The wide runner took a pair he did not need.

**Wrong turn 2: "go through the pairs from small to large; give each to the fitting runner who started first".** It is "first come, first served". Run it on `1..10, 3..3` with pairs `3 7`: size 3 fits both, the wide runner started at 1, so he gets it; size 7 does not fit `3..3`, and the wide runner already has spikes. It prints 1. **But this is a wrong answer too!** The answer is 2: size 3 to `3..3`, size 7 to `1..10`.

The lesson for our toolbox: **when choices compete, serve the one with the fewest options left first.** Here, among the runners who can wear the current pair, that is the one whose range **ends first**.

So the rule is: **go through the pairs from smallest to largest; give each pair to the fitting runner whose range ends first.** Let's prove it with an exchange argument.

Take the smallest pair, size `s`. Say some runners fit it, and among them `A` has the smallest `r`. Take any best matching `M`. We show there is a best matching that gives `s` to `A`.

- If `M` gives `s` to `A`: done.
- If `M` gives `s` to another runner `X`, and `A` gets a pair `s'`: swap them. `A` gets `s`, which he fits. `X` gets `s'`. Does `X` fit `s'`? `X` fits `s`, so `l[X] ≤ s ≤ s'`, because `s` is the smallest pair. And `s' ≤ r[A] ≤ r[X]`, because `A` fits `s'` and `A` has the smallest `r`. So yes. The count is the same.
- If `M` gives `s` to `X`, and `A` gets nothing: give `s` to `A` instead, and `X` gets nothing. The count is the same.
- If `M` does not use `s`, and `A` has a pair `s'`: move `A` to `s`. The count is the same, and `s'` is free.
- If `M` does not use `s`, and `A` has nothing: give `s` to `A`. The count goes **up**, so `M` was not best; this case cannot happen.

In every case some best matching gives `s` to `A`. Remove `s` and `A`, and the rest is the same problem with one pair and one runner fewer; repeat. And if no runner fits the smallest pair, nobody can ever wear it: each runner's range lies entirely below it or entirely above it. So we leave it unused and move on.

Now let's make it fast. As the size grows, runners **start** fitting (when `s` reaches `l`) and **stop** fitting (when `s` passes `r`). Two moving parts:

1. **Starting.** Sort the runners by `l`. Keep a pointer: before handling size `s`, add every runner with `l ≤ s` to the "open" group.
2. **Choosing.** From the open group we need the runner with the **smallest `r`**: a **min-heap of `r`**.
3. **Ending.** Runners with `r < s` are dead forever. They sit at the top of the min-heap, because their `r` is the smallest; pop them before choosing.

This is "sort by one key, heap by the other" again: the runners are **sorted by `l`** to decide when they open, and **kept in a heap by `r`** to decide who gets the pair.

A **recap**:

1. Sort the pair sizes. Sort the runners by `l`.
2. For each size `s`, smallest first: push `r` of every new runner with `l ≤ s`; pop tops with `r < s`.
3. If the heap is not empty, pop its top: that runner gets the pair. Count it.

Here is the pseudocode:

```text
sort sizes; sort runners by l
heap = empty min-heap of r, p = 0, matched = 0
for each size s, smallest first:
    while p < n and l[p] <= s:
        push r[p]; p = p + 1
    while heap not empty and top < s:
        pop
    if heap not empty:
        pop; matched = matched + 1
return matched
```

Let's run it by hand on the first sample, from index 0. Sizes sorted: `2 4 5 7`. Runners sorted by `l`: `1..10`, `3..5`, `4..4`, `6..8`.

```text
size 2:  open 1..10            heap {10}       pop 10: runner 1..10 gets 2    matched 1
size 4:  open 3..5, 4..4       heap {4, 5}     pop 4:  runner 4..4 gets 4     matched 2
size 5:  nothing opens         heap {5}        pop 5:  runner 3..5 gets 5     matched 3
size 7:  open 6..8             heap {8}        pop 8:  runner 6..8 gets 7     matched 4
answer: 4
```

That is 4, the same as the brute force. The key moment is size 4: two runners are open, `3..5` and `4..4`. The heap gives the one that ends first, `4..4`. The runner `3..5` waits, and size 5 is still there for him.

Let's run the trap `1..10, 3..3` with pairs `3 7`:

```text
size 3:  open 1..10, 3..3      heap {3, 10}    pop 3:  runner 3..3 gets 3     matched 1
size 7:  nothing opens         heap {10}       pop 10: runner 1..10 gets 7    matched 2
answer: 2
```

And a case with an ended runner, runners `1..2`, `2..4`, `4..6` and pairs `2 4 6`, where every pair sits exactly on the top of some range:

```text
size 2:  open 1..2, 2..4       heap {2, 4}     pop 2:  runner 1..2 gets 2     matched 1
size 4:  open 4..6             heap {4, 6}     pop 4:  runner 2..4 gets 4     matched 2
size 6:  nothing opens         heap {6}        pop 6:  runner 4..6 gets 6     matched 3
answer: 3
```

At size 2 the top of the heap is 2, which is **not** below 2, so it is not thrown away: the runner `1..2` still fits size 2. That is the "top end is allowed" rule in the code: we pop only when `top < s`.

One more run, where a runner's range ends before any pair reaches him: runners `1..2` and `5..9`, pairs `3 6`.

```text
size 3:  open 1..2             heap {2}        top 2 < 3: pop it (dead)       heap {}    no match
size 6:  open 5..9             heap {9}        pop 9:  runner 5..9 gets 6     matched 1
answer: 1
```

The runner `1..2` opened at size 3 (his `l` is at most 3) but was already dead, so the cleaning loop threw him out, and size 3 went unused.

**Why is lazy cleaning safe?** We only throw away dead runners when they reach the top of the heap. A dead runner deep inside the heap is never chosen, because the heap always gives the smallest `r`, and we check the top before using it. And once a runner is dead for size `s`, he is dead for every later size, which is at least `s`. So it never matters **when** we remove him, only that we never give him a pair.

**A second correct method, for comparison.** Sort the runners by **`r`** instead, and give each runner the **smallest free pair that is at least `l`**, if it is at most `r` (a sorted multiset of sizes does this with one search per runner). The proof is the mirror of ours: the runner whose range ends first chooses first, and the smallest pair he can use is the one others need least. Notice how close this is to wrong turn 1: the only difference is sorting the runners by `r` instead of by `l`. One key decides right or wrong.

**Remaining problem #1: the end is included.** The cleaning loop pops while `top < s`, never `top <= s`. A runner with `r = s` fits.

**Remaining problem #2: the start is included.** A runner opens when `l <= s`, not `l < s`.

**Remaining problem #3: equal sizes.** Two pairs of size 5 are handled one after the other; each can go to a different runner. Nothing special is needed.

**Remaining problem #4: heap direction.** We need the **smallest** `r`: a min-heap. Python's `heapq` and Java's `PriorityQueue` are min-heaps as they are; in C++ use `priority_queue<long long, vector<long long>, greater<long long>>`.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Are the sizes sorted **ascending**? Yes.
- Are the runners sorted by **`l`**, and opened with **`l <= s`**? Yes.
- Is the heap a **min-heap of `r`**? Yes.
- Do we drop only **`r < s`**? Yes.
- Does each pair go to **at most one** runner, and each runner get at most one pair? Yes: one pop per pair, and a popped runner is gone.
- Do we reset the pointer, the heap and the count for every school? Yes: they live inside the function.

[[code-tabs]]

> **Note:** See how short the loop is: open, clean, maybe match. The real work was the exchange argument, which told us **whom** to serve: the runner with the fewest chances left. When several items compete for one resource, that question is almost always the right one to ask.

> **Note:** The brute force here is not "try everything", which would be hopeless even for 10 runners, but a different correct algorithm, augmenting paths. Checking a greedy against an independent exact method is stronger than checking it against a slower copy of itself.

## Testing / Reflection

Let's watch the code on the first sample. Each size opens the runners whose range has started, and the pair goes to the open runner whose range ends first.

[[visual:spikes-dry-run]]

### What is the time complexity?

Sorting costs `O(n log n + m log m)`. Each runner is pushed once and popped at most once, `O(log n)` each, and each pair causes at most one extra pop. The time complexity is `O((n + m) log (n + m))` per school, and the sums over the file are at most `10^5` each. On our 30000-by-30000 anti test that is about a million steps, against `9 · 10^8` for the scan.

### What is the space complexity?

The sorted lists and the heap: `O(n + m)`.

### Interesting observations

- The rule "the one that ends first" is the same as in interval scheduling: there, the meeting that ends first leaves the most room; here, the runner who ends first has the fewest chances left. Both are exchange arguments on "who is most urgent".
- We sorted the runners by `l` only to know **when they open**; the choice among open runners uses `r`. Two keys, two jobs: one sort, one heap.
- Dead runners are cleaned **lazily**, only when they reach the top of the heap. A dead runner deep inside the heap does no harm: it will be popped when it surfaces, because every later size is even bigger.
- The answer never depends on the input order of the runners or the pairs. That is a quick sanity check: shuffle a test and the output must not change.
- If every runner accepted any size at all, the answer would just be `min(n, m)`. The ranges are what make choices matter.
- Going through the pairs from **largest to smallest** also works, with the roles mirrored: open runners by `r` (descending) and give each pair to the open runner with the **largest `l`**. The proof is the same, upside down.

### Common mistakes

- **Serving runners by `l`.** Our `narrow` tests mix wide ranges that start early with narrow ones.
- **Giving the pair to the runner who started first.** Same tests: the wide runner takes what the narrow one needed.
- **Excluding the top end.** Our `ends` tests put many sizes exactly on the top of a range.
- **Not sorting the sizes.** The greedy's proof needs the smallest pair first.
- **A max-heap of `r`.** It gives the pair to the runner with the most chances left: the opposite of the rule.
- **Forgetting to reset between schools.** Runners left in the heap from the last school would take pairs in the next one.
- **Scanning all runners for each pair.** Correct, but `O(n · m)` is too slow on our big tests.

### Edge cases our tests check

One runner with one pair that fits or does not, two runners for one pair, a size of `10^9` on the top of two ranges, one runner who fits every pair, both wrong-greedy traps, more pairs than runners, more runners than pairs, every pair on the top of a range, no pair fitting anyone, many equal sizes and ranges, and `5000` small schools in one file.

### Interview follow-ups

- "Print who gets which pair." Push `(r, runner index)` into the heap, and record the index at each match.
- "Each pair also has a price, and we want the most runners at the least total price." Then the count is the same, but which pairs to use changes; it becomes a min-cost matching, and a good answer starts from this greedy for the count and adds a second pass for the price.
- "A runner accepts two separate ranges." The range shape is gone, and the greedy can fail; use a general matching for small inputs.
- "There are only `k` distinct sizes, with counts." Handle each size once, popping up to its count from the heap: the same loop, faster for few sizes.
- "Each pair can be shared by two runners who run in different heats." Then each size is simply two pairs: repeat every size twice in the list and run the same greedy.
- "Print the largest number of runners **and** the sizes left over." The pairs that found no runner are exactly the leftovers of the loop; collect them while matching.
- "Runners arrive online, one by one, and must be answered at once." Then no algorithm can always reach the best count; this is an online problem, and you should ask what is expected.

**Reflection links a new idea to an old one: when items compete for a resource, sort the resource, open the items as they become possible, and serve the one whose chance ends first from a min-heap; it is the lesson's "sort by one key, heap by the other", with the urgency of each runner as the heap key.**
