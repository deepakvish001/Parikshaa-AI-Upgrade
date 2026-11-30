## Problem

**Parcels arrive with an id and a deadline `t`, and some are cancelled while they wait. For every `send`, dispatch the waiting parcel with the smallest `t` (the smaller id on a tie) and print its id, or `IDLE` if nothing is waiting.**

```
Input:
10
add 7 50
add 3 20
add 9 20
send
cancel 9
add 4 35
send
cancel 3
send
send

Output:
3
4
7
IDLE
```

Parcels 7, 3 and 9 wait with deadlines 50, 20 and 20. The 1st `send` takes the earliest deadline, 20, and between 3 and 9 the smaller id, 3. Then parcel 9 is cancelled and parcel 4 arrives with deadline 35. The 2nd `send` would have taken parcel 9, but it is gone, so it takes parcel 4. `cancel 3` does nothing, because parcel 3 has already left. The 3rd `send` takes parcel 7, and the last one finds nothing: `IDLE`.

## Understand The Problem

This is a revision problem, so the statement does not name a container. Let's read it slowly and list what our data must do.

Break the statement into parts:

- **`add id t` puts a parcel in the waiting area.** Every id is added at most once.
- **`send` takes out the "smallest" parcel.** Smallest means: the smallest deadline `t` first, and among equal deadlines, the smallest id. So we compare the pairs `(t, id)`.
- **`cancel id` takes a parcel out of the middle.** It can be any waiting parcel, not only the next one to go. If the parcel has already been sent or cancelled, nothing happens.
- **Deadlines can be negative and huge.** They go from −2 · 10^9 to 2 · 10^9.
- **`IDLE` when nothing is waiting.**

The shape of the solution, before we know it:

```
read q -> for each line: add a parcel, cancel a parcel, or take out the smallest -> print the ids
```

> **Note:** Every deadline fits in a 32-bit `int`, whose range is −2147483648 to 2147483647. But the **difference** of 2 deadlines can be `2 · 10^9 − (−2 · 10^9) = 4 · 10^9`, and that does not fit. Any comparison that subtracts 2 deadlines in `int` can give the wrong sign. Compare with `<`, or with `Integer.compare` in Java.

### Questions about the input

- How many lines? **From 1 to 4 · 10^4**, and at least 1 of them is a `send`.
- How big is an id? **From 1 to 10^6**, and all ids are different.
- Can `cancel` name a parcel that is not waiting? **Yes**, if it was already sent or cancelled. It always names an id that was added earlier.

### Questions about the output

- How many lines? **1 for every `send`**, in order.
- What is printed? **The id of the parcel**, not its deadline, or the word `IDLE`.

Now we know the task. Let's choose a tool and find the solution.

## Coming Up With The Solution

**Which tool, and why.** The operations are: insert a pair, take out the smallest pair, and remove 1 pair from anywhere. Let's test 3 containers.

- **A list sorted by `(t, id)` (`vector`, `ArrayList`).** The smallest pair is at the front. But every `add` must insert into the middle to keep the list sorted, and that shifts the tail: O(n) per `add`. A cancel is another O(n) shift.
- **An ordered set of pairs (C++ `set<pair<int,int>>`, Java `TreeSet`).** It does all 3 operations in O(log n): `insert`, `begin()` and erase. To erase on `cancel`, we must also remember each parcel's deadline in a map, because the set is keyed by the pair. This works well.
- **A min-heap (C++ `priority_queue`, Java `PriorityQueue`).** It is the classic tool for "always take out the smallest": `push` and `pop` are O(log n), and it is lighter and faster than a tree. Its weak point: it cannot remove an element from the middle. C++ `priority_queue` has no such method at all, and Java's `PriorityQueue.remove(Object)` is a slow O(n) scan.

The heap wins if we can fix its weak point. And there is a standard fix: **lazy deletion.** On `cancel`, do not touch the heap. Just mark the parcel as no longer waiting. On `send`, look at the top of the heap; while the top parcel is not waiting any more, pop it and throw it away. Then the top is the right parcel. Every pair is pushed once and popped at most once, so the total work stays O(q log q).

> **Note:** Lazy deletion is a pattern, not a trick for this problem only. Whenever a heap must "delete" something from the middle, keep a side table that says what is still alive, and clean the top only when you need it. The heap may hold a few dead entries, but it is never wrong about the top once the top has been checked.

The ordered set is also a correct choice here. We teach the heap because it is the tool most people reach for first, and because its 2 traps, the default order and lazy deletion, are worth knowing.

Let's solve a few small cases by hand and watch what our hands do.

**Example 1:** the 10 lines above → `3 4 7 IDLE`.

**Why this example?** It has a tie in the deadline, 20 and 20, which the id must break. It cancels a parcel that is still waiting (9), and that parcel would have been the next one sent, so the code must skip it. It cancels a parcel that has already left (3), which must change nothing. And it ends with an empty waiting area.

**Example 2:** `add 1 2000000000`, `add 2 -2000000000`, `add 3 0`, then 3 sends → `2 3 1`.

**Why this example?** The deadlines are at both ends of the range. The difference between 2 · 10^9 and −2 · 10^9 is 4 · 10^9, which an `int` cannot hold. A comparator that subtracts gets the wrong sign here, and the heap goes out of order.

**Example 3:** `send` on an empty area, then parcels 5, 2 and 8 all with deadline −10, `cancel 2`, then 3 sends → `IDLE 5 8 IDLE`.

**Why this example?** It starts with `IDLE`. All deadlines are equal, so only the id decides, and the smallest id, 2, is cancelled before anything is sent. It also shows that a negative deadline is just a number.

What did our hands do? At every `send` we looked for the smallest pair `(t, id)` among the parcels that were still waiting. A cancelled parcel was simply not there for us.

Observations:

- The order is "smallest `(t, id)` first". Pairs compare exactly this way: first by `t`, then by `id`.
- We need the smallest element again and again, while new elements keep arriving: that is a heap's job.
- A cancel only needs to make sure the cancelled parcel is never sent. It does not need to remove it at once.

### Brute force

Let's first write something we are sure is correct. Keep the waiting parcels in a map from id to deadline. For every `send`, look at all of them.

```
for each line:
    add id t:   waiting[id] = t
    cancel id:  remove id from waiting, if it is there
    send:       if waiting is empty: print IDLE
                else: pick the id with the smallest (waiting[id], id), print it, remove it
```

This is plainly correct. A `send` costs O(n), so the whole run is O(q²): up to about 4 · 10^8 steps at the largest size, too slow in Python. We keep it to check the heap on small tests.

### Optimal

A min-heap of pairs `(t, id)`, plus a table `waiting[id]` that says whether a parcel is still waiting:

- `add id t`: push `(t, id)`, set `waiting[id] = true`.
- `cancel id`: set `waiting[id] = false`. Nothing else.
- `send`: while the heap is not empty and the top's id is not waiting, pop it. Then, if the heap is empty, print `IDLE`; otherwise pop the top, set its `waiting` to false, and print its id.

Ids are at most 10^6, so the table can be a plain array of 10^6 + 1 flags. In Python, a `set` of waiting ids does the same job.

Why is the cleaning loop not slow? A single `send` may pop many dead pairs at once, so 1 `send` can cost more than O(log q). But look at the whole run instead of 1 line. Each `add` pushes exactly 1 pair, so at most `q` pairs ever enter the heap, and each pair can be popped only once, either as a dead pair or as the parcel that is sent. So all the cleaning loops together pop at most `q` pairs, and the total time is O(q log q). Counting over the whole run instead of 1 step is called amortised analysis.

Java does offer `heap.remove(entry)`, but it first walks the whole array to find the entry, which is O(n) per cancel. With 4 · 10^4 lines it might still pass, but it is the wrong habit, and with many cancels on a big heap it becomes far too slow.

Now let's look at the 3 tempting wrong turns. Each one is a real trap of this module.

**Wrong turn 1: the C++ default heap.** `priority_queue<pair<int,int>>` is a **max**-heap. Its `top()` is the largest pair. Run it on Example 1: the 1st `send` takes the largest pair, `(50, 7)`, and prints 7. **But this gives the wrong answer!** The right answer is 3. To get a min-heap, pass the 3rd template argument:

```cpp
priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> heap;
```

`greater` reverses the order, so `top()` is the smallest pair. A common alternative is to push `(-t, -id)` into a max-heap, but negating −2 · 10^9 is fine while negating −2147483648 would overflow, so `greater` is the safer habit.

> **Note:** The 2 languages have opposite defaults. C++ `priority_queue` is a max-heap unless you pass `greater<>`. Java `PriorityQueue` is a min-heap in natural order unless you pass `Collections.reverseOrder()` or your own comparator. Say the order out loud before you write the declaration.

**Wrong turn 2: a Java comparator that subtracts.** It is very common to write:

```java
PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);
```

A comparator only needs the sign: negative means "a first". But `a[0] - b[0]` is computed in `int`. Take Example 2. When parcel 2 (`t = −2 · 10^9`) is compared with parcel 1 (`t = 2 · 10^9`), the code computes `−2000000000 − 2000000000 = −4000000000`. That is below −2147483648, so it wraps around to `−4000000000 + 4294967296 = 294967296`, a **positive** number. The heap now believes parcel 2 comes after parcel 1. The order breaks, and the 1st `send` prints 3 instead of 2. The fix is `Integer.compare(a[0], b[0])`, which compares and never subtracts:

```java
PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) ->
        a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
```

Subtraction is safe only when you know the difference fits. With ids up to 10^6, `a[1] - b[1]` would be fine, but using `Integer.compare` everywhere means you never have to check.

**Wrong turn 3: forgetting lazy deletion.** Because a heap cannot remove from the middle, it is tempting to ignore `cancel`. Run that on Example 1. After the 1st `send`, the heap holds `(20, 9)`, `(35, 4)` and `(50, 7)`. Parcel 9 is cancelled, but the 2nd `send` pops `(20, 9)` and prints 9, a parcel the customer cancelled. The correct code checks `waiting[9]`, sees false, pops it away, and then sends parcel 4.

A smaller slip in the same place: checking the top only once with `if` instead of `while`. If 2 cancelled parcels sit at the top, 1 `if` removes only the first, and the second one is sent.

Let's check the plan on Example 1 by hand. After 3 adds the heap holds `(20, 3)`, `(20, 9)`, `(50, 7)`, all waiting. `send`: the top `(20, 3)` is waiting, so print 3. `cancel 9`: `waiting[9] = false`. `add 4 35`: push `(35, 4)`. `send`: the top `(20, 9)` is not waiting, pop it; the new top `(35, 4)` is waiting, so print 4. `cancel 3`: parcel 3 already left, and setting its flag to false again changes nothing. `send`: print 7. `send`: the heap is empty, print `IDLE`. That matches `3 4 7 IDLE`.

**Python: `heapq`.** `heapq` is a min-heap on a plain list, and Python tuples compare element by element, so `(t, id)` gives exactly our order. Python integers never overflow.

**C and JavaScript.** Neither has a built-in heap, so their references hold a short hand-written binary heap with a `less` function that compares `t` with `<` first and then the id.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the heap a **min**-heap: `greater<>` in C++, natural order or a correct comparator in Java?
- Does the comparison use `<` or `Integer.compare`, never `a - b`, for the deadlines?
- Is the tie broken by the smaller id?
- Does `cancel` only clear a flag, and does `send` clean the top with a `while` loop before it trusts it?
- Is `IDLE` printed when the heap runs empty after cleaning?

[[code-tabs]]

The C++ and Java code have the same loop: read the command, then push and mark, unmark, or clean and pop. In C++, the heap is a `priority_queue` of `pair<int,int>` with `greater<>`, and `waiting` is a `vector<char>` of size 10^6 + 1. In Java, the heap is a `PriorityQueue<int[]>` whose comparator uses `Integer.compare` for both fields, and `waiting` is a `boolean[]`. Both build all answers in 1 string and print once.

## Testing / Reflection

Let's run the code on Example 1 and watch the heap and the waiting set.

[[visual:dispatch-dry-run]]

The 3 adds fill the heap, with `(20, 3)` on top. The 1st `send` prints 3. The cancel of 9 only removes 9 from the waiting set; the pair `(20, 9)` stays in the heap and is now on top. The add of 4 pushes `(35, 4)`. At the 2nd `send`, the loop sees that 9 is not waiting and pops `(20, 9)` away, and then parcel 4 is sent. The cancel of 3 changes nothing. Parcel 7 goes next, and the last `send` finds the heap empty and prints `IDLE`.

**Time complexity:** O(q log q). Every pair is pushed once and popped at most once, each O(log q), and every `cancel` is O(1).

**Space complexity:** O(q) for the heap, plus the table of 10^6 + 1 flags.

Interesting observations:

- **"Always take the smallest" means a heap.** Pairs `(t, id)` give the tie rule for free.
- **A heap cannot delete from the middle; lazy deletion makes that fine.** Mark the parcel, and clean the top only when you read it.
- **Comparators need a sign, not a difference.** `Integer.compare` gives the sign without any risk of overflow.

How we tested it:

- The brute force, which looks at every waiting parcel, checked all small tests, with deadlines from −5 to 5 so that ties are common.
- Tests with deadlines near −2 · 10^9 and 2 · 10^9 catch a comparator that subtracts.
- Tests where cancels often hit the parcel that the next `send` would take catch a missing or 1-step-only lazy deletion.
- Tests where every deadline is the same check that the id breaks ties.
- Any test catches the default max-heap in C++, because the largest deadline comes out first.

Common mistakes:

- Using `priority_queue<pair<int,int>>` without `greater<>`.
- Writing `a[0] - b[0]` in a Java comparator when values can be far apart.
- Ignoring `cancel`, or cleaning the top with `if` instead of `while`.
- Calling `PriorityQueue.remove(Object)` for every cancel, which is O(n) each time.
- Printing the deadline instead of the id.
- Letting a cancel of an already sent parcel change anything.

Related problems in this chapter: `rooms-needed-heap` (another revision problem where a min-heap answers "which one ends first?") and `top-k-frequent` (a sorted set with a 2-part order, where the tie rule must be built into the comparator).

Interview follow-ups:

- **What if a parcel's deadline can change?** Push the new pair and remember the current deadline per id. When a pair reaches the top, it is stale if its deadline is not the current one; pop it, just like a cancelled parcel.
- **What if `send` should take the latest deadline instead?** Use the default max-heap in C++, or `Collections.reverseOrder()` style comparators in Java, and think again about which id wins a tie.
- **When is the ordered set better?** If the program also needs the largest pair, or the `k`-th pair, or a real removal so the memory shrinks at once, `set<pair<int,int>>` or a `TreeSet` does all of it in O(log n).
- **What if ids could be added again after being sent?** Store a version number per id and put it in the heap entry; an entry is alive only if its version matches.

**Revision card:** take out the smallest `(t, id)` again and again, with cancels: a min-heap of pairs plus a `waiting` table, with lazy deletion (cancel only clears the flag; send pops dead tops in a `while` loop). C++ needs `greater<>` because `priority_queue` is a max-heap; Java comparators must use `Integer.compare`, because `a − b` overflows when `t` goes from −2 · 10^9 to 2 · 10^9.

**A heap always knows its smallest element, but only you know which elements are still alive: check before you trust the top.**
