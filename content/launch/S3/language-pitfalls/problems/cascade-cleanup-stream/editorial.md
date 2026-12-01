## Problem

**Records form a forest, each one under an earlier record or at the top. Process `m` orders: close a record with everything under it and print how many closed, print the number of open records, or print the number of open children of a record.**

```
Input:
6 7
0 1 1 2 2 0
3 1
1 2
3 1
2
1 1
1 4
2

Output:
2
3
1
3
2
0
1
```

Record 1 has the subtasks 2 and 3, record 2 has 4 and 5, and record 6 stands alone. At first record 1 has 2 open subtasks. Closing 2 also closes 4 and 5, so 3 records close. Now record 1 has 1 open subtask, and 3 records are open: 1, 3 and 6. Closing 1 closes 1 and 3. Record 4 is already closed, so the order `1 4` closes nothing. In the end only record 6 is open.

The algorithm is a walk over a subtree. This problem is in this chapter for the way that walk is usually written. The first version that comes to mind removes records from a set while a loop is still walking that same set. In Java it crashes with `ConcurrentModificationException`. In C++ it reads freed memory. Its cousin with a `vector` silently skips elements. And the recursive walk can run out of stack on a long chain. We will meet each trap, see exactly how it fails, and write the safe form in C++ and Java.

## Understand The Problem

Let's not jump to code. First let's be sure what is asked.

Break the statement into parts:

- **The records form a forest.** Every record has at most 1 parent, and the parent always has a smaller id. So there are no cycles, and a parent is read before its children.
- **Closing is a cascade.** `1 v` closes `v`, its children, their children, and so on: the whole subtree of `v`. We print how many records this order closed.
- **Closed means closed.** If `v` is already closed, `1 v` closes nothing and prints 0.
- **Order 2 counts all open records. Order 3 counts only the direct children of `v` that are open,** not grandchildren. For a closed `v` it is 0, because its children closed with it.

The shape of the solution, before we know it:

```
read the parents -> for each order: close a subtree, or read a count -> print all answers at once
```

> **Note:** "A parent always has a smaller id" is a gift. It guarantees a forest with no cycles, and it means the subtree of `v` holds only ids larger than `v`. The brute force below uses that fact.

### Questions about the input

- How many records and orders? **Up to 10^5 each.** So O(n) work per order, about 10^10 steps, is too slow. We need about O(log n) per order on average.
- How deep can the forest be? **As deep as `n`.** The parents `0 1 2 3 ...` make 1 long chain of 10^5 records. A walk that goes 1 level deeper per record goes 10^5 levels deep.
- How wide can it be? **As wide as `n`.** The parents `0 1 1 1 ...` hang every record under record 1.
- How big is an answer? **At most `n`,** so an `int` is enough.

### Questions about the output

- How many lines? **Exactly `m`,** 1 per order, a 0 included.
- Is it unique? **Yes.** Each answer depends only on the orders before it.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at small cases by hand and see what happens.

**Example 1:** the sample above, with the answers 2, 3, 1, 3, 2, 0 and 1.

**Why this example?** It has every order type. It closes a record in the middle of the tree, so we see that the cascade goes down and never up: record 1 stays open. It closes a record that is already closed. And its record 2 has 2 open children when it is closed, which is exactly the case where the natural Java code crashes, as we will see.

**Example 2:**

```
7 7
0 1 1 1 1 2 6
1 3
1 4
3 1
1 1
2
3 1
1 7
```

The answers are 1, 1, 2, 5, 0, 0 and 0.

**Why this example?** Record 1 has 4 children, 2, 3, 4 and 5, in this order. We close 3 and then 4, 2 neighbours in that list. A program that cleans the list of 1 with an `erase` and then still moves to the next index skips the element that slid into place, and it reports 3 open children instead of 2.

**Example 3:** a chain, the parents `0 1 2 ... 99999`, and the order `1 1`.

The answer is 100000: the whole chain closes.

**Why this example?** A recursive close calls itself once per level, so here it goes 10^5 calls deep. Whether that survives depends on the language and the stack size, not on the algorithm. Python stops at about 1000 levels.

**Example 4:** a star, all 10^5 records under record 1, closed 1 by 1, with a count after each close.

**Why this example?** Every close is small, 1 record each, but there are many orders. A solution that recounts by looking at all records after each order does 10^5 · 10^5 = 10^10 steps.

What do we notice?

- **Each record closes at most once in the whole run.** A cascade may be big, but the records it closes never come back. So the total size of all cascades is at most `n`.
- **The counts change only when records close.** If we update them at that moment, a count query costs O(1).
- **To close a subtree we need the children of each record,** and we must forget the closed ones, so that order 3 sees only open children.

But first let's build a slow solution that we fully trust.

### Brute force

Keep only 1 flag per record: open or closed.

```
close v:
    if v is closed: answer 0
    mark v closed, removed = 1
    for i = v + 1 .. n:
        if i is open and its parent is closed: mark i closed, removed += 1
    answer removed
count open:        look at all n records
count children v:  look at all records whose parent is v
```

Why is it correct? A record must close exactly when some ancestor of it is closed. Parents have smaller ids, so when the sweep reaches `i`, its parent has already been decided. If the parent is closed, `i` closes too, and its own children, with larger ids, see that later in the same sweep. The counts look at every record, so they are right by definition.

How fast is it? Each order costs O(n). With `n = 5 · 10^4` and `m = 10^5` that is 5 · 10^9 steps. Our C++ version ran 4.3 seconds on such a test, against a limit of 1 second. We keep it, written in Python, as a checker for the small tests.

### Optimal

Keep, for every record `u`, a set `kids[u]` of its **open** children, and a counter `aliveCount` of open records. Build the sets once from the parents.

Then:

- **Order 2** prints `aliveCount`.
- **Order 3 v** prints the size of `kids[v]`.
- **Order 1 v**, if `v` is open:
  1. remove `v` from `kids[par[v]]`, so its parent no longer counts it;
  2. put `v` on a stack;
  3. while the stack is not empty: pop `u`, mark it closed, add 1 to `removed`, push every child in `kids[u]`, and then clear `kids[u]`;
  4. subtract `removed` from `aliveCount`, and print it.

Let's run the order `1 2` of Example 1. The sets are `kids[1] = {2, 3}` and `kids[2] = {4, 5}`.

| step | stack before | pop | pushed | `removed` |
|---|---|---|---|---|
| start | | | 2 | 0 |
| 1 | 2 | 2 | 5, 4 | 1 |
| 2 | 5, 4 | 4 | none | 2 |
| 3 | 5 | 5 | none | 3 |

The top of the stack is on the right. We push the larger child first, so the smaller one closes first. The order inside a cascade does not change the answer.

Before the walk, 2 was removed from `kids[1]`, which is now `{3}`. So the next order, `3 1`, prints 1. The counter drops from 6 to 3, and the order `2` prints 3.

**Why is it correct?** We keep 1 promise: for every open record `u`, `kids[u]` holds exactly its open children. It is true at the start. When we close `v`, its parent is open, because if the parent were closed, `v` would have closed with it. So step 1 keeps the parent's set right. Inside the subtree every record closes, so the sets we clear belong to closed records, and nobody asks about them again: order 3 on a closed record finds an empty set and prints 0, as it should. And the walk reaches exactly the open records below `v`, because the open children of each record are in its set.

**How fast is it?** Each record is pushed once, popped once and closed once, and its set is cleared once. Building the sets and removing each closed record from its parent's set costs O(log n) per record with an ordered set. So all cascades together cost O(n log n), however the orders are spread, and each count costs O(1). The total is O((n + m) log n).

> **Note:** This is amortised analysis. A single order `1 1` can close 10^5 records, which looks expensive. But it can happen only once, because those records never reopen. The sum over all orders is what matters.

Now the traps. Each one is a natural way to write step 3.

### Trap 1: removing from the set you are walking

The first version most of us write is recursive, and it looks clean:

```java
static int close(int v) {
    alive[v] = false;
    int removed = 1;
    for (int c : kids[v]) removed += close(c);
    if (par[v] != 0) kids[par[v]].remove(v);
    return removed;
}
```

"Close my children, then leave my parent's set." But look at who the parent is. When `close(v)` calls `close(c)`, the child `c` removes itself from `kids[v]`, the very set that the for-each loop in `close(v)` is walking.

**Java.** A for-each loop uses a hidden iterator. A `HashSet` is a `HashMap` inside, and its iterator is that map's `keySet` iterator. Every change to the set adds 1 to a counter called `modCount`. The iterator remembers the value it started with, and its `next()` checks it. So after `c` removes itself, the loop's next step throws:

```text
Exception in thread "main" java.util.ConcurrentModificationException
	at java.base/java.util.HashMap$HashIterator.nextNode(HashMap.java:1605)
	at java.base/java.util.HashMap$KeyIterator.next(HashMap.java:1628)
```

In Example 1 this happens at once: record 2 has the children 4 and 5, so after 4 removes itself, the loop asks for 5 and crashes. Worse, when the removed child is the last one in the set, `hasNext()` says false and the loop just ends. So a record with 1 open child works, and small tests pass.

**C++.** A range-for over a `set` holds an iterator to the current node. `kids[v].erase(c)` frees that node. The loop's `++it` then follows pointers inside freed memory. That is undefined behaviour: it may work, skip elements, loop forever or crash, and it can change with the compiler or the input. Never rely on it.

**The safe forms.** There are 3, and all are worth knowing:

- **Collect, then erase.** This is what our solution does. Copy the children onto the stack first, and then empty the set in 1 call with `clear()`. No set is changed while a loop walks it.
- **Erase through the iterator.** In C++, `erase` returns an iterator to the next element, so write `it = s.erase(it);` and do not also do `++it` in that step. In Java, use an explicit `Iterator` and call `it.remove()`, which updates the iterator's own copy of `modCount`.
- **Let the library loop.** Java has `s.removeIf(c -> !alive[c])`, and `map.entrySet().removeIf(...)` for maps. C++20 has `std::erase_if(s, ...)`.

```cpp
for (auto it = s.begin(); it != s.end(); ) {
    if (!alive[*it]) it = s.erase(it);   // erase gives the next element
    else ++it;                           // move on only when nothing was erased
}
```

```java
Iterator<Integer> it = s.iterator();
while (it.hasNext())
    if (!alive[it.next()]) it.remove();  // the iterator knows about this change
// or, in 1 line: s.removeIf(c -> !alive[c]);
```

> **Note:** Python has the same rule. Changing the size of a `set` or a `dict` inside a `for` loop over it raises `RuntimeError: Set changed size during iteration`. Loop over a copy, `for c in list(s):`, or collect first and change after.

### Trap 2: `erase` in a `vector`, then `i++`

Another natural design keeps the children in a `vector`, and cleans out closed children lazily, just before answering order 3:

```cpp
for (size_t i = 0; i < k.size(); i++)
    if (!alive[k[i]]) k.erase(k.begin() + i);
```

There is no freed memory here, so the bug is quiet. After `erase`, every later element moves 1 place to the left. The element that was at `i + 1` is now at `i`. Then `i++` moves past it without checking it.

Run Example 2. The list of record 1 is `2 3 4 5`, and 3 and 4 are closed. At `i = 1` the loop erases 3, and the list becomes `2 4 5`. Then `i` becomes 2 and points at 5. Record 4 was never checked, so it stays, and the program prints 3 instead of 2.

This is the same bug as `it = v.erase(it); ++it;` with iterators, where the `++it` skips the next element. With iterators it is worse: if the erased element was the last one, `it` is already `end()`, and `++it` steps past the end, which is undefined behaviour. The fixes: move on only when you did not erase, or loop from the back, or use the erase-remove idiom:

```cpp
k.erase(remove_if(k.begin(), k.end(), [&](int c) { return !alive[c]; }), k.end());
```

### Trap 3: recursion on a chain

Suppose we fix trap 1 inside the recursion: call `close(c)` for every child, and only then clear `kids[v]`. Nothing is erased during a loop now. But on the chain of Example 3, `close(1)` calls `close(2)`, which calls `close(3)`, and so on, 10^5 calls deep. Each call keeps its own frame on the stack: the return address, saved registers and the loop's iterator.

What happens depends on where the code runs:

- **Python** stops at a recursion limit of about 1000 and raises `RecursionError`. A chain of 1500 records is enough.
- **C++** has no limit on depth, only on the stack size. On an 8 MB stack, as on our test machine, our recursive C++ version survived the chain of 10^5. With a 4 MB stack, the same program crashed with a segmentation fault. Many judges and machines give 1 MB or 8 MB, so the same code can pass on 1 site and fail on another.
- **Java** throws `StackOverflowError`. This judge starts Java with a 64 MB stack, which is enough for 10^5 here. A plain thread gets a much smaller default stack, often 512 KB to 1 MB.

The safe form is to never depend on it: keep your own stack, an `ArrayDeque` in Java or a `vector` in C++. It lives on the heap, and it can hold all 10^5 records easily.

> **Note:** A crash from a deep recursion does not always look like a crash. Some judges report a C++ program killed by a signal as a wrong answer or a runtime error, with no message at all. If a tree problem fails only on large tests, check the depth first.

### Trap 4: counting by looking at everything

It is tempting to skip the sets and the counter: for order 2, count the open flags; for order 3, look at every record and count those with parent `v` that are open. Each is correct. Each costs O(n). With 10^5 orders that is the brute force again, and it runs out of time on a star or a flat forest with many small closes.

A related C++ trap: if you store the children as `map<int, set<int>> kids`, then `kids[v].size()` for a record with no children **creates** an empty entry for `v`. The answer is still 0, but the map grows with every such question. Use `kids.find(v)` or `kids.count(v)` to look without inserting. Here we avoid it entirely with a `vector` of sets indexed by id.

### Testing the cleanup on your own machine

These bugs hide well. The `ConcurrentModificationException` needs a record with 2 open children. The skip needs 2 closed neighbours in 1 list, followed by a count on their parent. The deep recursion needs a long chain. A handful of hand-made tests rarely has all 3, so make them on purpose.

**Shape the tree, not only the numbers.** A random parent for each record gives a shallow, bushy tree. Also generate a chain (`p_i = i - 1`), a star (`p_i = 1`) and a flat forest, where half the records are at the top. The chain finds the recursion, the star finds the skip, and the flat forest gives many small closes for the timing.

**Compare against the brute force.** The sweep is slow but simple enough to trust. Run both on a few hundred small random inputs and stop at the first difference:

```
for i in $(seq 1 300); do
    python3 gen.py $i > in.txt
    ./main < in.txt > a.txt
    python3 brute.py < in.txt > b.txt
    cmp -s a.txt b.txt || { echo "differs on seed $i"; break; }
done
```

**Shrink the stack on purpose.** On Linux, `ulimit -s 1024` before running your C++ program gives it a 1 MB stack. If a chain of 10^5 crashes now, your code recurses, and some judge somewhere will crash too.

### The tempting wrong turns

**Wrong turn 1: the recursive close that leaves its parent's set.** It reads well, and it passes any test where no closed record has 2 open children.

**But this gives the wrong answer!** In Java it does not even give an answer: on Example 1 it throws `ConcurrentModificationException` and the program stops with a runtime error. In C++ the same code is undefined behaviour.

**Wrong turn 2: a `vector` of children, `erase` with `i++`.** Quiet and wrong: Example 2 prints 3 instead of 2.

**Wrong turn 3: a safe but recursive close.** Correct, and on this judge the C++ version even survives. In Python it crashes on a chain of 1500, and in any language it is at the mercy of the stack size.

**Wrong turn 4: recount after every order.** Correct and simple, O(n) per order: 4.3 seconds on our test with 10^5 orders.

**Wrong turn 5: forget to remove `v` from its parent's set.** The cascade itself is right, but order 3 on the parent still counts `v`. In Example 1, `3 1` after `1 2` would print 2 instead of 1.

## Writing The Solution

The plan is clear, so the code is short. Sanity checks first:

- Is `kids[u]` built once, from the parents, with only the children of `u`?
- Does `1 v` return 0 at once when `v` is already closed?
- Is `v` removed from its parent's set before the walk, and only `v`?
- In the walk, are the children copied onto the stack **before** `kids[u]` is cleared, and is nothing removed from a set inside a loop over it?
- Is the walk iterative, with no recursion?
- Is `aliveCount` lowered by `removed`, and are all answers printed once?

[[code-tabs]]

The C++ and Java code match line by line. C++ keeps a `vector<set<int>>` and a `vector<int>` as the stack, and pushes each set's children from the back with `rbegin()`, so the smallest child is closed first. Java keeps an array of `TreeSet<Integer>`, an `ArrayDeque<Integer>` as the stack, and reads numbers byte by byte from a `DataInputStream`. We fix the order inside a cascade only so that the 3 languages make the same dry run. Python uses `set` and a list as the stack. JavaScript uses `Set`. C has no ready set, so it keeps fixed linked lists of children and an open-children counter per record, which gives O(n + m) in all.

## Testing / Reflection

Let's run the Python reference on Example 1 and watch the stack during each close.

[[visual:cascade-close-dry-run]]

The first order, `3 1`, reads the size of the set of 1: 2. The order `1 2` pops 2 and pushes 4 and 5, then pops 4 and 5, which have no children: 3 closed, and 3 records are still open. The order `1 1` pops 1 and pushes only 3, because 2 already left the set of 1: 2 closed. The order `1 4` finds 4 closed and does nothing, and the last count is 1.

**Time complexity:** O((n + m) log n). Each record is inserted into 1 set, removed from it at most once, pushed and popped once. Each count is O(1). The brute force is O(n · m), up to 10^10.

**Space complexity:** O(n) for the sets, the flags and the stack.

Interesting observations:

- **"Each item dies once" turns a scary worst case into a small total.** Look for it whenever an order can delete many things at once.
- **Never change a container while a loop walks it.** Collect first and change after, or let the iterator do the change.
- **Recursion depth is a resource like time and memory.** On a tree that can be a chain, keep your own stack.
- **Keep counters up to date when things change,** instead of recounting when someone asks.

How we tested it:

- The brute force, which sweeps all records, checked every small test.
- Both samples have a closed record with 2 open children, which crashes the Java version that removes during a for-each.
- Neighbouring children closed 1 by 1, on stars and in the samples, catch the `erase` with `i++`.
- Chains of 1500 and 10^5 records, closed from the top, catch any recursion that Python or a small stack cannot hold.
- Flat forests and stars with 4 · 10^4 to 10^5 orders make the recounting solution run out of time.
- Closing a record twice, and counting the children of a closed record, check the 0 answers.

Common mistakes:

- Removing from a `HashSet`, `TreeSet` or `ArrayList` inside a for-each over it.
- `s.erase(*it)` or `s.erase(it)` inside a range-for in C++.
- `erase` followed by `i++` or `++it` in the same step.
- A recursive DFS on a tree that may be a chain.
- Not removing the closed record from its parent's set.
- Recounting all records for every query.
- `kids[v]` on a C++ `map` just to read a size.

Related problems in this chapter: `purge-while-scanning` (removing items from a list while walking it) and `lookup-without-insert` (reading a C++ `map` without creating entries).

Interview follow-ups:

- **What if order 3 asked for all open descendants, not only children?** Keep a subtree size per record. A close subtracts `removed` from every open ancestor of `v`, which is O(depth) per close. On a chain that is slow; an Euler tour with a Fenwick tree makes it O(log n).
- **What if closed records could reopen?** Then "each record dies once" fails, and a cascade can repeat. Store a closed mark only on the record that was closed by the order, and answer "is `u` open?" by checking its ancestors, or use an Euler tour with a range structure.
- **Do we need sets at all?** Not for this exact problem: a counter of open children per record and the fixed child lists are enough, which is what the C version does in O(n + m). The sets are the natural first design, and they are where the traps live. A follow-up that asks for the smallest open child needs the ordered set.
- **Why does Java not throw every time?** The check runs in `next()`. When the removed element was the last one, `hasNext()` already says false, so `next()` is never called. That is why the bug hides on small tests.

**Revision card:** a set of open children per record and 1 open counter; close `v` by removing it from its parent's set, then pop records from your own stack, push their children, and only then clear their sets; never remove from a set inside a for-each over it (`ConcurrentModificationException` in Java, a dangling iterator in C++), use `it = s.erase(it)`, `it.remove()`, `removeIf` or collect then erase; `erase` then `i++` skips an element; no recursion on a chain; each record closes once, so O((n + m) log n).

**Copy before you clear, walk with your own stack, and update the counts when records close: then a 10^5-deep cascade is just a short loop.**
