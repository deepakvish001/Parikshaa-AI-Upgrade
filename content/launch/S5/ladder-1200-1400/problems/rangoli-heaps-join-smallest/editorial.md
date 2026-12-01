## Problem

**Heaps of powder stand in a row. Every round, join the two neighbouring heaps with the smallest total (the leftmost such pair on ties) into one heap in their place; the round costs the new weight. Print the total cost until one heap is left. Write it as `joinCost(w)`.**

```text
Input        Output
5            32
3 1 4 1 5
```

`3 1 4 1 5` → `4 4 1 5` (cost 4) → `4 5 5` (cost 5) → `9 5` (cost 9) → `14` (cost 14). Total `4 + 5 + 9 + 14 = 32`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask "are only neighbours joined?" (yes: this is not "join any two smallest"), "what decides ties?" (the leftmost pair) and "how big can the total get?" (beyond 32 bits).

Let's break the statement into its **key parts**:

- The heaps form a **row**; only **neighbours** can be joined.
- Each round picks the neighbouring pair with the **smallest total**, the **leftmost** on ties.
- The new heap takes the **place** of the two, so the row gets shorter by one and the order stays.
- The **cost** of a round is the new heap's weight; we print the **sum** of all costs.
- `n` is up to **100000**, weights up to `10^6`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long joinCost(vector<long long> val) {
    // returns the total cost of joining the row, round by round, into one heap
}
```

We don't know the inside yet. But the statement is a process to simulate exactly, so the job is to simulate it fast: there are `n − 1` rounds, and each round must be much cheaper than looking at the whole row.

### Questions about the input

- Can `n` be 1? **Yes.** No round happens; the answer is 0.
- Can weights repeat? **Yes**, and then ties between pairs are common.
- Is the row sorted? **No.**
- Are the weights positive? **Yes**, at least 1 gram, so every join makes a strictly heavier heap and every sum is at least 2.

### Questions about the rounds

- How many rounds? Exactly `n − 1`: each one turns two heaps into one.
- After a join, which pairs change? The pair of the new heap with its **left** neighbour, and with its **right** neighbour. All other pairs stay as they were.
- Which pairs disappear? The two pairs that used the joined heaps from the outside (left neighbour with the left heap, right heap with the right neighbour) are replaced by the two new pairs; the joined pair itself is gone.
- Does a join ever change a pair further away? **No.** A heap two places to the left still has the same right neighbour with the same weight, so its pair is untouched. Every join is a local change.

### Questions about ties

- Can two pairs have the same total? **Yes**, often, for example `2 2 2`.
- Which one is joined then? The **leftmost**: the one whose left heap is furthest to the left in the current row.
- Does the tie rule change the answer? It can: a different choice changes which heaps exist in the next round. The rule makes the process, and so the answer, unique.

### Questions about the output

- How big can one heap be? All 100000 heaps of `10^6` grams together: `10^11`. That already passes `2^31`.
- How big is the total? Each heap's weight is counted once per round it takes part in; the total stays below about `10^16`, safe in 64 bits, never in 32.

> **Note:** This is **not** the classic "join the two lightest heaps anywhere" problem (which a single heap of weights solves, and which gives the cheapest possible total). Here only neighbours can be joined, and the rule says exactly which pair, so there is nothing to optimise: the answer is fixed by the rule. The work is to follow the rule quickly.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5 9   ->   one round: 14
```

**Why this example?** The smallest case with a round. It shows that the cost of the last round is always the total weight of everything.

```text
2 2 2 2   ->   (2 2) 2 2 = 4 2 2;  4 (2 2) = 4 4;  8   ->   4 + 4 + 8 = 16
```

**Why this example?** Ties. In the first round all three pairs total 4, and the leftmost one goes. In the second round, `4 + 2 = 6` and `2 + 2 = 4`, so the pair on the right goes, even though the first heap is the "oldest".

```text
10 1 1 10   ->   10 (1 1) 10 = 10 2 10;  (10 2) 10 = 12 10;  22   ->   2 + 12 + 22 = 36
```

**Why this example?** After `1 1` is joined, the old pairs `10 + 1 = 11` and `1 + 10 = 11` are **out of date**: the heap of 1 next to each 10 no longer exists. The new pairs are `10 + 2 = 12` and `2 + 10 = 12`. A solution that keeps the old sums would join the wrong pair at the wrong price.

We will use the first sample, `3 1 4 1 5`, for the hand run: it has several out-of-date pairs and joins at both ends of the row. It is also small enough to write every entry of the priority queue on paper, which is the best way to see lazy deletion at work.

Some observations:

- Each round needs "the smallest of many candidates", and the candidates change a little after each round (two leave, two come). That is the job of a **min-heap** (priority queue).
- Each round also **removes a heap from the middle** of the row and needs its new left and right neighbours. In an array, removing from the middle costs `O(n)`; in a **doubly linked list** it costs `O(1)`.
- Instead of deleting out-of-date pairs from the priority queue (hard to do), we leave them there and **skip** them when they come out. That is **lazy deletion**.

### Which tool and why

The statement asks for "the smallest pair right now", again and again, while the set of pairs changes: from the clue map, **a heap**. It also says "neighbours" and "in their place": the row changes in the middle, and we need each heap's neighbours: **a linked list**. The two tools work together: the list says who is next to whom, and the heap says which pair is lightest. The glue is lazy deletion: an entry in the heap is a claim "these two are neighbours with this total", and we check the claim against the list before we act on it.

Why not delete the out-of-date entries from the priority queue directly? A binary heap can remove its top quickly, but removing an entry from the middle needs to know where that entry is, and the standard libraries (C++ `priority_queue`, Java `PriorityQueue` in `O(n)`, Python `heapq`) do not support it well. A balanced tree (C++ `set`, Java `TreeSet`) does support it, and it is a correct alternative: keep the current pairs in a set ordered by `(sum, left)`, erase the two old pairs and insert the two new ones at each join. Lazy deletion gets the same result with a plain heap and three comparisons, which is why it is the usual choice.

### Brute force

Simulate with a plain list: every round, scan all neighbour pairs for the smallest total, replace the two heaps by one, repeat.

```python
while len(a) > 1:
    best = index of the first pair with the smallest a[i] + a[i + 1]
    s = a[best] + a[best + 1]
    total += s
    a[best:best + 2] = [s]
```

It follows the rule exactly, and it is our `brute.py`. But each round scans up to `n` pairs and deleting from the middle of a list moves up to `n` elements. With `n − 1` rounds that is about `n² / 2 = 5 · 10^9` steps for 100000 heaps: far too slow.

### Optimal

**The row** is a doubly linked list over indexes: `prv[i]` and `nxt[i]` (−1 at the ends), and `alive[i]`. When heaps `l` and `r = nxt[l]` are joined, the new heap keeps the **left** index `l`: `val[l] = val[l] + val[r]`, `alive[r] = false`, and `r` is unlinked. Because the new heap keeps the left index, the indexes of the alive heaps are still in row order.

**The candidates** are in a min-heap of entries `(sum, left, right)`. Ties in `sum` are broken by `left`, the smaller index first: that is exactly "the leftmost pair", because indexes are in row order.

Each round:

1. Pop the smallest entry `(s, l, r)`.
2. **Check it.** It is valid only if both heaps are alive, `nxt[l] == r` (still neighbours), and `val[l] + val[r] == s` (neither weight has changed since the entry was pushed). If not, skip it and pop again.
3. **Join**: `val[l] = s`, `alive[r] = false`, `nxt[l] = nxt[r]`, and if there is a heap after `r`, its `prv` becomes `l`. Add `s` to the total.
4. **Push the two new pairs**: `(val[prv[l]] + s, prv[l], l)` if `l` has a left neighbour, and `(s + val[nxt[l]], l, nxt[l])` if it has a right one.

```python
while joins < n - 1:
    s, l, r = heappop(heap)
    if not alive[l] or not alive[r] or nxt[l] != r or val[l] + val[r] != s:
        continue
    val[l] = s
    alive[r] = False
    nxt[l] = nxt[r]
    if nxt[r] != -1:
        prv[nxt[r]] = l
    total += s
    joins += 1
    if prv[l] != -1:
        heappush(heap, (val[prv[l]] + s, prv[l], l))
    if nxt[l] != -1:
        heappush(heap, (s + val[nxt[l]], l, nxt[l]))
```

Let's run it by hand on the first sample, `3 1 4 1 5` at indexes `0 1 2 3 4`. The starting entries are `(4, 0, 1)`, `(5, 1, 2)`, `(5, 2, 3)`, `(6, 3, 4)`.

```text
pop (4, 0, 1): valid. join 0 and 1: row 4 _ 4 1 5 (index 1 gone). total 4.
               push (4 + 4 = 8, 0, 2). (0 has no left neighbour.)
pop (5, 1, 2): index 1 is dead: stale, skip.
pop (5, 2, 3): valid. join 2 and 3: row 4 _ 5 _ 5. total 9.
               push (4 + 5 = 9, 0, 2) and (5 + 5 = 10, 2, 4).
pop (6, 3, 4): index 3 is dead: stale, skip.
pop (8, 0, 2): 0 and 2 are alive neighbours, but 4 + 5 = 9 != 8: stale, skip.
pop (9, 0, 2): valid. join 0 and 2: row 9 _ _ _ 5. total 18.
               push (9 + 5 = 14, 0, 4).
pop (10, 2, 4): index 2 is dead: stale, skip.
pop (14, 0, 4): valid. join: row 14. total 32. Four joins: done.
```

The answer is 32. Four of the eight entries were stale, and each was recognised by one of the three checks: a dead heap (three times) and a changed weight (once, the `(8, 0, 2)` entry, which was right when it was pushed, until heap 2 grew).

The second sample, `2 2 2 2` at indexes `0..3`, starts with `(4, 0, 1)`, `(4, 1, 2)`, `(4, 2, 3)`. The tie goes to `(4, 0, 1)` because `0 < 1 < 2`: row `4 _ 2 2`, push `(6, 0, 2)`. Then `(4, 1, 2)` is stale (1 is dead), and `(4, 2, 3)` is valid: row `4 _ 2+2 _` = `4 4`, push `(8, 0, 2)`. Then `(6, 0, 2)` is stale (the sum is now 8), and `(8, 0, 2)` finishes: `4 + 4 + 8 = 16`.

Here is what the two arrays look like on the first sample after the second join, when the row is `4 _ 5 _ 5` (indexes 1 and 3 are gone):

```text
index:   0    1    2    3    4
val:     4    1    5    1    5      (val of dead heaps no longer matters)
alive:   T    F    T    F    T
nxt:     2    2    4    4   -1      (only alive heaps' links are used)
prv:    -1    0    0    2    2
```

Walking `nxt` from index 0 gives `0 → 2 → 4 → end`: the row `4 5 5`. The dead indexes keep their old links, but nothing ever follows them, because every walk starts at an alive heap and `nxt` of an alive heap always points to an alive heap.

And the stale-pair example `10 1 1 10`, indexes `0..3`, entries `(11, 0, 1)`, `(2, 1, 2)`, `(11, 2, 3)`:

```text
pop (2, 1, 2):  valid. join: row 10 2 _ 10. total 2. push (12, 0, 1), (12, 1, 3).
pop (11, 0, 1): alive, neighbours, but 10 + 2 = 12 != 11: stale.
pop (11, 2, 3): index 2 is dead: stale.
pop (12, 0, 1): valid (tie with (12, 1, 3), smaller left index wins). row 12 _ _ 10. total 14.
                push (22, 0, 3).
pop (12, 1, 3): index 1 is dead: stale.
pop (22, 0, 3): valid. total 36.
```

Both old entries with sum 11 were correct when they were pushed, and both became wrong after the first join, in two different ways.

> **Note:** All three checks are needed. "Both alive" catches pairs where one heap was swallowed. "`nxt[l] == r`" catches a pair whose heaps are both alive but no longer next to each other (it cannot happen with this exact rule, since a heap only ever absorbs its right neighbour, but the check is cheap and makes the code safe for variants). "The sum still matches" catches a pair whose right heap has grown by absorbing **its** right neighbour, the case of `(8, 0, 2)` above.

### Why lazy deletion is correct

Two facts make it work: every current pair is in the queue with its current sum, and nothing else can pass the checks.

At every moment, every **current** neighbour pair has a valid entry in the priority queue: the starting pairs are pushed at the beginning, and every pair created by a join is pushed right after the join. A pair changes only when one of its two heaps takes part in a join, and then the join pushes the new version. So the smallest **valid** entry is exactly the lightest current pair, with the leftmost one first on ties. Why is "smaller left index" the same as "leftmost"? Because a join keeps the left index and removes the right one, the alive indexes always appear in the row in increasing order. So among pairs with the same sum, the one whose left heap has the smallest index is the one furthest to the left. Stale entries can come out before it (they are skipped), but they can never be acted on, because the three checks reject every entry that does not describe a current pair with its current sum.

### How many entries are there?

`n − 1` at the start, and at most two per join, so at most `n − 1 + 2(n − 1) < 3n` entries in all. Every entry is pushed once and popped at most once, each in `O(log n)`. So the whole simulation is `O(n log n)`, even though some rounds pop several stale entries before a valid one: the stale pops are paid for by the pushes that created them. On our random tests with 100000 heaps, the queue sees about `3 · 10^5` entries, and about two thirds of the pops (some `2 · 10^5` of them) are stale. That is a constant factor, not a change in the growth. In Python the whole run on 100000 heaps takes well under a second: `heapq` is written in C, and each round is a handful of list reads and writes.

A wrong turn worth seeing: skip the checks and trust the queue. On the first sample, after the first join the entry `(5, 1, 2)` comes out next, and the code joins heap 1 (already gone) with heap 2, at cost 5. From there the row and the costs are nonsense. **Lesson: with lazy deletion, the check when you pop is not optional; it is the deletion.**

A second wrong turn: after a join, push only the pair with the **right** neighbour, because "the left side was already in the heap". It was, with the **old** sum. On `10 1 1 10`, after `1 1` becomes 2, the left pair `10 + 2 = 12` is never pushed; the only entry for those two heaps is the stale `(11, 0, 1)`, which the checks reject. The left pair is lost, and the joins come out in the wrong order (or not at all). **Lesson: a join changes the pairs on both sides; push both.**

A third wrong turn is the type. One heap of all the powder weighs up to `10^11` grams; an `int` overflows long before that. **Lesson: the weights fit in `int`, their sums do not.** In Java the comparator must then compare `long` values too: `Long.compare(a[0], b[0])`, never `(int)(a[0] − b[0])`, which can overflow and give a wrong order.

A fourth wrong turn is "use an array and `erase` the joined element". Finding the lightest pair with a heap is fast, but erasing from the middle of an array (`vector::erase`, `list.pop(i)`) moves every later element: `O(n)` per round, `O(n²)` in total. **Lesson: when the structure shrinks in the middle, a linked list (here: two index arrays) is what keeps each removal `O(1)`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the joined heap keep the **left** index, so ties by index mean "leftmost"? Yes.
- Is the queue a **min**-heap? C++ `greater<>`, Java's default `PriorityQueue` with a comparator, Python's `heapq`. Yes.
- Are entries checked on pop: alive, alive, `nxt[l] == r`, sum matches? Yes.
- After a join, are both new pairs pushed, when the neighbours exist? Yes.
- Are weights, sums and the total **64-bit**? Yes.
- Does `n = 1` print 0 without touching the empty queue? Yes: the loop runs `n − 1 = 0` times.
- Does the loop count **valid** joins, not pops? Yes: it stops after exactly `n − 1` joins, however many stale entries were skipped on the way.

[[code-tabs]]

Language notes:

- **C++:** `priority_queue<tuple<long long, int, int>, vector<...>, greater<>>` is a min-heap; tuples compare by sum first, then by `left`. Structured bindings (`auto [s, l, r]`) read the entry.
- **Java:** a `PriorityQueue<long[]>` with a comparator on `[0]` then `[1]`. Each entry is a small array; for about `3 · 10^5` entries that is fine.
- **C** and **JavaScript** have no built-in priority queue; both carry a small binary heap with `push` and `pop`, comparing `(sum, left)`.
- **Python:** `heapq` on tuples `(s, l, r)`; tuple comparison gives the tie rule for free.
- The linked list is just two integer arrays, `prv` and `nxt`: no node objects, no pointers to manage.
- **C** sizes its heap array as `3n + 2` entries up front: `n − 1` starting entries plus at most two per join. Counting the maximum before allocating is the C habit that avoids `realloc` in the hot loop.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame either skips a stale entry or joins two heaps and adds the cost.

[[visual:rangoli-heaps-dry-run]]

### What is the time complexity?

Fewer than `3n` entries go through the queue, each pushed once and popped at most once in `O(log n)`. The list operations are `O(1)` per join. So the time complexity is `O(n log n)`: a few million basic steps for 100000 heaps.

### What is the space complexity?

The arrays `val`, `prv`, `nxt`, `alive` and the queue of fewer than `3n` entries: `O(n)`.

### Interesting observations

- The last round always costs the total weight of all the powder, and the first round always costs the lightest neighbouring pair of the original row.
- A rough size check for a random row: the joins build something like a balanced tree over the row, so each gram is carried about `log2 n ≈ 17` times. With 100000 heaps of about `5 · 10^5` grams each, the total is near `5 · 10^10 · 17 ≈ 8.5 · 10^11`. Our first random large test prints `841531018292`, right on that estimate.
- The total cost equals the sum, over all heaps, of `w[i]` times the number of rounds that heap's powder takes part in. Light heaps tend to be joined early and carried many times; that is why the total is usually several times the total weight.
- With all weights equal, the joins come in "levels": first pairs from the left, then pairs of pairs, and so on, much like the merges of merge sort.
- The same structure (linked list + heap + lazy deletion) solves many "repeatedly remove the best element and fix its neighbours" problems: removing the smallest element and adding it to its neighbours, greedy text compression, or simplifying a polyline by removing the least important point.

### Common mistakes

- No stale check.
- Pushing only one of the two new pairs.
- A max-heap by accident. Then the heaviest pair is joined first.
- `int` sums and totals.
- Breaking ties by the right index, or by insertion time, instead of by the left index.
- Erasing from the middle of an array instead of unlinking.
- Checking only "both alive" and forgetting the sum check: an entry whose right heap has grown passes as valid, with a sum that is too small.

### A quick stress test

Generate random rows of 1 to 15 heaps with weights from tiny ranges (1 to 3, so ties are everywhere, and 1 to 10) and compare with `brute.py`, which follows the rule literally with a list. Include all-equal rows, rising and falling rows, and "valleys" (heavy at both ends, light in the middle), where joins start in the middle and spread outwards.

### How the tests catch each wrong solution

- **No stale check:** both samples, the "stale pair" edge test, and every large test.
- **Only the right pair pushed:** both samples and nearly every test with more than three heaps.
- **`int` sums:** the large tests with heavy heaps, where a joined heap passes `2^31`.
- **Rescanning the row:** correct, but about `5 · 10^9` steps on the 100000-heap tests.

### Edge cases our tests check

One heap; two heaps; a light heap between two heavy ones; rising and falling rows; alternating heavy and light heaps; all equal (ties everywhere); the `10 1 1 10` stale-pair case; 100000 heaps of near-maximum weight; 100000 heaps of weight 1; rows with only three distinct weights; and valley-shaped rows.

### Interview follow-ups

- "Print the weight of the heap formed in every round." Output `s` at each valid pop. For the first sample that prints `4 5 9 14`.
- "Join the heaviest neighbouring pair instead." Use a max-heap (or negate the sums); the checks stay the same.
- "The row is a circle: the last heap is next to the first." Link `nxt[n − 1] = 0` and `prv[0] = n − 1`, push the pair `(n − 1, 0)` too, and stop when one heap is left; the tie rule needs a clear definition of "leftmost" on a circle.
- "Find the cheapest possible order of neighbour joins." That is a different, much harder problem (the interval DP for merging stones); this greedy rule does not give the minimum in general.
- "Each heap also has a colour, and two heaps can only be joined if their colours match." Push only the pairs that are allowed; the checks stay the same, and the process may end with several heaps, so the loop must stop when the queue runs empty.
- "Answer for every prefix of the row." Run the simulation separately per prefix, or think about which joins of a longer row also happen in a shorter one; this is a hard follow-up.

**Reflection: a simulation that repeatedly takes the best candidate and changes a few neighbours needs two structures that talk to each other: a linked list for "who is next to whom" and a heap for "which is best". Lazy deletion lets the heap stay simple; the price is a check on every pop.**
