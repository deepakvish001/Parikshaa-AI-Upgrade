## Problem

**A toy train has coaches that can be joined or taken off at both ends. `pf x` joins coach `x` at the front, `pb x` at the back. `of` takes off the front coach and `ob` the back coach; each prints the coach number, or `EMPTY` if there is no coach. Run all `q` operations.**

```
Input:
7
pb 4
pb 6
pf 2
of
ob
ob
ob

Output:
2
6
4
EMPTY
```

After the 3 joins the train is `2 4 6`. `of` takes 2 from the front, `ob` takes 6 from the back, the next `ob` takes 4, and the last `ob` finds no coach.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** In an interview, list every place the data changes. Here it is 4 places: add front, add back, remove front, remove back. A container that is slow at even one of them is the wrong container.

Break the statement into parts:

- **`pf x` and `pb x`** add a coach at one end. The other coaches keep their order.
- **`of` and `ob`** remove a coach from one end and print it.
- **An empty train is allowed.** A remove on it prints `EMPTY` and changes nothing.

The shape of the solution:

```
sequence changed at both ends -> one line per of / ob
```

### Questions about the input

- How many operations? **1 to 2 · 10^5.** At least 1 of them is `of` or `ob`.
- How big is a coach number? **1 to 10^9.** A 32-bit `int` holds it.
- Can the same number appear 2 times? **Yes.** We never search by value, so it does not matter.

### Questions about the output

- How many lines? **One per `of` or `ob`.**

## Coming Up With The Solution

Let's run some trains by hand.

**Example 1:** pb 4, pb 6, pf 2, of, ob, ob, ob → 2, 6, 4, EMPTY.

**Why this example?** It uses both ends for adding and for removing, and it ends with a remove on an empty train.

**Example 2:** of, pf 10, pf 20, pf 30, ob, ob → EMPTY, 10, 20.

**Why this example?** Only the front gets new coaches, so the train is `30 20 10`, and the back holds the **oldest** one. A program that mixes up the ends prints 30 first.

**Example 3:** pb 1000000000, pf 1, ob, of, of → 1000000000, 1, EMPTY.

**Why this example?** It has the largest coach number, and the train goes from 2 coaches to empty from different ends.

Observations:

- We need fast work at **both** ends.
- We never touch the middle, and we never search.
- So the right tool is a double-ended queue: a **deque**.

### Brute force

Use a plain list. Adding at the back is cheap. Adding at the front means building a new list: the new coach, then all the old ones. Removing from the front is the same story.

```
pf x: line = [x] + line          // copies everything
pb x: line.append(x)
of:   print line[0]; line = line[1:]
ob:   print line[-1]; line.pop()
```

This is correct, but each front operation copies the whole train. With 2 · 10^5 `pf` in a row, the copies add up to about 2 · 10^10 item moves.

### Optimal

Use a container that is O(1) at both ends.

- **C++ `deque<int>`:** `push_front`, `push_back`, `pop_front` and `pop_back` are all O(1). Inside, a deque keeps its items in fixed-size blocks with a small table of block pointers, so a new front item goes into a block at the front and nothing moves. Unlike `vector`, it is not one block of memory, so indexing `d[i]` is a little slower, but still O(1).
- **Java `ArrayDeque<Integer>`:** `addFirst`, `addLast`, `pollFirst` and `pollLast` are O(1). Inside it is a ring buffer: one array plus a head index that wraps around. `pollFirst` and `pollLast` return `null` on an empty deque, which makes the `EMPTY` case easy. `removeFirst` would throw instead.

```
for each op:
    pf x: line.push_front(x)
    pb x: line.push_back(x)
    of:   if empty print EMPTY, else print front and pop_front
    ob:   if empty print EMPTY, else print back and pop_back
```

The C and JavaScript references build the same ring buffer by hand: an array of size q + 1, a `head` index and a `size` count. JavaScript needs this because `unshift` on an array is O(n).

Now the tempting wrong turn. We already know `vector` from the last problem, so why not `line.insert(line.begin(), x)` for `pf` and `line.erase(line.begin())` for `of`? **But this gives the wrong answer!** Not a wrong number: a wrong verdict. The output is right, yet each front insert shifts every item one place. 2 · 10^5 `pf` in a row means about 2 · 10^10 moves, and the program gets Time Limit Exceeded. The same happens with Python's `list.insert(0, x)` and Java's `ArrayList.add(0, x)`.

> **Note:** `vector`, `ArrayList` and Python `list` are fast only at the **back**. The moment a problem adds or removes at the front, switch to `deque` / `ArrayDeque` / `collections.deque`.

The second trap is Java-only. `ArrayDeque` also has `push` and `pop`, because it can act as a stack. But `push(x)` is `addFirst(x)`, not `addLast(x)`. A program that writes `line.push(x)` for `pb` puts every back coach at the front, and the answers come out in the wrong order. Java's old `Stack` class has the same problem from the other side: it has only one open end, so it cannot do this task at all.

> **Note:** In Java, write the end in the method name: `addFirst`, `addLast`, `pollFirst`, `pollLast`. Avoid `push`, `pop` and `poll` here; each one quietly picks the front.

## Writing The Solution

Sanity checks first:

- Is every one of the 4 operations O(1)?
- Does each remove check for an empty train first?
- In Java, do the method names say First or Last?
- Is the output built in one string and printed once? There can be 2 · 10^5 lines.

[[code-tabs]]

C++ uses `deque<int>` and reads words with `cin` after turning off sync. Java uses `ArrayDeque<Integer>` and `StreamTokenizer`, which gives the operation in `sval` and the number in `nval`. Python uses `collections.deque` with `appendleft`, `append`, `popleft` and `pop`.

## Testing / Reflection

Let's run the code on 9 operations: pb 5, pf 3, pb 9, of, ob, pf 7, ob, ob, ob. Watch the front and the back change.

[[visual:two-ended-dry-run]]

**Time complexity:** O(q): each operation is O(1). The brute force and the vector version were O(q²) in the worst case.

**Space complexity:** O(q) for the coaches in the train.

Interesting observations:

- **One end: vector. Both ends: deque.** The ends that change pick the container.
- **A deque is a stack and a queue at once.** Use only the back and it is a stack; add at the back and remove at the front and it is a queue.
- **A wrong container can still give right answers.** The vector version is correct but too slow, which is a different kind of failure.

Common mistakes:

- `vector::insert(begin())` or `ArrayList.add(0, x)` for the front.
- Java `push` for `pb`, which adds at the front.
- Calling `front()`, `back()` or `removeFirst()` on an empty deque.

Related problems in this chapter: `last-item-tracker` (only one end, so a vector is enough) and `josephus-with-deque` (a deque used as a circle).

Interview follow-ups:

- **What if we also need "print the k-th coach from the front"?** A C++ `deque` answers `line[k - 1]` in O(1). Java's `ArrayDeque` has no index access, so you would build your own ring buffer, as the C reference does.
- **What if q is unknown?** The deques grow by themselves. The hand-made ring buffer must double its array when it is full.

**Revision card:** changes at both ends need a deque: C++ `push_front`/`push_back`/`pop_front`/`pop_back`, Java `addFirst`/`addLast`/`pollFirst`/`pollLast` (null when empty); never insert at the front of a vector, and never use Java `push` for the back.

**Count the ends that change, and let that number choose your container.**
