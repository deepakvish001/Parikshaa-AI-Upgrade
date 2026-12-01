## Problem

**A results board is a linked list sorted by time, fastest on top. Insert new runners one by one so the list stays sorted, with a tie going after the runners already there, and print the bib numbers from the top.**

```text
Input            Output
1                22 11 12 21 13 23
3 3
11 1250
12 1310
13 1400
21 1310
22 1200
23 1500
```

Runner 21 ties with 12 and goes after 12. Runner 22 is the fastest and becomes the head. Runner 23 is the slowest and goes at the end.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions decide the code: "where does a tie go?" (after the runners already there) and "can the board be empty?" (yes).

Let's break the statement into its **key parts**:

- The board is a **singly linked list** sorted by **time**, smallest first. The **head** is the top.
- New runners come **one at a time**, and each one is placed before the next comes.
- A new runner goes **before the first runner who is slower**, and after everybody who is faster **or equal**. This is important: equal times keep the order of arrival.
- The new runner can become the **head** (fastest so far) or the **last node** (slowest so far).
- We print **bib numbers**, not times.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int insertSorted(const vector<int>& tm, vector<int>& nxt, int head, int node) {
    // find the last runner whose time is <= tm[node]
    // link node right after that runner
    // return the head, which may now be node
}
```

We don't know every line yet. But we know that the new node is already made (its time is in `tm[node]`), that the function only changes links in `nxt`, and that it must return the head because the head can change.

### Questions about the input

- Can the board start empty? **Yes**, `n = 0`.
- Are the first `n` runners in order? **Yes**, the times never decrease.
- Can two runners have the same time? **Yes**, often.
- Can a new runner be faster than everybody? **Yes.** Slower than everybody? **Yes.**
- How many runners on one board? **Up to 2000.**

### Questions about the output

- Times or bibs? **Bibs.**
- Can a line be empty? **No.** Every board gets at least one new runner.
- Is the answer unique? **Yes.** The tie rule decides every place.

> **Note:** "Ties go after" is what makes the answer unique. Without it, `12 21` and `21 12` would both be sorted by time. Whenever a sorted order has equal keys, ask how they are ordered.

### What to store

In the array pool, every runner of a board is a node, numbered in the order of the input: the `n` runners already on the board are nodes `1 … n`, already linked in order, and the new runners are nodes `n + 1, n + 2, …`. Node `i` has `bib[i]`, `tm[i]` and `nxt[i]`. We also add one spare slot at the end of `nxt` for a **dummy** node.

### Where exactly does a runner go?

Let's say it as a rule we can check. After inserting `x`:

- every node **before** `x` has time `<= tm[x]`, and
- every node **after** `x` has time `> tm[x]`.

The first part puts ties before `x`. The second part says `x` stops at the first strictly slower runner. Since the list was sorted before, there is exactly one place where both parts hold.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each board as `bib(time)`.

```text
board 1(2000), new 2(1000)          ->  2 1
```

**Why this example?** The new runner is faster than the head. The head must change. Any plan that only inserts "after some node" fails here.

```text
board 1(2000), new 2(2000)          ->  1 2
```

**Why this example?** The smallest tie. The new runner must go after runner 1, not before.

```text
board 1(1000), new 2(3000)          ->  1 2
```

**Why this example?** The new runner is slower than everybody. The walk must stop at the end of the list without stepping off it.

```text
empty board, new 5(1800), 6(1700), 7(1800)   ->  6 5 7
```

**Why this example?** The first insert happens on an empty list, the second changes the head, and the third is a tie at the end. Three different cases in one small board.

We will use the first sample for the hand run. It has a tie in the middle, a new head and a new tail.

Some observations:

- To link `x` after some node `p`, we change `p.next`. So we must stop the walk **on the node before** the place, not on the node after it. That is the same idea as deleting by position.
- The place is just after the **last** node with time `<= tm[x]`. The walk moves while the **next** node is not slower.
- The head is the only node with no node before it. A dummy in front gives it one.
- An insert never changes the order of the runners already on the board. It only opens one gap.
- The bib number plays no part in where a runner goes. Only the time and the moment of arrival matter. That is why the output can look "unsorted" by bib even though the board is perfectly in order.

### Brute force

The simplest correct idea does not use the list at all. Keep the runners in an array. For each new runner, append it and sort the whole array by time again:

```python
board.append((time, bib))
board.sort(key=lambda r: r[0])
```

Python's `sort` is **stable**: equal keys keep their order. The new runner was appended last, so on a tie it stays behind the runners already there. That is exactly our rule, and our `brute.py` checker does this.

How much does it cost? A sort of `m` runners is `O(m log m)`, and we sort after each of the `q` new runners, so the total is `O(q · m log m)`. Sorting everything again to place one runner throws away the fact that the board was already sorted.

> **Note:** With the limits of this problem (at most 2000 runners in all) the brute force is fast enough, and so is inserting into an array with a shift. This problem is not about beating a time limit. It is about the list skill: finding the node before the place, linking a node in, and handling the head and the end. The next chapters use exactly these steps where an array would be too slow.

There is also a tempting "fast" idea: insert at the head or the tail when the new time is smaller than the head or bigger than the tail, and otherwise "somewhere in the middle". It is still a walk in the middle case, and it adds two special cases to get wrong. The dummy plan has no special cases at all.

### Optimal

Put a **dummy** node in front of the head: `nxt[dummy] = head`. Now every real node, and also "the place before the head", has a node before it.

Walk a pointer `prev` from the dummy. Move it forward while the next node exists **and** is not slower than the new runner:

```python
def insert_sorted(tm, nxt, head, node):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    while nxt[prev] != 0 and tm[nxt[prev]] <= tm[node]:
        prev = nxt[prev]
    nxt[node] = nxt[prev]
    nxt[prev] = node
    return nxt[dummy]
```

When the loop stops, one of two things is true:

- `nxt[prev]` is 0: everybody is faster or equal, so the new runner goes at the end; or
- `nxt[prev]` is the first strictly slower runner, so the new runner goes just before it.

In both cases the new node goes right after `prev`. Two link changes do it:

```text
before:   prev = [12|1310] -> [13|1400]            new node x = [21|1310]
step 1:   x.next = prev.next                       [21] -> [13]
step 2:   prev.next = x                            [12] -> [21] -> [13]
```

Here `prev` is the node of runner 12 itself: the walk passed runner 12 because `1310 <= 1310`. That is the tie rule at work.

The **order** of the two lines matters. If we first wrote `nxt[prev] = node`, then `nxt[node] = nxt[prev]` would read the value we just wrote and make the node point to itself. The rest of the list would be cut off, and the next walk would loop forever. **Always connect the new node to the rest of the list first, then connect the list to the new node.**

The three cases that worried us are free now:

- **New fastest runner.** The loop does not move at all, `prev` is the dummy, and `nxt[dummy]` becomes the new node. We return `nxt[dummy]`, so the caller gets the new head.
- **Empty board.** `nxt[dummy]` is 0, the loop does not run, and the new node gets `next = 0` and becomes `nxt[dummy]`: the head of a one-node list.
- **New slowest runner.** The loop runs to the last node and stops because `nxt[prev]` is 0. The new node gets `next = 0`: it is the new last node.

Let's run the first sample by hand. The board is nodes 1, 2, 3 = runners 11(1250), 12(1310), 13(1400). The new runners are nodes 4, 5, 6 = runners 21(1310), 22(1200), 23(1500). `D` is the dummy.

```text
insert node 4 (21, 1310):
  prev = D;  next is 1 (1250 <= 1310)  ->  prev = 1
             next is 2 (1310 <= 1310)  ->  prev = 2
             next is 3 (1400 >  1310)  stop
  nxt[4] = 3, nxt[2] = 4               board: 11 12 21 13

insert node 5 (22, 1200):
  prev = D;  next is 1 (1250 >  1200)  stop
  nxt[5] = 1, nxt[D] = 5               board: 22 11 12 21 13   (new head)

insert node 6 (23, 1500):
  prev = D;  passes 5, 1, 2, 4, 3      next is 0, stop
  nxt[6] = 0, nxt[3] = 6               board: 22 11 12 21 13 23 (new tail)
```

The final walk from the head prints `22 11 12 21 13 23`, which matches.

The second sample checks the cases that the first one does not: a board that starts **empty**, and a tie at the **end** of the list.

```text
board 1 is empty: head = 0. Runners 5, 6, 7 are nodes 1, 2, 3.
insert node 1 (5, 1800):  nxt[D] = 0, loop does not run   nxt[1] = 0, nxt[D] = 1   board: 5
insert node 2 (6, 1700):  next is 1 (1800 > 1700), stop    nxt[2] = 1, nxt[D] = 2   board: 6 5
insert node 3 (7, 1800):  passes 2 and 1 (both <= 1800)    nxt[3] = 0, nxt[1] = 3   board: 6 5 7
```

Look at the last line: runner 7 ties with runner 5, the last node. The walk passes node 1 (runner 5) because of `<=`, finds `nxt[1] = 0`, and stops there without reading past the end. The new node becomes the last node. The null check and the tie rule both did their job in one step.

#### Why the board stays sorted

Assume the board is sorted with the tie rule before an insert, and look at the moment the loop stops. Every node from the head up to `prev` was passed, and the loop only passes nodes with time `<= tm[node]`, so all of them come before the new runner correctly. The node after `prev`, if there is one, has time `> tm[node]`, and since the board was sorted, every node after it is at least as slow. So every node after the new runner is strictly slower. Both parts of our rule hold, and the order of the old runners did not change. By induction the board is sorted after every insert.

### Wrong turns worth seeing

**Wrong turn 1: `<` instead of `<=`.** With `tm[nxt[prev]] < tm[node]`, the walk stops at the first runner who is **equal or slower**. On the first sample, runner 21 stops before runner 12 and the board becomes `22 11 21 12 13 23`. The times are still sorted, so the mistake is easy to miss when you only check the times. **Lesson: the comparison in the walk is where the tie rule lives; `<=` puts the new value after its equals, `<` puts it before.**

**Wrong turn 2: no dummy.** Many first attempts start the walk at the head: `prev = head`. That works for every runner who belongs after the head. But for a runner faster than the head, the code still links it **after** the head, in second place. In the first sample runner 22 comes out second. The fix is either a special case ("if the list is empty or `tm[node] < tm[head]`, link in front and return the new node") or the dummy, which needs no special case. **Lesson: when the head can change, a dummy turns the head into an ordinary node.**

**Wrong turn 3: no null check.** With real nodes, a walk written as `while (cur.next.time <= x.time)` reads `cur.next.time` even when `cur.next` is null. That crashes for a runner slower than everybody, and also for the first runner on an empty board. **Lesson: check that the next node exists before you read from it; put that check first in the condition so it short-circuits.**

**Wrong turn 4: links in the wrong order.** `nxt[prev] = node` before `nxt[node] = nxt[prev]` makes a node point to itself, as we saw. The list loses everything after `prev`, and the next walk or the final print never ends.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the walk start at the **dummy**, with `nxt[dummy] = head`? Yes.
- Is the condition `nxt[prev] != 0` checked **first**? Yes.
- Is the comparison **`<=`**? Yes.
- Is `nxt[node]` set **before** `nxt[prev]`? Yes.
- Is the head read back from `nxt[dummy]`? Yes.
- Is an empty board (`head = 0`) fine? Yes.

The first `n` runners are linked directly as `1 → 2 → … → n`, because they are already in order. Only the new runners go through `insertSorted`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: `prev` walks past every runner who is not slower, then one pair of links puts the new runner in place.

[[visual:race-board-dry-run]]

### What is the time complexity?

One insert walks at most the whole board, O(m), where `m = n + q`. With `q` inserts the time complexity is O(q · m), at most about `2000 · 2000 / 2 = 2 · 10^6` steps here. The brute force was O(q · m log m).

### What is the space complexity?

O(m) for the nodes, and O(1) extra: the dummy and `prev`.

### Interesting observations

- Inserting all runners one by one into an empty sorted list **is** a sorting algorithm: insertion sort on a linked list. With the `<=` rule it is a stable sort.
- The walk is the cost, the link is free. An array is the other way round: finding the place can be a binary search, but opening a gap shifts everything after it.
- A linked list cannot binary search, because it cannot jump to the middle. That is why sorted lists are walked, not searched.
- The same "find the node before, then link" step deletes by position, inserts after a node, and inserts in sorted order. Only the stopping rule changes.
- With real nodes the code is the same shape: `Node* prev = &dummy; while (prev->next && prev->next->time <= x->time) prev = prev->next; x->next = prev->next; prev->next = x;`. The `&&` checks the null first, so the second part is never read on a null pointer.

### Common mistakes

- `<` instead of `<=`: ties in the wrong order.
- No dummy and no special case: a new fastest runner lands second.
- Reading `next.time` without checking `next`: a crash at the end or on an empty board.
- Linking in the wrong order: a node that points to itself.
- Forgetting to return the head, or returning the old head.

### How we test the tie rule

A test whose times are all different cannot tell `<=` from `<`. So many of our tests use a narrow band of times, about 10 hundredths wide, where ties are common, and some boards have every time the same. On those boards the right answer is simply the order of arrival, and any program that puts a newcomer in front of an equal runner fails at once.

### Edge cases our tests check

An empty board; every new runner faster than all (the head changes every time); every new runner slower than all; every time the same; ties at the top, in the middle and at the bottom; the fastest and slowest times `1000` and `3000`; and one board with `2000` runners.

### Interview follow-ups

- "Ties should go **before** the runners already there." Change `<=` to `<`. That is the one-character difference from the first wrong turn.
- "The runners come already sorted by time." Keep a pointer to where the last one went and start the next walk there; in total the walks are O(m). That is the merge idea from the last chapter.
- "Remove a runner who was disqualified, by bib." Walk with a `prev` pointer and unlink the node whose bib matches.
- "Show the board after every insert." Print after each call: O(m) per print.

**Reflection: to insert into a sorted list, walk to the node before the place, using `<=` or `<` to decide where equal values go, and let a dummy node turn the head and the empty list into ordinary cases.**
