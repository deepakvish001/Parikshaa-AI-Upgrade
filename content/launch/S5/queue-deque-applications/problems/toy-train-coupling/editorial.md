## Problem

**Coaches join and leave a toy train at both ends. After any change, say the position of a given coach counted from the engine, in `O(1)`.**

```text
Input    Output
9        3
B 7      12
B 3      2
F 12     3
P 3      GONE
f
F 5
P 7
b
P 3
```

After `F 5` the train is `5, 7, 3` from the engine, so coach 7 is at position 2. After `b` coach 3 is no longer attached: `GONE`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is: "what changes when a coach joins at the front?" Every coach behind it moves one place back. If our program has to update all of them, it is too slow.

Let's break the statement into its **key parts**:

- Changes happen only at the **two ends**: that is a **deque**.
- `F` and `B` attach, `f` and `b` detach and print the coach, or `EMPTY`.
- `P x` asks for the **position from the engine**, starting at **1**.
- A coach that was detached, or never attached, is `GONE`.
- Each coach number is attached **at most once**, so a number never comes back.
- Every command must be `O(1)`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void attachFront(int x);
void attachBack(int x);
int detachFront();      // coach number, or -1 if empty
int detachBack();       // coach number, or -1 if empty
int positionOf(int x);  // 1-based position from the engine, or -1
```

We don't know every line yet. But we see that four functions are plain deque operations. Only `positionOf` needs a new idea.

### Questions about the input

- Can the train be empty when we detach? **Yes.** Print `EMPTY`.
- Can `P` ask about a coach that was never attached? **Yes.** Print `GONE`.
- Can a coach be attached again after it was detached? **No.** Every number is attached at most once.
- How many commands? **Up to `100000`.**

### Questions about the speed

- Is a scan over the train allowed for `P`? **No.** A train can have `100000` coaches and there can be `100000` queries.
- Is it allowed to renumber all coaches after an `F`? **No**, for the same reason: `100000` front attaches on a long train would cost about `5 · 10^9` updates.
- So what must `P` cost? **`O(1)`**: a fixed number of steps, whatever the train looks like.

### Questions about the output

- What is the position of the coach next to the engine? **1**, not 0.
- Do `F` and `B` print anything? **No.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
F 1, F 2, F 3, P 1, P 3   ->  3, 1
```

**Why this example?** Only front attaches. Coach 1 was next to the engine when it came, but each later `F` pushes it one place back. Its position changes **without any command touching it**.

```text
B 8, B 9, f, F 7, P 9, P 8   ->  2, GONE
```

**Why this example?** Coach 8 leaves from the front, and coach 7 comes in at the front. Coach 9 was at position 2, then 1, then 2 again. And coach 8, once detached, must be `GONE`.

```text
P 1, B 1, P 1   ->  GONE, 1
```

**Why this example?** The same coach is first unknown and then attached. The answer depends on the **current** state only.

We will use the first sample for the hand run: it has back attaches, a front attach, detaches at both ends and a `GONE`.

Some observations:

- A coach's position is "how many coaches are in front of it, plus 1".
- Attaching at the back never changes any position. Attaching or detaching at the **front** changes **every** position by one.
- So positions are a bad thing to store. We need something about a coach that **does not change** while it is attached.

### Brute force

The most direct idea is a Python list from the engine to the back:

```python
train.insert(0, x)       # F x
train.append(x)          # B x
train.pop(0)             # f
train.pop()              # b
train.index(x) + 1       # P x, if x is in train
```

It is correct. But `insert(0, x)` and `pop(0)` shift the whole list, and `index(x)` and `x in train` walk it. With `100000` commands and a long train this is about `10^10` steps in the worst case. It is our brute force for small tests only.

### Optimal

**Idea 1: a deque on an array with room on both sides.** Take an array of size `2q + 2` and start `head` and `tail` in the middle. The coaches are `train[head..tail-1]`.

- `F x`: `head = head - 1`, then `train[head] = x`.
- `B x`: `train[tail] = x`, then `tail = tail + 1`.
- `f`: read `train[head]`, then `head = head + 1`.
- `b`: `tail = tail - 1`, then read `train[tail]`.
- The train is empty when `head == tail`.

At most `q` commands can attach at the front, so `head` never goes below 0. At most `q` can attach at the back, so `tail` never passes the end. No wrapping, no `%`, every step `O(1)`.

**Idea 2: a coach's index never changes.** When coach `x` is written to `train[i]`, it stays in cell `i` until it is detached. Attaching at the front writes to a **new** cell on the left; it does not move anybody. So keep `at[x] = i`, the fixed index, and `-1` when the coach is not attached.

**Idea 3: position from the index.** The coach next to the engine is in cell `head`. The coach in cell `i` has `i - head` coaches in front of it. So:

```text
position of x = at[x] - head + 1
```

Every `F` and `f` changes `head`, and that one number updates the positions of all coaches at once. That is the whole trick.

```python
def attach_front(x):
    global head
    head -= 1
    train[head] = x
    at[x] = head


def position_of(x):
    if x not in at:
        return -1
    return at[x] - head + 1
```

In Python we keep `at` as a dictionary and delete a coach when it is detached. In C, C++, Java and JavaScript `at` is an array of size `100001` filled with `-1`.

Let's run it by hand on the first sample. With `q = 9`, the array has `2 · 9 + 2 = 20` cells and `head = tail = 10`:

```text
command  head tail  train[head..tail-1]  at                    printed
start     10   10   []                   {}
B 7       10   11   [7]                  {7:10}
B 3       10   12   [7, 3]               {7:10, 3:11}
F 12       9   12   [12, 7, 3]           {7:10, 3:11, 12:9}
P 3        9   12                                              11 - 9 + 1 = 3
f         10   12   [7, 3]               {7:10, 3:11}          12
F 5        9   12   [5, 7, 3]            {7:10, 3:11, 5:9}
P 7        9   12                                              10 - 9 + 1 = 2
b          9   11   [5, 7]               {7:10, 5:9}           3
P 3                                                            GONE
```

Look at coach 7: its index is 10 the whole time. Its position goes 1, 2, 1, 2 only because `head` moves. Also look at cell 9: coach 12 lived there, left, and then coach 5 used the same cell. That is fine, because `at` remembers only coaches that are attached now.

> **Note:** This is the same idea as the lesson's ring buffer, seen from a different side: we never move items, we move **indexes**. A ring needs `% n` because it reuses a fixed array; here we size the array for the worst case, so a plain `-1` and `+1` are enough.

Now the second sample, with the same array idea. `q = 4`, so the array has 10 cells and `head = tail = 5`:

```text
command  head tail  at        printed
f          5    5   {}        EMPTY      (head == tail)
P 9                           GONE       (9 not in at)
F 9        4    5   {9:4}
P 9                           4 - 4 + 1 = 1
```

The first `f` must not touch the array at all: the train is empty, and `head` and `tail` stay where they are. If we moved `head` anyway, the train would think it had `-1` coaches.

**Why can the indexes never clash?** Two different coaches that are attached at the same time always have different cells, because `F` always uses a cell left of every cell in use, and `B` always uses a cell right of every cell in use. And because the array has `q + 1` free cells on each side of the start, `head - 1` and `tail` never leave the array: even `q` front attaches in a row only bring `head` down to 1.

**Why is the position formula right?** The coaches in use are exactly the cells `head, head + 1, …, tail - 1`, with no gaps, because we only ever add or remove cells at the two ends. A coach in cell `i` has the cells `head` to `i - 1` in front of it, that is `i - head` coaches. Its position is one more: `i - head + 1`.

A wrong turn worth seeing: "save each coach's position when it is attached".

```cpp
void attachFront(int x) { /* ... */ savedPos[x] = 1; }
void attachBack(int x)  { /* ... */ savedPos[x] = tail - head; }
int positionOf(int x)   { return savedPos[x]; }
```

It works until something happens at the front. On the first sample, coach 3 is saved at position 2, and after `F 12` it is really at position 3, so `P 3` prints 2. **Lesson: store what stays fixed (the index) and compute what changes (the position) from it, at the moment you need it.**

A second wrong turn: forgetting to mark a detached coach. Then `P 3` after `b` finds the old index 11 and prints `11 - 9 + 1 = 3`, a coach that is not there any more. Every detach must set `at[x] = -1` (or delete the key).

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `head` and `tail` both start at the middle, `q + 1`? Yes, so there is room for `q` attaches on each side.
- Does `F` move `head` **before** writing, and `b` move `tail` **before** reading? Yes: cells are `[head, tail)`.
- Do both detaches check `head == tail` first? Yes.
- Do both detaches mark the coach as gone? Yes.
- Is the position `at[x] - head + 1`, with the `+ 1`? Yes.

A few notes on the languages:

- **Python** keeps `at` as a dictionary. Deleting a key when a coach leaves makes the `GONE` check a simple `x not in at`. A list of size `100001` filled with `-1` works too; the dictionary is just shorter.
- **C++ and Java** use plain arrays for `train` and `at`, and read the command as a short string. Java reads with the `In` class, because `Scanner` is slow for `100000` lines.
- **C** reads the command with `scanf("%3s", op)` and looks only at `op[0]`. The letters `F` and `f` are different characters, so the case matters, and the test `op[0] == 'f'` picks the right detach.
- **JavaScript** uses an `Int32Array` for `train` and `at`: fixed size, filled with numbers, fast to index.

[[code-tabs]]

Notice how short this part is. The real work was in thinking, and in choosing what to store.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the indexes in `at` stay fixed, and every answer to `P` comes from one subtraction with the current `head`.

[[visual:toy-train-dry-run]]

### What is the time complexity?

Each command does a fixed number of array reads and writes. So each is `O(1)`, and the time complexity of the whole run is `O(q)`. The brute force pays up to the length of the train for `insert(0)`, `pop(0)` and `index`, so `O(q^2)` in the worst case.

| version | `F x` | `f` | `P x` |
|---|---|---|---|
| list with `insert(0)` and `index` | `O(n)` | `O(n)` | `O(n)` |
| store each position, update all on `F` | `O(n)` | `O(n)` | `O(1)` |
| fixed index plus `head` | `O(1)` | `O(1)` | `O(1)` |

The middle row is the trap many people fall into: they make the query fast by making the update slow. The last row makes both fast by storing a different thing.

### What is the space complexity?

The array `train` has `2q + 2` cells and `at` has one cell per possible coach number: `O(q + 100000)`.

### Interesting observations

- One number, `head`, stores the effect of every front attach and detach on every position. This "global offset" trick appears often: instead of adding 1 to `n` stored values, store one shift and apply it when you read.
- The array is never reused, so we do not need a ring. If the commands could go on forever, we would switch to a ring of fixed size with `% n`, and the position formula would become `(at[x] - head + n) % n + 1`.
- `std::deque` in C++ gives `O(1)` at both ends too, but it does not tell you where a given value is. The extra map `at` is what makes `P` fast.
- Detaching does not clear the cell in `train`. The old number stays there, but it is outside `[head, tail)`, so nobody reads it, and `at` no longer points to it.
- Java's `ArrayDeque` has no index access at all. Building the deque yourself on an array, as here, solves both problems at once.

### The off-by-one, once more

The `+ 1` deserves one more look, because it is the most common slip in this problem. Our cells start at `head`. The coach in cell `head` is next to the engine, and `head - head = 0`. A position counted from 1 is therefore `0 + 1 = 1`. A useful habit is to check any position formula on the **first** item: if it does not give 1 there, it is wrong everywhere. The same check catches the opposite mistake, `at[x] - head + 2`, which some people write after mixing up `[head, tail)` with `(head, tail]`.

It also helps to keep one convention for the whole program and write it as a comment: "the coaches are in cells `head` to `tail - 1`". Then every function follows from it. `F` must make `head` smaller before writing, because the new coach must be inside the range. `b` must make `tail` smaller before reading, because cell `tail` itself is outside the range. If you change the convention halfway, these small details break first.

### How to test your own code

Before you submit, try these small cases by hand:

- `F 1`, `F 2`, `F 3`, `P 1`: must print 3.
- `B 4`, `f`, `B 5`, `P 5`: must print 1, because coach 5 is now next to the engine.
- `B 1`, `B 2`, `b`, `b`, `b`: must print 2, 1, `EMPTY`.
- `P 100000` before anything: must print `GONE`.

### Where this shows up for real

A browser's back and forward history, a text editor's list of open tabs that can grow at both ends, and a game's list of players who join at either end of a table all need "add at an end" plus "where is this one now?". The fixed-index trick works whenever items enter and leave only at the ends. Many real systems store a fixed id per item and one moving offset, just like `head` here, because updating one number is always cheaper than updating many.

### Two quick extensions

- "Answer `P` from the back too: how far is coach `x` from the guard's van?" That is `tail - at[x]`, using the other moving number.
- "Print the length of the train." It is `tail - head`, again one subtraction, because the cells in use have no gaps.
- "Print the coach in the middle of the train." It is in cell `head + (tail - head - 1) / 2`, rounding toward the engine. Every question about positions turns into arithmetic on `head`, `tail` and a fixed index.

### Common mistakes

- Forgetting the `+ 1` and printing 0-based positions.
- Saving positions at attach time instead of fixed indexes.
- Not marking detached coaches, so `P` finds a stale index.
- Starting `head` at 0, so the first `F` writes to index `-1`.
- Using `insert(0, x)` or `remove(0)` on a list or `ArrayList`: correct, but `O(n)` each.

### Edge cases our tests check

Detaching from an empty train, a train with one coach, only front attaches (every position shifts), the head passing the old middle of the array, drained and refilled trains, queries for detached and never-attached coaches, and `100000` commands with long trains.

### Interview follow-ups

- "Also answer: which coach is at position `k`?" It is `train[head + k - 1]`, if `k ≤ tail - head`.
- "Coaches can be detached from the middle." Then indexes still work for positions only if you can count detached cells in front of a coach; that needs a structure such as a Fenwick tree, which you will meet later.
- "Coaches can be attached again." Clear `at[x]` on detach (we already do), and a new attach simply writes a new index.

**Reflection: when every item's answer changes together, store the part that never changes and keep one shared number for the part that does. Here the fixed index of each coach and the moving `head` turn every position into one subtraction.**
