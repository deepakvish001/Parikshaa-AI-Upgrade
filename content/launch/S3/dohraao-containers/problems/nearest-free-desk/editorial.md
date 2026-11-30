## Problem

**Desks 1 to `n` are free (`.`) or taken (`#`). Run `take d` and `free d` as they come, and for every `near x` print the free desk nearest to `x`, the smaller desk on a tie, or `NONE` if no desk is free.**

```
Input:
10 9
...###....
near 5
near 6
take 3
near 5
free 5
near 6
near 9
take 9
near 9

Output:
3
7
7
5
9
8
```

At the start desks 4, 5 and 6 are taken. For `near 5`, desks 3 and 7 are both 2 away, so the smaller desk 3 wins. For `near 6`, desk 7 is only 1 away. After desk 3 is taken, `near 5` finds desk 2 at distance 3 and desk 7 at distance 2, so 7. After desk 5 is freed, `near 6` has desks 5 and 7, both 1 away: 5. Desk 9 is free, so `near 9` prints 9 itself. After desk 9 is taken, desks 8 and 10 tie, and 8 wins.

## Understand The Problem

This is a revision problem, so the statement does not name a container. Let's read it slowly and list what our data must answer.

Break the statement into parts:

- **Every desk is in 1 of 2 states.** Free or taken. The morning sheet gives the state of every desk, and `take` and `free` change 1 desk at a time.
- **`take` and `free` can do nothing.** Taking a desk that is already taken, or freeing a desk that is already free, changes nothing.
- **A desk can be freed again.** A desk that was taken can come back. So the set of free desks grows and shrinks all day.
- **`near x` only looks.** It prints a desk but does not take it. Only `take` takes.
- **Nearest means the smallest `|d − x|`.** If `x` itself is free, the answer is `x`, at distance 0.
- **A tie goes to the smaller desk number.**
- **`NONE` only when no desk at all is free.**

The shape of the solution, before we know it:

```
read the sheet -> for each line: change 1 desk, or find the nearest free desk -> print the answers
```

> **Note:** The question is always about **free** desks. So the container should hold the free desks, not the taken ones. Then "the nearest free desk to `x`" becomes "the nearest element of my set to `x`", which a sorted set answers directly. If you store the taken desks instead, you must search around them for a gap, and that is much harder.

### Questions about the input

- How many desks? **From 1 to 10^5.**
- How many lines? **From 1 to 6 · 10^4**, and at least 1 of them is a `near`.
- Is every desk number valid? **Yes**, from 1 to `n`, for all 3 commands.

### Questions about the output

- How many lines? **1 for every `near`**, in the same order.
- What is printed? **A desk number**, or the word `NONE`.

Now we know the task. Let's choose a tool and find the solution.

## Coming Up With The Solution

**Which tool, and why.** Write down the operations first: mark a desk free, mark a desk taken, and find the free desk just below `x` and the free desk just above `x`. Now let's test 4 containers.

- **A flag per desk (`vector<bool>`, `boolean[]`).** Marking is O(1). But to find the nearest free desk we must walk outward from `x`, 1 desk at a time, until we hit a free one. If almost every desk is taken, that walk is O(n) for every `near`.
- **A hash set of free desks (`unordered_set`, `HashSet`).** Adding and removing are O(1) on average, and "is desk `x` free?" is O(1). But a hash set has no order. It cannot say "the next free desk above `x`", so we are back to trying `x`, `x − 1`, `x + 1`, and so on.
- **A min-heap of free desks (`priority_queue`, `PriorityQueue`).** It gives the smallest free desk overall, which is only right when `x` is 1. It cannot answer "nearest to `x`", and removing a desk from the middle of a heap is not supported. Rejected.
- **An ordered set of free desks (C++ `set<int>`, Java `TreeSet<Integer>`).** Add and remove are O(log n). And it answers exactly our question: "the smallest free desk at least `x`" and "the largest free desk at most `x`", each in O(log n).

The ordered set wins. It is the only one of the 4 that knows its neighbours.

> **Note:** Ask "do I need order?" before you reach for a hash set. Hash containers answer "is it there?" very fast, but they know nothing about "the next one above". Any question with "nearest", "next", "smallest at least" or "largest at most" needs a sorted container.

Let's solve a few small cases by hand and watch what our hands do.

**Example 1:** the sheet `...###....` and the 9 lines above → `3 7 7 5 9 8`.

**Why this example?** It has 3 ties (at `near 5`, the 2nd `near 6` and the last `near 9`), and each must go to the smaller desk. It frees a desk that was taken, so the answer to `near 6` moves from 7 to 5. And it asks about a free desk, which must print itself.

**Example 2:** the sheet `###..`, then `near 1`, `take 4`, `take 5`, `near 3`, `free 1`, `near 5` → `4 NONE 1`.

**Why this example?** For `near 1`, no free desk is below 1, so only the upper neighbour exists. For `near 5` at the end, only desk 1 is free, so only the lower neighbour exists. In between, every desk is taken and the answer is `NONE`. A program that assumes both neighbours always exist fails here.

**Example 3:** the sheet `.#.`, then `take 2`, `free 3`, `near 2`, `free 2`, `near 3`, `take 1`, `take 3`, `near 1` → `1 3 2`.

**Why this example?** `take 2` and `free 3` change nothing: desk 2 is already taken, and desk 3 is already free. `near 2` is a tie between desks 1 and 3, so 1. At the end, only desk 2 is free, and `near 1` must find it above.

What did our hands do for `near 5` in Example 1? We did not check every desk. We looked at the free desks in order, 1 2 3 7 8 9 10, found where 5 would sit, between 3 and 7, and compared just those 2.

Observations:

- Let `a` be the largest free desk at most `x`, and `b` the smallest free desk at least `x`.
- Every free desk below `a` is further from `x` than `a` is, and every free desk above `b` is further than `b` is. So the answer is `a` or `b`.
- If `x` is free, then `a = b = x` and the answer is `x`.
- If only 1 of them exists, it is the answer. If both exist, print `a` when `x − a ≤ b − x`, else `b`. The `≤` sends a tie to the smaller desk.

### Brute force

Let's first write something we are sure is correct. Keep 1 flag per desk. For every `near x`, look at every desk and keep the best free one.

```
for each near x:
    best = none
    for d in 1..n:
        if d is free and (best is none or |d - x| < |best - x|):
            best = d
    print best, or NONE
```

Scanning from 1 upwards with a strict `<` means that, on a tie, the smaller desk is found first and kept. This is plainly correct. But it costs O(n) per `near`, so up to 10^5 · 6 · 10^4 = 6 · 10^9 steps. Far too slow. We keep it to check the fast solution on small tests.

A smarter-looking brute walks outward from `x`: check `x`, then `x − 1` and `x + 1`, then `x − 2` and `x + 2`, and stop at the first free desk. Checking the left side first at each distance even handles the tie rule. It is fast when free desks are close. **But it is still O(n) in the worst case.** If only desk 1 is free and every `near` asks about a desk close to 10^5, each walk covers almost the whole row. With 6 · 10^4 such lines, that is about 6 · 10^9 checks, and the judge stops it with a time limit.

### Optimal

Keep the free desks in an ordered set. Fill it from the sheet at the start, then:

- `take d`: remove `d` from the set (nothing happens if it is not there).
- `free d`: add `d` to the set (nothing happens if it is already there).
- `near x`: if the set is empty, print `NONE`; else find the 2 neighbours and compare.

**C++: `set<int>` and `lower_bound`.** `it = s.lower_bound(x)` points to the smallest free desk at least `x`, our `b`. The element before it, `*prev(it)`, is our `a`. There are 3 cases:

```
it = s.lower_bound(x)
if it == end():                 answer *prev(it)    (every free desk is below x)
elif it == begin() or *it == x: answer *it          (nothing below, or x is free)
else:                           compare x - *prev(it) with *it - x
```

Never write `*it` when `it == end()`, and never write `prev(it)` when `it == begin()`. Both are undefined behaviour. The 3 cases check those 2 positions first. The set is not empty here, so at least 1 neighbour exists.

**Java: `TreeSet<Integer>` with `floor` and `ceiling`.** `s.floor(x)` is the largest element at most `x`, and `s.ceiling(x)` the smallest element at least `x`. Each returns an `Integer`, and that `Integer` is `null` when there is no such element.

**Wrong turn 1: unboxing `null`.** That `null` is the trap of this problem. Look at this line:

```java
int lo = s.floor(x), hi = s.ceiling(x);
```

It compiles. Java quietly unboxes each `Integer` into an `int`. When `floor(x)` returns `null`, the unboxing throws a `NullPointerException`. Run it on Example 2: for `near 1`, desks 1, 2 and 3 are taken, so `floor(1)` is `null`. **But this gives the wrong answer!** Not even a wrong number: the program crashes on the 1st `near`, and the judge reports a runtime error. Keep both results as `Integer`, test them for `null`, and only then unbox:

```java
Integer lo = s.floor(x), hi = s.ceiling(x);
if (lo == null) best = hi;
else if (hi == null) best = lo;
else best = (x - lo <= hi - x) ? lo : hi;
```

> **Note:** The Java methods `floor`, `ceiling`, `lower`, `higher`, `first` and `last` work on objects. `floor`, `ceiling`, `lower` and `higher` return `null` when nothing qualifies; `first` and `last` throw on an empty set. In C++ the same danger is `*end()` and `prev(begin())`. Every neighbour lookup needs a "what if there is none?" check.

Now 2 more tempting wrong turns.

**Wrong turn 2: the wrong tie rule.** If you write `x − lo < hi − x` instead of `≤`, a tie goes to the larger desk. In Example 1, `near 5` has desks 3 and 7, both 2 away, and that code prints 7 instead of 3. The rule is in the statement, and the `≤` is the whole fix.

**Wrong turn 3: storing the taken desks.** It feels natural to store "who sits where". But then `near x` needs the nearest number that is **not** in the set, and an ordered set of taken desks does not give that in 1 step: you must walk past runs of taken desks. Storing the free desks turns the question into a plain neighbour lookup.

Let's check the plan on Example 2 by hand. The set starts as {4, 5}. `near 1`: `lower_bound(1)` is 4 and it is `begin()`, so the answer is 4. `take 4` and `take 5` empty the set. `near 3`: the set is empty, so `NONE`. `free 1`: the set is {1}. `near 5`: `lower_bound(5)` is `end()`, so the answer is the last element, 1. That matches `4 NONE 1`.

**Python, C and JavaScript.** These languages have no built-in sorted set. Their references keep a flag per desk and a Fenwick tree over the flags. The tree counts the free desks up to any desk in O(log n), and a walk down the tree finds the `r`-th free desk in O(log n). If `c` free desks are below `x` and `x` is taken, the lower neighbour is the `c`-th free desk and the upper neighbour is the `(c + 1)`-th. It is the same idea as `lower_bound` and `prev`, built by hand.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does the set hold the **free** desks, filled from the `.` characters of the sheet?
- Do `take` of a taken desk and `free` of a free desk change nothing? (`set::erase`, `set::insert`, `TreeSet.remove` and `TreeSet.add` already behave this way.)
- Is `NONE` printed before any lookup when the set is empty?
- In C++, is `*it` never read at `end()`, and `prev(it)` never taken at `begin()`?
- In Java, are `floor` and `ceiling` kept as `Integer` and tested for `null` before unboxing?
- Does a tie go to the smaller desk, with `≤`?

[[code-tabs]]

The C++ and Java code have the same loop. Read the command and the desk. `take` removes the desk from the set, `free` adds it, and `near` looks up the 2 neighbours. In C++, `lower_bound` gives the upper neighbour and `prev` the lower one, with the `end()` and `begin()` cases first. In Java, `floor` and `ceiling` give both, as `Integer` values that may be `null`. Desk numbers are at most 10^5, so `int` is enough for every distance. Both collect the answers in 1 string and print it once.

## Testing / Reflection

Let's run the code on Example 1 and watch the free desks change.

[[visual:desk-dry-run]]

The sheet gives the free desks 1 2 3 7 8 9 10. `near 5` falls between 3 and 7, a tie, so 3. `near 6` falls between 3 and 7 again, and 7 is nearer. `take 3` removes desk 3, so `near 5` now falls between 2 and 7, and 7 is nearer. `free 5` puts desk 5 back. `near 6` falls between 5 and 7, a tie, so 5. Desk 9 is free, so `near 9` prints 9. `take 9` removes it, and `near 9` falls between 8 and 10, a tie, so 8.

**Time complexity:** O(n + q log n). Filling the set from the sheet is O(n) (C++ inserts at `end()` with a hint; Java's `add` is O(log n) each, which is also fine). Every line is then 1 add, 1 remove or 2 lookups, each O(log n).

**Space complexity:** O(n) for the set.

Interesting observations:

- **Store what the question asks about.** The question is about free desks, so the set holds free desks.
- **Only the 2 neighbours of `x` can win.** In a sorted set they come from 1 lookup: `lower_bound` and `prev`, or `floor` and `ceiling`.
- **A missing neighbour is normal, not rare.** Plan for it: `end()` and `begin()` in C++, `null` in Java.

How we tested it:

- The brute force, which checks every desk, checked all small tests.
- Tests where only multiples of 4 are free ask exactly halfway between 2 free desks, which catches a tie sent to the larger desk.
- Tests where a block at 1 end of the row is taken put the nearest free desk on 1 side only, which catches a `null` unboxed in Java.
- A test where only desk 1 is free and every question is near desk 10^5 makes the outward walk cover the whole row, which catches the O(n) scan.
- Tests where every desk starts taken check `NONE`.

Common mistakes:

- Unboxing `floor(x)` or `ceiling(x)` into an `int` without a `null` check.
- Reading `*it` at `end()` or calling `prev(begin())` in C++.
- Sending a tie to the larger desk with `<`.
- Walking outward from `x` on a flag array, which is O(n) per question.
- Storing the taken desks and searching for a gap.
- Taking the desk on `near`, which the statement does not do.

Related problems in this chapter: `token-lookup-trap` (another lookup where a missing key must be handled before you use the result) and `rooms-needed-heap` (another revision problem where the operations decide between a heap and a sorted set).

Interview follow-ups:

- **What if `near x` should also take the desk it prints?** Erase the answer from the set right after printing it. Everything else stays the same.
- **What if a tie should go to the larger desk?** Use `<` instead of `≤`.
- **What if `n` is 10^9 and the sheet is not given?** You cannot list every free desk. Store the taken desks in a set, and to find the nearest free desk, walk over runs of taken desks; or store free ranges as intervals in a `map`.
- **What if we need the `k` nearest free desks?** Start from the 2 neighbours and move outward with 2 iterators, picking the nearer one each time, `k` times.

**Revision card:** nearest free desk to `x`, smaller on a tie, desks taken and freed again: keep the **free** desks in an ordered set (C++ `set`, Java `TreeSet`). Look at `lower_bound(x)` and `prev` (check `end()` and `begin()`), or `floor(x)` and `ceiling(x)` as `Integer` (check `null` before unboxing). Compare with `≤`. A hash set or a flag walk cannot find neighbours fast.

**The nearest free desk sits right next to `x` in a sorted set of free desks, so look both ways, and check that each side exists before you use it.**
