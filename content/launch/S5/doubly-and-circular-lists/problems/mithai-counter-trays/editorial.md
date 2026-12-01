## Problem

**A counter holds `c` trays. `get key` answers the tray's value or `-1`; `put key value cls` adds or updates a tray of class `cls`. When a new tray meets a full counter, the least recently used regular tray (class 1) leaves, or, if there is none, the least recently used festival tray (class 2). Every operation must be O(1).**

```text
Input          Output
3 11           50
put 1 50 1     -1
put 2 80 2     65
put 3 30 1     80
get 1
put 4 60 1
put 4 65 2
put 5 90 1
get 3
get 4
put 6 20 2
get 2
```

`get 1` refreshes tray 1, so `put 4` removes the older regular tray 3. `put 4 65 2` turns tray 4 into a festival tray. `put 5` then removes regular tray 1, and `put 6` removes regular tray 5. The festival trays 2 and 4 survive every eviction.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions that matter are: "what counts as a use?", "what happens on an update?" and "which tray goes when the counter is full?"

Let's break the statement into its **key parts**:

- The counter holds at most `c` trays. Each tray has a key, a value and a **class**.
- A `get` that finds the tray and **every** `put` count as a **use** of that tray.
- A `put` on a tray already on the counter is an **update**: new value, **maybe a new class**, and it never removes anything.
- A `put` of a **new** tray on a **full** counter removes one tray first: the least recently used **regular** tray; only if there is no regular tray, the least recently used **festival** tray.
- We print one line per `get` and nothing for `put`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
int getTray(int key);                         // value, or -1
void putTray(int key, int value, int cls);    // add or update, evict if needed
```

Both share the same state: the trays on the counter and the order in which they were used.

### Questions about the input

- Can `c` be 1? **Yes.** Then every new tray replaces the only tray.
- Can a `get` ask for a tray that was never put? **Yes**, and the answer is `-1`.
- Can a tray come back after it was removed? **Yes.** It is then a **new** tray again.
- How many operations? **Up to 4 · 10^4**, and `c` can be as large as that.

### Questions about the rules

- Does a `get` that misses count as a use of anything? **No.**
- Does an update on a full counter remove a tray? **No.** The tray is already there.
- If a regular tray was used a moment ago and a festival tray was used long ago, which goes? **The regular tray.** Class comes first, recency second.
- Can an update change the class? **Yes**, and from then on the tray follows the rules of its new class.

### Questions about the output

- One line per `get`? **Yes**, in order.
- What if there is no `get`? **We print nothing.**

> **Note:** "Least recently used **within the lower class**" is a two-level rule. A single list ordered by time cannot answer it in O(1): the tray we want might be anywhere in that list.

It also helps to see why a shop would want this rule. Festival trays sell for a short season and are expensive to bring out again from the back room; regular trays are always in stock. So the shop keeps festival trays on the counter as long as it can, and among trays of the same kind, it keeps the ones customers asked for recently. Our rule is exactly that.

Let's say the task once more in our own words: **"an LRU cache, but the eviction looks at the regular trays first, and only falls back to festival trays when no regular tray is on the counter."**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each class as a list with the most recently used tray first.

```text
c = 2
put 2 20 2      regular: []         festival: [2]
put 1 10 1      regular: [1]        festival: [2]
put 3 30 2      full -> remove the back of regular: 1
                regular: []         festival: [3, 2]
```

**Why this example?** Tray 2 was used long before tray 1. Still tray 1 goes, because it is the only regular tray on the counter. Class beats recency.

```text
c = 2
put 7 10 2      festival: [7]
put 8 20 2      festival: [8, 7]
get 7           festival: [7, 8]    prints 10
put 9 30 2      full, no regular tray -> remove the back of festival: 8
```

**Why this example?** There is no regular tray, so we fall back to the festival list. And the `get` changed the order: without it, tray 7 would have gone.

```text
c = 2
put 1 10 1      regular: [1]
put 2 20 1      regular: [2, 1]
put 1 11 2      regular: [2]        festival: [1]       (update, class change)
get 2           regular: [2]        festival: [1]       prints 20
put 3 30 1      full -> remove the back of regular: 2
get 1           prints 11
```

**Why this example?** It is the update trap. Tray 1 moved to the festival list. A solution that keeps it in the regular list would remove tray 1 here (it would be the oldest "regular" tray) and print `-1` for `get 1`.

We will use the first sample for the hand run: it has a hit, a miss, an update with a class change, and three evictions.

Some observations:

- Inside one class, the order is the plain LRU order: a use moves a tray to the front, the victim is at the back.
- The two classes never mix: each tray is in exactly one class at a time.
- So two separate LRU lists answer everything: the victim is the back of the regular list if it is not empty, else the back of the festival list.
- Every operation touches one tray and at most one victim. Nothing else needs to move.

### Brute force

The most direct idea is a map from key to `(value, class, last use time)` and a clock that ticks on every operation:

```python
if key not in trays and len(trays) == cap:
    ones = [k for k in trays if trays[k][1] == 1]
    pool = ones if ones else list(trays)
    victim = min(pool, key=lambda k: trays[k][2])
    del trays[victim]
trays[key] = [value, cls, clock]
```

It is correct and it is easy to trust: it says the rule almost word for word. But every eviction scans **all** trays on the counter. With `c = 2 · 10^4` and `2 · 10^4` puts of new trays, that is `4 · 10^8` steps of Python, far too slow. A heap ordered by time would help with the "find the oldest" part, but updates and gets change the times, and a heap cannot move an item from the middle cheaply.

### What about a heap, or a sorted set?

A natural second idea is a priority queue ordered by `(class, last use time)`: the top is the regular tray used longest ago, or the festival tray used longest ago if no regular tray is left. A `std::set` or `TreeSet` of pairs does this well: a use removes the old pair and inserts a new one, `O(log c)`, and the victim is the smallest pair, also `O(log c)`. That is a correct and fast solution, and in an interview it is a fine first answer.

A plain binary heap is harder. It can find the smallest pair, but it cannot remove an item from the middle when that tray is used again. The usual trick is "lazy deletion": push a new pair on every use, and when you pop, skip pairs that no longer match the tray's current time and class. That works, but the heap grows with every operation, and the update with a class change is exactly where people forget to invalidate the old pair.

The linked-list design wins on both counts: every step is O(1), and there is nothing to invalidate. The reason is that recency has a special shape: a use always makes a tray the **newest**. We never insert in the middle of the time order, only at the front. A list with a front and a back is all that order needs.

### Optimal

Let's first remember the one-class LRU cache from the lesson: a **hash map** from key to node and a **doubly linked list** with the most recently used node at the front.

- A use: unlink the node (O(1), because it knows both neighbours) and add it at the front (O(1)).
- An eviction: the victim is the node at the back (O(1), it is `tail.prev`).

Now there are two classes, and inside each class the rule is exactly LRU. So we keep **two lists**, one per class, and **one map**:

- **`get key`**: look up the node. If there is none, answer `-1`. Else unlink it, add it to the front of **its own class list**, and answer its value.
- **`put key value cls`**, key already present: unlink the node, set the new value, and add it to the front of the list of the **new** class `cls`. Nothing is removed.
- **`put key value cls`**, new key: if the counter is full, choose the victim list: the regular list if it is not empty, else the festival list. Remove its back node, and delete its key from the map. Then make a new node, add it to the front of list `cls`, and put it in the map.

Each list has two sentinels, a head and a tail. "Is the regular list empty?" is just `head1.next == tail1`. The victim is `tail.prev`. The front is `head.next`.

> **Note:** With sentinels, `unlink` and `addFront` never meet a null pointer. The same two helpers serve both lists; only the head they receive is different.

Here are the two helpers in Python, with the array pool (`prv[k]`, `nxt[k]` are the links of node `k`; nodes 0 and 1 are the head and tail of the regular list, nodes 2 and 3 of the festival list):

```python
def unlink(node):
    nxt[prv[node]] = nxt[node]
    prv[nxt[node]] = prv[node]

def add_front(node, cls):
    head = HEADS[cls]
    first = nxt[head]
    prv[node] = head
    nxt[node] = first
    prv[first] = node
    nxt[head] = node
    tcls[node] = cls
```

`add_front` also records the class of the node, so that a later `get` knows which list to put it back in.

Let's run the first sample by hand, with `c = 3`. We show each list from front to back.

```text
op            action                                  regular     festival   print
put 1 50 1    new; 0 trays                            [1]         []
put 2 80 2    new; 1 tray                             [1]         [2]
put 3 30 1    new; 2 trays                            [3, 1]      [2]
get 1         hit; move 1 to the front                [1, 3]      [2]        50
put 4 60 1    new; full; regular back = 3, remove     [4, 1]      [2]
put 4 65 2    update; class 1 -> 2                    [1]         [4, 2]
put 5 90 1    new; full; regular back = 1, remove     [5]         [4, 2]
get 3         miss                                    [5]         [4, 2]     -1
get 4         hit; move 4 to the front                [5]         [4, 2]     65
put 6 20 2    new; full; regular back = 5, remove     []          [6, 4, 2]
get 2         hit; move 2 to the front                []          [2, 6, 4]  80
```

The printed lines are `50, -1, 65, 80`, the same as expected. Look at `put 6`: the regular list holds only tray 5, which was put just two operations earlier. The festival tray 2 was last used at the very start. Still, tray 5 goes, because class comes first.

Let's also run the second sample, with `c = 2`, because it uses the fallback to the festival list:

```text
op            action                                  regular     festival   print
put 7 10 2    new                                     []          [7]
put 8 20 2    new                                     []          [8, 7]
get 7         hit                                     []          [7, 8]     10
put 9 30 2    new; full; regular empty; remove 8      []          [9, 7]
get 8         miss                                    []          [9, 7]     -1
get 9         hit                                     []          [9, 7]     30
put 7 11 1    update; class 2 -> 1                    [7]         [9]
put 10 5 2    new; full; regular back = 7, remove     []          [10, 9]
get 7         miss                                    []          [10, 9]    -1
get 9         hit                                     []          [9, 10]    30
```

The output `10, -1, 30, -1, 30` matches. Tray 7 was used after tray 9, yet tray 7 goes: it became a regular tray.

### Capacity 1, the smallest counter

Small capacities are where off-by-one bugs live, so let's run `c = 1` by hand:

```text
op            action                                  regular     festival   print
put 5 7 1     new; 0 trays                            [5]         []
get 5         hit                                     [5]         []         7
put 6 3 2     new; full; regular back = 5, remove     []          [6]
put 6 4 1     update; class 2 -> 1; no eviction       [6]         []
put 9 1 2     new; full; regular back = 6, remove     []          [9]
get 6         miss                                    []          [9]        -1
```

The fourth line is the important one: the counter is full, but the tray is already there, so nothing leaves. If the code checked "is the counter full?" before "is the key already here?", it would remove tray 6 and then try to update a tray that is gone. **The order of the two checks matters: look up the key first.**

### Why one map is enough

Each key is in at most one list, so one map from key to node finds it wherever it is. The node itself remembers its class (`tcls`), so we never need to ask "which list is it in?" separately. When a tray moves to the other class, the map entry does not change: it is the same node, now linked into a different list. That is a nice property of linked lists: **moving a node between lists is just an unlink and a link**; the node, and every pointer to it, stays valid.

### The rules that must stay true

While writing the two functions, it helps to keep four facts in mind, and to check them after every operation on small cases:

1. Every tray on the counter is in **exactly one** of the two lists, and its node's class field `tcls` matches that list.
2. The map has an entry for a key **if and only if** that tray is on the counter, and the entry points at its node.
3. `size` equals the number of real nodes in the two lists together, and never goes above `c`.
4. Inside each list, the trays are ordered by their last use, newest at the front.

Each operation keeps all four. A hit unlinks and re-adds one node in the same list: facts 1 to 3 do not change, and fact 4 holds because the node is now the newest. An update does the same but may switch lists, and `add_front` writes the new class, so fact 1 holds. An eviction removes the back node of one list and its map entry together, so facts 2 and 3 hold. A new tray adds one node and one map entry and increases `size`.

If a bug breaks one of these facts, the symptom usually shows up many operations later, as a wrong `-1` or a tray that should have stayed. Checking the facts directly is a faster way to find such bugs than staring at the output.

### Wrong turns

A wrong turn worth seeing: "this is an LRU cache; the class is just extra data".

```cpp
if ((int)order.size() == cap) {
    where.erase(order.back().first);   // the oldest tray of any class
    order.pop_back();
}
```

This is a perfect LRU cache, and it ignores half the rule. On the first sample, `put 4 60 1` would remove tray 2, the oldest tray overall, which is a festival tray, and the last `get 2` would print `-1`. **Lesson: when a rule has two levels ("class first, then time"), check that your structure can answer the first level before the second.**

A second wrong turn is in the update:

```java
unlinkNode(node);
tval[node] = value;
addFront(node, listOf[node]);   // the OLD list, the new class is ignored
```

The value is right, the recency is right, but the tray sits in the wrong list. On the second sample, `put 7 11 1` leaves tray 7 in the festival list; then `put 10 5 2` finds no regular tray and removes the oldest festival tray, 9. Both later `get` lines come out wrong. **Lesson: an update can change every field of an item, including the ones that decide where it lives.**

Here is the second wrong turn traced on the second sample, side by side with the right answer:

```text
op            right: regular / festival     wrong: regular / festival
put 7 11 1    [7] / [9]                     [] / [7, 9]       (7 stays festival)
put 10 5 2    remove 7 -> [] / [10, 9]      remove 9 -> [] / [10, 7]
get 7         -1                            11
get 9         30                            -1
```

Two wrong lines from one forgotten argument.


A third wrong turn forgets that a `get` is a use:

```js
out.push(where.has(key) ? tval[where.get(key)] : -1);   // no move to the front
```

On the second sample, `get 7` does not refresh tray 7, so `put 9` removes tray 7 instead of tray 8, and `get 8` prints `20` instead of `-1`.

The fourth wrong turn is the slow scan from the brute force: right answers, but `O(c)` per eviction.

### Why a doubly list, and why sentinels

The victim is at the back of a list. To remove it, we must link its `prev` to the tail. In a singly list, finding the `prev` of the back node means walking the whole list. And a `get` must pull a node out of the **middle** of its list; again, that needs the node's `prev`. The `prev` arrow is what makes both O(1).

The sentinels remove the special cases "the list is empty", "the node is the first" and "the node is the last". Without them, `unlink` needs four branches and `add_front` needs two, in each of two lists. Every branch is a place for a bug.

### Reusing nodes

Our pool never frees a node: an evicted tray's node stays in the arrays, unlinked. With `q ≤ 4 · 10^4` that costs at most `4 · 10^4` nodes, which is nothing. In a long-running program, though, the pool would grow forever. The fix is simple: when a new tray causes an eviction, **reuse the victim's node** for the new tray (overwrite its key, value and class, and link it at the front of the right list). Then the pool never holds more than `c + 4` nodes. With real nodes in C++, the same idea saves a `delete` and a `new` per eviction.

### How the tests catch each mistake

Every wrong idea above has tests made for it. The anti tests fill a counter of `2 · 10^4` trays and then put new trays again and again, so every `put` evicts and a scan costs `2 · 10^4` steps each time. Tests with many updates on a few keys change classes often, which catches the "old class" bug. Tests with a few "hot" trays that are asked for between puts catch the missing refresh: those trays must survive. Tests with only festival trays check the fallback, and small hand-made cases check capacity 1 and updates on a full counter.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a hit move the node to the front of **its own** class list? Yes.
- Does an update unlink the node and add it to the front of the **new** class list? Yes.
- Does an update **never** evict? Yes: we return before the eviction code.
- Is the victim list "regular if not empty, else festival"? Yes: `head1.next != tail1`.
- Do we delete the victim's key from the map? Yes, or a later `get` would find a removed tray.
- Do we count the trays correctly (`size`), adding one for a new tray and removing one for a victim? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking. The C++ and Java versions keep the pool in arrays sized for the worst case, and the key-to-node map is a plain array of size `10^5 + 1`, because keys are small.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is a hit, a miss, an update or an eviction, and the arrays show which list each node is in.

[[visual:trays-dry-run]]

### What is the time complexity?

Each `get` is one map lookup, one unlink and one add-front: O(1). Each `put` is one map lookup, at most one eviction (an unlink and a map delete), and one add-front: O(1). The time complexity is `O(q)` for `q` operations, against `O(q · c)` for the scanning brute force: about `4 · 10^4` steps instead of up to `4 · 10^8`.

### What is the space complexity?

One node per `put` of a new tray, plus four sentinels, and one map entry per tray on the counter: `O(q)` for the pool (we never reuse nodes) and `O(c)` for the trays on the counter. Reusing the victim's node for the new tray would make the pool `O(c)` too.

### Interesting observations

- With only class 2, the structure is exactly the lesson's LRU cache. With only class 1, the same. The two-class version is two LRU caches that share one capacity.
- The rule generalises: with `K` classes, keep `K` lists and take the victim from the lowest non-empty class. Finding that class is O(K), or O(1) with a bitmask of non-empty classes.
- Moving a tray between classes costs nothing extra: the node and its map entry stay; only its links change.
- The two lists never need to be compared with each other: the class decides the list, and only then does time decide the node. That is why no timestamps are stored anywhere; the position in the list **is** the time.
- A regular tray put a moment ago can be the next victim. That is correct by the rules, and it surprises people when they first trace it.

### Common mistakes

- Ignoring the class and evicting the overall least recently used tray.
- Keeping a tray in its old class list after an update changes its class.
- Not counting a `get` as a use.
- Evicting on an update when the counter is full (the tray is already there; nothing should leave).
- Forgetting to remove the victim's key from the map, so a later `get` returns a removed tray.
- Scanning for the victim, or using a heap with "lazy" stale entries without handling updates correctly.
- Checking "is the counter full?" before "is this key already here?", so an update on a full counter removes a tray.
- Using one map per class: a tray that changes class must then be moved between maps too, which is easy to forget.

### Edge cases our tests check

Capacity 1, a `get` on an empty counter, the largest key and value, updates on a full counter, a regular tray that becomes festival (so the other regular tray goes, even though it was used later), the only regular tray turning festival (so the oldest festival tray goes), trays that are asked for many times, two regular trays removed in a row, and `4 · 10^4` operations where every `put` evicts.

### Interview follow-ups

- "Print which tray was removed by each `put`." The victim is known at the moment of eviction; print its key there.
- "Add `remove key`." Look up the node, unlink it, delete it from the map, decrease the size: O(1).
- "Three classes, or ten." Keep one list per class; scan the classes from the lowest for a non-empty list, or keep a bitmask.
- "Evict by least **frequently** used instead." That is LFU. The classic O(1) design keeps one list per frequency and moves a node to the next frequency's list on each use, the same "many lists, one map" idea as here.
- "Each class has its own capacity: at most `c1` regular and `c2` festival trays." Then the two lists are two fully separate LRU caches, each with its own size and its own victim; the map can still be shared.
- "Make it thread-safe for many counters at once." One lock around each operation is the simple answer; every operation is short, so the lock is held briefly.

- "How would you test this?" Write the brute force with the scan, generate thousands of small random cases (capacity 1 to 4, keys 1 to 6, both classes, many updates), and compare. The class-change bug and the no-refresh bug both appear within a few dozen cases.

**Reflection: a two-level eviction rule is two simple structures side by side, one per level, sharing one map; when a rule says "first by class, then by time", give each class its own time-ordered list.**
