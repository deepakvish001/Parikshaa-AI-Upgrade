## Problem

**Keep a line of tokens under 5 operations: add at the front (`pf x`), add at the back (`pb x`), remove the front (`of`), remove the back (`ob`), and read the token at place `i`, counting from 1 (`get i`). Print the answer to every `get`.**

```
Input:
9
pb 10
pb 20
pf 5
get 1
get 3
of
pb 30
get 2
get 3

Output:
5
20
20
30
```

After `pb 10`, `pb 20` and `pf 5` the line is `5 10 20`. Place 1 is 5 and place 3 is 20. Then `of` removes 5, and `pb 30` adds 30 at the back. The line is `10 20 30`, so place 2 is 20 and place 3 is 30.

## Understand The Problem

Let's not jump to code. Every single operation here is easy. The whole problem is one question: **which container does all 5 of them fast?** This is the last problem of the chapter, and it is about exactly that choice.

Break the statement into parts:

- **The line changes at both ends.** Tokens join at the front and at the back. Tokens leave from the front and from the back.
- **The line is read in the middle.** `get i` can ask for any place, not just the ends.
- **Places count from 1.** `get 1` is the front token. `get size` is the back token.
- **Every operation is valid.** We never pop from an empty line, and `get i` always asks for a place that exists.

The shape of the solution, before we know it:

```
for each operation:
    change the line at one end, or read 1 place of it
print the answers
```

> **Note:** In an interview, before choosing a container, list the operations and how often each one happens. Then write the cost of each operation for each container you know. The right choice is usually obvious from that small table.

### Questions about the input

- How many operations? **From 2 to 2 · 10^5.** Each one may be any of the 5.
- How big is a token? **From 1 to 10^9.** It fits in an `int`. We only store and print tokens, so there is no overflow.
- How long can the line get? **Up to 2 · 10^5**, if every operation is an add.
- Can the line be empty? **Yes**, in between operations. But nobody pops or reads from an empty line.

### Questions about the output

- How many lines? **One per `get`.** There is at least 1 `get`.
- How much output? **Up to about 2 · 10^5 lines.** We build them in one string and print once.

Now we know the task. Let's find the right container.

## Coming Up With The Solution

Let's run a few small cases by hand first.

**Example 1:** `pb 10`, `pb 20`, `pf 5`, `get 1`, `get 3`, `of`, `pb 30`, `get 2`, `get 3` → `5 20 20 30`.

**Why this example?** It uses adds at both ends, a front removal, and reads at the first, middle and last places. After `of`, place 1 is a different token than before. So whatever we use must "shift" the meaning of every place after a front change.

**Example 2:** `pf 1000000000`, `pf 7`, `get 1`, `get 2`, `ob`, `get 1` → `7 1000000000 7`.

**Why this example?** 2 front adds come out in reverse: the newest front token is at place 1. It also uses the largest token, and after `ob` the only token left is both the first and the last.

**Example 3:** `pb 3`, `of`, `pf 8`, `pb 2`, `get 2`, `ob`, `get 1` → `2 8`.

**Why this example?** The line becomes empty after `of` and then fills again from both sides. An implementation that gets confused when the line is empty breaks here.

Now the table this chapter has been building. For each operation, what does each container cost?

| operation | `vector` / `ArrayList` | `deque` (C++) | `ArrayDeque` (Java) | `list` / `LinkedList` |
|---|---|---|---|---|
| add at the back | amortised O(1) | O(1) | amortised O(1) | O(1) |
| add at the front | O(n) | O(1) | amortised O(1) | O(1) |
| remove the back | O(1) | O(1) | O(1) | O(1) |
| remove the front | O(n) | O(1) | O(1) | O(1) |
| read place `i` | O(1) | O(1) | not offered | O(n) |

Observations:

- `vector` / `ArrayList` fail at the front. Every front add or removal shifts the whole line.
- `list` / `LinkedList` fail at `get i`. To reach place `i`, it walks node by node.
- `ArrayDeque` is fast at both ends, but Java gives it **no** `get(i)` at all.
- Only C++'s `deque` has no slow entry. So in C++ the answer is direct. In Java we must build something ourselves.

### Brute force

The plain way is to use the most familiar container, a growable array, and do each operation the obvious way.

```
line = empty growable array
pf x:  insert x at index 0        # shifts every item 1 place right
pb x:  append x
of:    erase index 0              # shifts every item 1 place left
ob:    remove the last item
get i: print line[i - 1]
```

It is clearly correct: every operation does exactly what the statement says. But count the work. If all 2 · 10^5 operations are `pf`, the k-th one shifts k − 1 items. That adds up to about (2 · 10^5)^2 / 2 = 2 · 10^10 item moves. Even with very fast memory copying that is several seconds in C++. Our test does exactly that, and a C++ `vector` of `long long` needs over 3 seconds on it. The time limit is 1 second.

The brute force is still useful on small tests, where it checks the fast solutions.

### Optimal

**C++: `deque`.** `deque<int>` has all 5 operations in O(1): `push_front`, `push_back`, `pop_front`, `pop_back`, and `d[i]`. Inside, a deque is not 1 block of memory. It is a set of fixed-size blocks plus a small table of pointers to them. Adding at the front fills the first block from its end, or adds a new block before it. Reading `d[i]` works out "which block, and where in it" with a division, which is O(1), only a little slower than a `vector`'s index.

The price of those blocks is small but real. A `deque` uses a little more memory than a `vector`, its items are not all in 1 piece of memory, and each `d[i]` costs a few more steps than `v[i]`. When you only ever add at the back, a `vector` is still the better tool. A `deque` earns its place when the front changes too, as it does here.

So the C++ solution is a loop over the operations, with `d[i - 1]` for `get i`, because the statement counts places from 1 and `deque` counts from 0.

**Java: build it.** Java has no container that is O(1) at both ends **and** O(1) for place `i`. `ArrayDeque` is a circular array inside, so it could give `get(i)` cheaply, but its designers left that method out. `ArrayList` has `get(i)` but a slow front. `LinkedList` has fast ends and a slow `get(i)`.

So we use the idea inside `ArrayDeque` directly, with a plain `int[]`:

- Make an array `buf` of size **2q + 1**.
- Keep 2 indices, `head` and `tail`. The line is `buf[head]`, `buf[head + 1]`, …, `buf[tail − 1]`. Its length is `tail − head`.
- Start with `head = tail = q`: an empty line, right in the middle of the array.

Then every operation is 1 or 2 steps:

- `pf x`: `head--`, then `buf[head] = x`. The line grows 1 slot to the left.
- `pb x`: `buf[tail] = x`, then `tail++`. The line grows 1 slot to the right.
- `of`: `head++`. The front slot simply stops being part of the line. Nothing is erased or shifted.
- `ob`: `tail--`.
- `get i`: print `buf[head + i − 1]`. Place 1 is `buf[head]`.

**Why is 2q + 1 enough?** There are only `q` operations. So there are at most `q` front adds, and `head` starts at `q` and goes down by 1 per front add: it never goes below 0. In the same way there are at most `q` back adds, so `tail` starts at `q` and never goes above `q + q = 2q`, which is still a valid index of an array of size 2q + 1. Removals only move the indices back towards the middle. So no index ever leaves the array, and we never need to grow it or wrap around.

For q = 2 · 10^5 the array has 400001 `int` slots, about 1.6 MB. That is small.

Let's run it on Example 1, where q = 9, so `buf` has 19 slots and `head = tail = 9`:

- `pb 10`: `buf[9] = 10`, `tail = 10`. Line: `10`.
- `pb 20`: `buf[10] = 20`, `tail = 11`. Line: `10 20`.
- `pf 5`: `head = 8`, `buf[8] = 5`. Line: `5 10 20`.
- `get 1`: `buf[8 + 1 − 1] = buf[8] = 5`. `get 3`: `buf[10] = 20`.
- `of`: `head = 9`. Line: `10 20`. The 5 is still in `buf[8]`, but it is outside the line now.
- `pb 30`: `buf[11] = 30`, `tail = 12`. Line: `10 20 30`.
- `get 2`: `buf[9 + 2 − 1] = buf[10] = 20`. `get 3`: `buf[11] = 30`.

The answers are `5 20 20 30`, as expected.

**Proof that it is right.** After each operation, the line is exactly `buf[head .. tail)`, in order. At the start both are `q`, which is the empty line. `pf` writes the new token just left of the old front and makes it the new front, so the order is kept. `pb` does the same on the right. `of` and `ob` drop exactly 1 token from the correct end. And place `i` of `buf[head .. tail)` is `buf[head + i − 1]`. So every `get` prints the right token.

> **Note:** This "array with 2 moving indices" is a container you build yourself. When no library container has the cost you need, build a small one from an array. It is often only 5 lines.

If `q` were not known in advance, for example when operations stream in forever, we would use a **circular buffer** instead: a fixed array where an index that runs off one end continues at the other, using `% capacity`, and that doubles in size when full. That is exactly what `ArrayDeque` does inside. Here `q` is the first number of the input, so the simpler fixed array is enough.

Now the tempting wrong turns. The first is the familiar `vector` / `ArrayList` with `insert(v.begin(), x)` or `list.add(0, x)` for `pf`. It is correct and short, and it passes every small test. As counted above, it costs about 2 · 10^10 moves when all operations are `pf`, and it runs out of time.

The second is Java's `LinkedList`. It has `addFirst`, `addLast`, `removeFirst` and `removeLast`, all O(1), and it has `get(i)`, so it looks like the perfect fit. But `get(i)` walks from the nearer end of the list, node by node. With 10^5 tokens and 50000 gets near the middle, that is about 50000 · 50000 = 2.5 · 10^9 steps, each one following a pointer to a new spot in memory. It runs out of time too.

The third wrong turn is small and very common: reading `buf[head + i]` for `get i`. It is the index you would write if places counted from 0. **But this gives the wrong answer!** In Example 1, `get 1` would read `buf[9]`, which is 10, not 5. And `get 3` would read `buf[11]`, which is past the line at that moment: an old value or 0. The statement counts places from 1, so subtract 1. The same bug in C++ is `d[i]` instead of `d[i − 1]`, which for the last place reads past the end of the deque: undefined behaviour.

**What about Python and JavaScript?** Python's `collections.deque` has fast ends, but reading `d[i]` in the middle is O(n), because it is a chain of blocks walked from the nearer end. JavaScript's `unshift` and `shift` are O(n) on a normal array. So both references use the same `head` / `tail` array as Java: a Python list of size 2q + 1, and a JavaScript `Int32Array`. C uses a plain `int` array the same way.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- C++: is the container a **`deque<int>`**, not a `vector` with `insert(begin())`, and not a `list`?
- Java: is it 1 **`int[]` of size 2q + 1** with `head = tail = q`, not a `LinkedList` with `get(i)`?
- Does `get i` read **`d[i − 1]`** or **`buf[head + i − 1]`**?
- Does `pf` move `head` **before** writing, and `pb` write **before** moving `tail`?
- Does `of` / `ob` only move an index, without shifting anything?
- Is the input read fast? There can be 2 · 10^5 lines. Both references read bytes and look only at the first 2 letters of each operation name.
- Is the output built in one string and printed once?

[[code-tabs]]

The C++ and Java code have the same shape: 1 loop and 5 branches. The C++ branches call `deque` methods. The Java branches move `head` and `tail` by hand, which is the same work a deque does inside. Java's `int[]` stores plain numbers with no boxing, so it is also lighter than any `ArrayDeque<Integer>` would be.

> **Note:** A C++ `deque` keeps references to its items valid when you add at either end, but any `push_front` or `push_back` makes its **iterators** invalid. If you hold iterators into a deque, get them again after an add.

## Testing / Reflection

Let's run the code on 8 operations: `pb 4`, `pf 9`, `pb 6`, `get 3`, `of`, `get 1`, `ob`, `get 1`. Here q = 8, so `buf` has 17 slots and `head = tail = 8` at the start. We watch `head`, `tail` and the slots between them.

[[visual:line-dry-run]]

The 3 adds make the line `9 4 6` in `buf[7 .. 10)`. `get 3` reads `buf[7 + 3 − 1] = buf[9] = 6`. `of` moves `head` to 8, so `get 1` reads 4. `ob` moves `tail` to 9, and `get 1` still reads 4. The output is `6 4 4`.

**Time complexity:** O(q). Every operation is O(1): a few index steps and at most 1 array write or read. Compare the `vector` with front inserts, O(q^2), and the `LinkedList` with `get(i)`, O(q) per get.

**Space complexity:** O(q) for the array of 2q + 1 slots, plus the output.

Interesting observations:

- **The operations choose the container.** Writing the cost table first made the answer clear: `deque` in C++, and a hand-made deque in Java.
- **Removing can be free.** `of` and `ob` only move an index. Old values stay in the array, outside the line, and do no harm.
- **Knowing `q` in advance makes the array simple.** With at most `q` adds per side, a middle start of size 2q + 1 never runs out of room.

How we tested it:

- The brute force, a plain list with `insert(0, x)` and `pop(0)`, checked every small test.
- A test with 2 · 10^5 − 2 front adds makes any front-shifting container do about 2 · 10^10 moves.
- A test with 10^5 back adds and 50000 gets near the middle makes `LinkedList.get` walk about 2.5 · 10^9 nodes.
- Tests that read the first and the last place, and tests where the line becomes empty and fills again, catch off-by-one mistakes.

Common mistakes:

- `insert(begin(), x)` on a `vector`, or `add(0, x)` on an `ArrayList`.
- `LinkedList.get(i)` inside a loop.
- `get i` read as `d[i]` or `buf[head + i]`.
- An array too small for `q` front adds or `q` back adds, for example size `q`.
- Starting `head` at 0, so the first `pf` goes to index −1.

Related problems in this chapter: `two-ended-line` (a deque used from both ends, without random access) and `rotate-the-queue` (a queue where items move from the front to the back).

Interview follow-ups:

- **What if you must also insert in the middle, at place `i`?** No simple container does that, the ends, and `get i` all in O(1). A balanced tree keyed by position, or a rope, does all of them in O(log n). For few middle inserts, a `deque`'s own `insert` is O(n) but fine.
- **What if `q` is unknown and the line can grow forever?** Use a circular buffer that doubles when full, as `ArrayDeque` does: index `(head + i) % capacity`.
- **What if `get i` counts from the back instead?** Place `i` from the back is `buf[tail − i]`, or `d[d.size() − i]` in C++.
- **What if memory is tight and `q` is huge, but the line is always short?** Then 2q + 1 slots waste space. A circular buffer sized to the longest line uses only as much as the line needs.

**Revision card:** list the operations and their costs per container; C++ `deque<int>` with `d[i − 1]`; Java `int[2q + 1]` with `head = tail = q`, `buf[--head]`, `buf[tail++]`, `buf[head + i − 1]`; never `insert(begin())`, never `LinkedList.get(i)`.

**Pick the container from the operations: write the cost of each one, and if no library container has them all fast, build a small one from an array.**
