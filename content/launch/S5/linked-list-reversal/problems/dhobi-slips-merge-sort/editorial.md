## Problem

**Slips hang on a wire as a chain (slip `i` before slip `i + 1`), each with a room number. Sort the chain by room number with merge sort on the list, by relinking, keeping equal room numbers in wire order, and print the slip numbers in sorted order.**

```text
Input                 Output
2                     2 4 1 3
4                     1
305 112 305 112
1
7
```

Room `112` is on slips 2 and 4, room `305` on slips 1 and 3. Sorted by room, and in wire order inside each room: `2 4 1 3`. The second wire has one slip.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask two things before you plan a sort: "Must equal keys keep their order?" (here yes: the sort must be **stable**) and "May I use extra memory?" (here we must sort the list itself, by changing links, not copy it into an array). Both answers point to one algorithm.

Let's break the statement into its **key parts**:

- The wire is a **chain**: slip `1`, then slip `2`, …, then slip `n`.
- We sort by **room number**, smallest first.
- Equal room numbers keep their **wire order**: the sort is **stable**.
- We must **relink** the slips, not copy them into an array, and not call a library sort.
- We print **slip numbers**, not room numbers. That is how the output shows stability.
- A wire can have **`10^5` slips**, so an `O(n^2)` sort is too slow. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int sortList(vector<int>& val, vector<int>& nxt, int head) {
    // a chain of 0 or 1 slips is already sorted
    // cut the chain into two halves
    // sort each half (the same function)
    // merge the two sorted halves and return the new head
}
```

We don't know every line yet. But we know what goes in (room numbers, links, the first slip) and what comes out (the first slip of the sorted chain). The links inside `nxt` change; `val` never does.

### Questions about the input

- Can a wire have one slip? **Yes.** Then it is already sorted.
- Can room numbers repeat? **Yes.** Many slips can share a room, and some wires have one room only.
- Can the wire be sorted already, or in reverse? **Yes.** Both appear in the tests.
- Can a room number be `0`? **Yes.** Room numbers go from `0` to `10^6`. Careful: `0` is also our "no slip" mark in `nxt`, but never in `val`, so there is no clash.
- How big? **Up to `10^4` wires, `10^5` slips in total.**

### Questions about the output

- What do we print? **All `n` slip numbers**, in sorted order.
- Can two answers be right? **No.** Because the sort is stable, the order is fully fixed even with ties.

> **Note:** "Stable" turns a sort with many right answers into a sort with one right answer. That is why the output is slip numbers: a sort that swaps two slips of the same room prints a different line and is caught.

### Choosing what to store

The chain is an **array pool**: slip `i` is node `i`, `val[i]` is its room number and `nxt[i]` its arrow, with `0` as `null`. Building it is one line per slip: `nxt[i] = i + 1`, and `nxt[n] = 0`. With real nodes, each slip is a `Node` with a room number and one `next` pointer.

Slot `0` is never a slip. Like in the k-group problem, we lend it to a **dummy**: the merge builds its result behind `nxt[0]`. Merges happen one at a time, so one dummy is enough.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rooms 9 9            ->  slips 1 2
```

**Why this example?** Two equal rooms. A stable sort must not swap them. Any comparison that takes the later slip on a tie fails here.

```text
rooms 450 420 410 402 401   ->  slips 5 4 3 2 1
```

**Why this example?** The wire is in falling order, the worst case for some simple sorts. The answer is the wire read backwards.

```text
rooms 305 112 305 112   ->  slips 2 4 1 3
```

**Why this example?** It is small, has ties in both halves, and needs merges at two levels. We will use it for the hand run.

Some observations:

- Merging **two sorted chains** is easy and costs one step per slip: compare the two fronts, take the smaller, move on. We did it in an earlier chapter.
- A chain of **one slip** is sorted.
- So if we can cut a chain into two halves, sort each half, and merge, we get a sorted chain. Each half is sorted the same way: that is **recursion**.
- On a linked list, cutting in the middle costs a walk with slow and fast, and merging costs no extra memory: we only relink. No array is needed anywhere.

### Brute force

The simplest in-place sort on a list is **insertion sort**: take the slips off the wire one by one, and put each one into a growing sorted chain, after the last slip whose room number is not bigger. "Not bigger" (`<=`) keeps ties in wire order, so it is stable.

```cpp
int sortedHead = 0;
int cur = head;
while (cur != 0) {
    int after = nxt[cur];
    if (sortedHead == 0 || val[cur] < val[sortedHead]) {
        nxt[cur] = sortedHead;
        sortedHead = cur;
    } else {
        int p = sortedHead;
        while (nxt[p] != 0 && val[nxt[p]] <= val[cur]) p = nxt[p];
        nxt[cur] = nxt[p];
        nxt[p] = cur;
    }
    cur = after;
}
```

It is correct, stable and uses `O(1)` memory. But on a list we cannot jump to the middle of the sorted part, so each insert walks from its head. On a wire that is already sorted, every new slip goes to the very end: `1 + 2 + … + (n − 1)` steps, about `5 · 10^9` for `10^5` slips. Even on random wires it is about `n^2 / 4`. Much too slow.

Our **checker** is Python's `sorted(range(1, n + 1), key=…)`, which is stable. It is fast, but it is an array sort, and the problem asks for the list itself to be sorted.

Here is a complexity check. Can we do better?

- Any sort that only compares room numbers needs about `n log2 n` comparisons in the worst case. For `10^5` slips that is about `1.7 · 10^6`: tiny.
- Merge sort reaches that bound, and on a list it needs no extra array: the merge only relinks. (On an array, merge sort needs a second array of `n` items; on a list it does not.)

### Optimal

Merge sort has three parts: the **base case**, the **split**, and the **merge**.

**The base case.** If the chain is empty (`head == 0`) or has one slip (`nxt[head] == 0`), return `head`. It is sorted.

**The split.** We want the first half to end at `slow`, and the halves to be as equal as possible. We start `slow` at `head` and `fast` at `nxt[head]`, one slip ahead:

```python
slow = head
fast = nxt[head]
while fast != 0 and nxt[fast] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
right = nxt[slow]
nxt[slow] = 0
```

Count it on small chains. Two slips: `fast` is slip 2 and `nxt[2] = 0`, so the loop does not run, `slow` is slip 1, and the halves are one and one. Three slips: same, `slow` is slip 1, halves of one and two. Four slips: one round, `slow` is slip 2, halves of two and two. The cut `nxt[slow] = 0` makes the left half a chain of its own.

Why must `fast` start one slip ahead? With `fast = head`, two slips would give `slow` = slip 2 and an **empty** right half. The left half is then the same two-slip chain we started with, and the function calls itself on it again, and again, forever. The split must make **both halves smaller** than the chain, and starting `fast` ahead guarantees that for every chain of two or more slips.

**The merge.** Behind the dummy `0`, keep a `tail`. While both chains have slips, take the front with the smaller room number. On a **tie, take from the left chain**: the left half holds slips that were earlier on the wire, so this keeps the sort stable. When one chain runs out, hang the whole rest of the other after `tail` in one step.

```python
def merge(val, nxt, a, b):
    tail = 0
    while a != 0 and b != 0:
        if val[b] < val[a]:
            nxt[tail] = b
            tail = b
            b = nxt[b]
        else:
            nxt[tail] = a
            tail = a
            a = nxt[a]
    nxt[tail] = a if a != 0 else b
    return nxt[0]
```

And the whole sort:

```python
def sort_list(val, nxt, head):
    if head == 0 or nxt[head] == 0:
        return head
    slow = head
    fast = nxt[head]
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    right = nxt[slow]
    nxt[slow] = 0
    left = sort_list(val, nxt, head)
    right = sort_list(val, nxt, right)
    merged = merge(val, nxt, left, right)
    return merged
```

Let's run sample 1 by hand. `val[1..4] = 305 112 305 112` and the chain is `1 → 2 → 3 → 4`. Here is the recursion tree; each box is one call, with the chain it gets and the chain it returns.

```text
                    sort(1 2 3 4) -> 2 4 1 3
                   /                        \
        sort(1 2) -> 2 1              sort(3 4) -> 4 3
         /        \                    /        \
   sort(1) -> 1  sort(2) -> 2    sort(3) -> 3  sort(4) -> 4
```

The calls go **down** the tree to the leaves, which are base cases, and the merges come back **up**. Here are the frames in the order they happen:

```text
frame                 what happens
sort(1)  [1 2 3 4]    slow = 2, cut: left 1 2, right 3 4
  sort(1)  [1 2]      slow = 1, cut: left 1, right 2
    sort(1)  [1]      base case: returns 1
    sort(2)  [2]      base case: returns 2
  merge(1, 2)         112 < 305: take 2, then the rest 1: returns 2 (2 -> 1)
  sort(3)  [3 4]      slow = 3, cut: left 3, right 4
    sort(3)  [3]      base case: returns 3
    sort(4)  [4]      base case: returns 4
  merge(3, 4)         112 < 305: take 4, then the rest 3: returns 4 (4 -> 3)
merge(2, 4)           see the table below: returns 2 (2 -> 4 -> 1 -> 3)
```

The last merge is where stability shows:

```text
a (room)   b (room)   rule              take  tail
2 (112)    4 (112)    tie: take a       2     2
1 (305)    4 (112)    112 < 305         4     4
1 (305)    3 (305)    tie: take a       1     1
0          3          a ran out         rest 3 hung after 1
```

The walk from slip 2 is `2 → 4 → 1 → 3 → 0`, so we print `2 4 1 3`. Both ties went to the left chain, which held the earlier slip: slip 2 before slip 4, and slip 1 before slip 3. It matches.

The second wire has one slip, so `sort_list` returns `1` at once, and we print `1`.

Sample 2 has a bigger first wire, `214 108 214 301 108 214` on slips 1 to 6. Its tree has one more level, because each half of three splits unevenly, one and two:

```text
                      sort(1 2 3 4 5 6) -> 2 5 1 3 6 4
                     /                                \
          sort(1 2 3) -> 2 1 3                 sort(4 5 6) -> 5 6 4
          /          \                         /          \
   sort(1) -> 1   sort(2 3) -> 2 3      sort(4) -> 4   sort(5 6) -> 5 6
                   /      \                             /      \
                 2         3                           5        6
```

The chain of six splits three and three, and each three splits one and two. In `sort(2 3)` the rooms are `108` and `214`, already in order, so the merge takes 2 then hangs 3. In `sort(1 2 3)` the merge of `1` (room 214) with `2 3` takes 2 (108), then has a tie between slip 1 and slip 3 (both 214) and takes slip 1 from the left: `2 1 3`. On the right, `5 6 4`. The top merge takes 2 and 5 (both 108; slip 2 from the left first), then 1, 3 (from the left, 214) before 6 (from the right, 214), then 4 (301). We print `2 5 1 3 6 4`.

> **Note:** Taking from the left on a tie is correct because of how we split: every slip in the left half was **before** every slip in the right half on the wire, and inside each half the sorted chains keep wire order among equal rooms (by the same rule, one level down). So "left first on a tie" always means "earlier on the wire first on a tie".

Why is the sort right? By **induction on the length**. A chain of 0 or 1 slips is returned as it is, and it is sorted and stable. For a longer chain, the split gives two chains, each **strictly shorter** (because `fast` starts ahead), so by induction each recursive call returns that half sorted and stable. The merge takes, at each step, the smallest front; since both chains are sorted, that front is the smallest slip left in either, so the merged chain is sorted. Ties go to the left, which keeps wire order as the note says. Every slip is linked exactly once in the merge (the loop links one per step, and the last line links the whole rest), so no slip is lost or repeated.

Is the dummy in slot `0` safe when the calls are nested? Yes, because a merge never runs while another merge is half done. Each call finishes both of its recursive calls **before** it starts its own merge, and a merge calls nothing. So at any moment at most one merge is using `nxt[0]`. When it returns `nxt[0]`, the value is copied into `merged`, and the next merge may overwrite slot `0` freely.

**Why `O(n log n)`?** Look at the tree by levels. At the top, one merge handles `n` slips. One level down, two merges handle `n / 2` each: `n` again. Each level splits and merges `n` slips in total, and each level halves the chains, so there are about `log2 n` levels (17 for `10^5`). The split walks cost the same per level as the merges, about `n / 2`. So the total is about `n log2 n` steps, about `1.7 · 10^6` for `10^5` slips.

Put numbers on the difference. For a wire of `10^5` slips, merge sort does about `17` levels of `10^5` links: under two million steps, a few milliseconds in C++ and well under a second in Python. Insertion sort on the same wire, sorted, walks `1 + 2 + … + 99999` steps, about five billion: seconds even in C++, minutes in Python. The gap is not a constant factor; it grows with `n`, which is why a test with one big wire is enough to tell the two apart.

Now some wrong turns worth seeing.

**Wrong turn 1: `<=` toward the right half.** Writing `if val[b] <= val[a]: take b` looks harmless, since equal room numbers are "the same". But it takes the **later** slip on every tie. On `305 112 305 112` the last merge then gives `4 2 3 1`, and on two slips `9 9` it prints `2 1`. A random test with big room numbers almost never has a tie, so this bug hides unless the tests have many equal rooms. **Lesson: in a stable merge, the strict `<` is the whole point; write which side wins a tie before you write the comparison.**

**Wrong turn 2: forgetting the rest.** The loop stops when one chain runs out, but the other chain still has slips. A merge that ends the result with `nxt[tail] = 0` loses them. On the sample the first merge `merge(1, 2)` takes slip 2, then stops with slip 1 still waiting, and slip 1 is gone. Slips keep disappearing level after level, and the whole first wire prints just `2`. **Lesson: every merge ends with "hang the rest"; it is one line, and it is the line that keeps every slip.**

**Wrong turn 3: a split that does not shrink.** With `fast = head`, a chain of two slips splits into itself and nothing, and the recursion never ends. In Java and C++ that is a stack overflow, a crash, not a wrong answer. **Lesson: check the split on the two-slip chain by hand; both halves must be non-empty.**

**Wrong turn 4: forgetting the cut.** If `nxt[slow] = 0` is missing, the "left half" still runs into the right half, the left call sees the whole chain again, and again the recursion never ends. **Lesson: a split is two things, finding the middle and cutting the link.**

**Wrong turn 5: insertion sort.** It is the brute force: stable, in place, short, and correct. On small tests it passes. On a sorted wire of `10^5` slips it takes billions of steps. **Lesson: on a list, any sort that searches for a place from the head is `O(n^2)`; merge sort is the sort that suits lists.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return `head` for 0 or 1 slips? Yes.
- Does `fast` start at `nxt[head]`, so that two slips split into one and one? Yes.
- Is the left half cut with `nxt[slow] = 0`? Yes.
- Do we keep the heads returned by both recursive calls? Yes.
- Does the merge take from the right only when `val[b] < val[a]`? Yes.
- Does the merge end with `nxt[tail] = a if a != 0 else b`? Yes.
- Is the recursion depth fine? It is about `log2 n`, under 20, in every language.

In C++ the merge is called `mergeChains`, not `merge`, because `std::merge` exists and `using namespace std` could pick it. In C and JavaScript it is `merge_chains` and `mergeChains` for the same reason of habit. In Python, recursion is slower than a loop, but here there are only about `2n` calls in total (every slip is a leaf once, and there are `n − 1` merges), so a wire of `10^5` slips sorts in a fraction of a second. The recursion depth is under 20, so no `sys.setrecursionlimit` is needed: the default limit of 1000 is far away.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: a frame for each base case on the way down, and one for each merge on the way back up.

[[visual:dhobi-dry-run]]

### What is the time complexity?

There are about `log2 n` levels of calls. On each level, the splits walk about `n / 2` slips and the merges link `n` slips. So the time complexity is `O(n log n)` per wire, and for the whole input at most about `10^5 · 17` steps. Reading and printing are `O(n)`. Insertion sort was `O(n^2)`.

### What is the space complexity?

No array of slips is made; only links change. The recursion keeps about `log2 n` frames on the stack, each with a few numbers: `O(log n)` extra space. That depth is tiny, so there is no stack trouble in any language, unlike recursive list reversal, whose depth is `n`.

### Interesting observations

- On a list, merge sort needs no extra array. On an array it needs `O(n)` extra memory for merging. That is why it is the usual choice for sorting linked lists.
- Quick sort is awkward on a singly linked list (no walking backwards, a poor pivot on sorted input) and is not stable without extra care. Heap sort needs jumps to positions. Merge sort only walks forward, which is what a list is good at.
- The split uses the same slow and fast walk as the middle of a list, but with `fast` one slip ahead, so the left half gets the smaller share of an odd chain: three slips split one and two.
- A **bottom-up** merge sort avoids recursion: merge runs of 1, then of 2, then of 4, walking the chain each time. It uses `O(1)` extra space, at the price of fiddlier code.
- On a wire that is already sorted, every merge takes the whole left chain first and then hangs the right chain in one step, so the merges are quick, but the splits still walk every level: merge sort does not get faster than `n log n` on sorted input, while insertion sort gets **slower**. Some library sorts (like the one Python uses) check for runs that are already sorted and do better; plain merge sort does not.
- Merge sort never compares two slips from the same half after they are sorted, so a tie can only be broken by the merge, and the merge breaks it to the left. That is the whole proof of stability.
- With real nodes the merge reads `if (b->v < a->v) { tail->next = b; b = b->next; } else { tail->next = a; a = a->next; } tail = tail->next;` and ends with `tail->next = a ? a : b;`.

A few words on bottom-up merge sort, since interviewers like to ask for it. First count the slips. Then, for `width = 1, 2, 4, …` while `width < n`: walk the chain from the dummy, cut off a run of `width` slips, cut off the next run of `width` slips, merge the two, hang the result after the tail of what is done, and repeat until the chain is used up. Each pass is `O(n)` and there are `log2 n` passes. The merge and the cut are the same as above; only the order of the work changes, from "top-down by recursion" to "bottom-up by loops".

### Common mistakes

- `<=` in favour of the right half, which breaks stability.
- Not hanging the rest of a chain after the merge loop.
- Starting `fast` at `head`, so two slips never split.
- Forgetting the cut `nxt[slow] = 0`.
- Ignoring the heads returned by the recursive calls (the old head is usually not the first slip after sorting).
- Copying the room numbers into an array, sorting it, and writing them back: that sorts the values, not the slips, and loses which slip had which room.
- Naming the C++ merge `merge`, which can clash with `std::merge`.
- Testing only with big random room numbers, where ties almost never happen, so an unstable merge looks correct.

### Testing against the brute force

The stable `sorted` checker is the natural partner. Use many short wires with **tiny room ranges** (rooms `0` to `3`), because the unstable merge only shows on ties, and one or two wires where every slip has the same room. Add sorted, reversed and random wires. For speed, one wire of `10^5` slips, sorted, makes insertion sort run out of time, and one of `10^5` equal rooms does too.

### Edge cases our tests check

One slip; two equal slips; two slips that swap; the smallest and largest room numbers with ties; five slips in one room; sorted and reversed wires of six; two alternating rooms; ties across both halves; one, two and three equal slips in one input; `10^4` short wires with rooms `0` to `3`; and wires of `10^5` slips that are sorted, reversed, all equal, random, and full of ties.

### Interview follow-ups

- "Sort without recursion." Bottom-up merge sort: merge runs of length 1, 2, 4, … in passes over the chain, using the same merge.
- "Sort in descending order, still stable." Take from the right only when `val[b] > val[a]`; ties still go left.
- "Merge `k` sorted lists." Merge them in pairs, round after round, like the levels of the tree: `O(N log k)` for `N` slips in total.
- "Sort by room, and inside a room by bag weight." Compare the pair (room, weight) in the merge, or, because the sort is stable, sort by weight first and then by room: the second stable sort keeps the weight order inside each room.
- "Remove duplicate rooms after sorting." In the sorted chain equal rooms are neighbours, so one pass that skips a slip whose room equals the previous one is enough.

**Reflection: a list cannot jump, but it can split and relink for free, so the sort that only walks forward, splits in half and merges by relinking, is the natural sort for lists, and a strict `<` in the merge is all it takes to keep it stable.**
