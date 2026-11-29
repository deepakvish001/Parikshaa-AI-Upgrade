## Problem

**A parcel clerk keeps a log of weights. `add x` writes `x` at the end, `undo` removes the newest entry still in the log (or does nothing if the log is empty), and `last` prints the newest entry, or `EMPTY`. Run all `q` operations.**

```
Input:
8
add 40
add 25
last
undo
last
undo
undo
last

Output:
25
40
EMPTY
```

After 2 adds the log is `40 25`, so `last` prints 25. One undo leaves `40`. The next undo empties the log, and the undo after that finds nothing to remove, so the final `last` prints `EMPTY`.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** In an interview, ask "which end do the changes happen at?" The answer decides the container. Here every change and every read happens at the **same end**: the newest entry.

Break the statement into parts:

- **`add x`** puts a new weight after all the others.
- **`undo`** takes away the newest weight. Not the oldest one, and not a weight chosen by value.
- **`last`** only reads. It does not remove anything.
- **An empty log is allowed.** `undo` on it does nothing, and `last` on it prints `EMPTY`.

The shape of the solution:

```
list of weights, changed only at its end -> one line per last
```

### Questions about the input

- How many operations? **1 to 10^5.** Each is on its own line.
- How big is a weight? **1 to 10^6.** A normal 32-bit `int` is enough.
- Can `undo` come first, before any `add`? **Yes.** It must not crash.

### Questions about the output

- How many lines? **One per `last`.** There is at least 1 `last`, so the output is never empty.

## Coming Up With The Solution

Let's run some logs by hand.

**Example 1:** add 40, add 25, last, undo, last, undo, undo, last → 25, 40, EMPTY.

**Why this example?** It removes entries until the log is empty, and then asks for one more undo. A program that removes blindly crashes there.

**Example 2:** last, add 7, add 7, undo, last, last → EMPTY, 7, 7.

**Why this example?** It starts with `last` on an empty log. It also has the same weight 2 times, so undo must remove one entry, not every 7. And 2 `last` in a row show that `last` does not remove anything.

**Example 3:** add 3, add 9, add 4, undo, undo, add 6, last → 6.

**Why this example?** After 2 undos only 3 is left, and then 6 goes on top. The log is now `3 6`, so the answer is 6. This checks that a new add goes after what is left.

Observations:

- The weights form a list in the order they were added.
- `add`, `undo` and `last` all touch only the **end** of that list.
- So we need a container that is fast at its end. We never need the middle or the front.

### Brute force

Keep every weight ever added, with a flag "still in the log". For `undo` and for `last`, walk backwards from the newest entry until you find one whose flag is still on.

```
for each op:
    if add x: history.append(x), alive.append(true)
    else:
        j = last index; while j >= 0 and not alive[j]: j = j - 1
        if undo and j >= 0: alive[j] = false
        if last: print history[j] or EMPTY
```

This is correct, but after many undos the backward walk gets long. Imagine 50000 adds, then 50000 undos: each undo walks over all the dead entries first, so the work is about q · q / 8 steps. For q = 10^5 that is more than 10^9, too slow.

### Optimal

Do not keep dead entries at all. When we undo, we really remove the newest entry. Then the end of the list is always the answer to `last`.

This is exactly what a growable array does well:

- **C++ `vector<int>`:** `push_back(x)` adds at the end, `pop_back()` removes the end, `back()` reads it. Each is O(1). `push_back` sometimes has to move everything into a bigger block, but it doubles the size each time, so the average cost is still O(1).
- **Java `ArrayList<Integer>`:** `add(x)`, `remove(size() - 1)` and `get(size() - 1)` do the same, also O(1). Each weight is stored as a boxed `Integer` object. That costs a little more memory than an `int[]`, which is fine for 10^5 items.

```
items = empty list
for each op:
    if add x: items.push_back(x)
    if undo:  if items is not empty: items.pop_back()
    if last:  print items.back(), or EMPTY if items is empty
```

Now the tempting wrong turn. The word "log" makes many people think of a queue, where things come in at one end and leave at the other. So they write `queue<int>` in C++ and call `pop()` for undo. **But this gives the wrong answer!** A queue removes the **oldest** entry. On add 1, add 2, undo, last, the queue throws away 1 and prints 2. The right answer is 1, because the undo should have removed 2.

> **Note:** Last in, first out is a stack, and a `vector` used only at its end is a stack. First in, first out is a queue. Before you pick a container, say out loud which end things leave from.

There is a second trap. `pop_back()` on an empty `vector` is undefined behaviour in C++. Java's `remove(size() - 1)` on an empty list throws `IndexOutOfBoundsException`, and Python's `pop()` raises `IndexError`. All of them need the same guard: check that the list is not empty before you remove.

> **Note:** `back()` on an empty `vector` is just as dangerous as `pop_back()`. Check `empty()` before both. This guard is the reason `EMPTY` exists in the output.

## Writing The Solution

Sanity checks first:

- Is every change made at the end of the list?
- Does `undo` check for an empty list before it removes?
- Does `last` read without removing?
- Is the output built in one string and printed once? There can be 10^5 lines.

[[code-tabs]]

C++ calls `reserve(q)` so the vector never has to grow; this is optional but cheap. Java reads words and numbers with `StreamTokenizer`, which puts a word in `sval` and a number in `nval`. Python and JavaScript use the built-in list with `append`/`push` and `pop`. C keeps a plain array and a `size` counter: `size--` is the whole undo.

## Testing / Reflection

Let's run the code on the first sample. Watch the list grow and shrink at its end, and watch the last undo do nothing.

[[visual:last-item-dry-run]]

**Time complexity:** O(q): each operation is O(1) on average. The brute force was O(q²) in the worst case.

**Space complexity:** O(q) for the list, because in the worst case every operation is an add.

Interesting observations:

- **The ends decide the container.** Changes at one end only: a vector or ArrayList. Changes at both ends: a deque, which comes later in this chapter.
- **Really removing is simpler than marking.** The brute force kept dead entries and paid for walking past them.
- **An empty container is a normal state**, not an error. Every remove and every read must expect it.

Common mistakes:

- Using a queue, which removes the oldest entry.
- Calling `pop_back()`, `remove()` or `pop()` on an empty list.
- Removing the entry in `last` too, as if it were a pop.

Related problems in this chapter: `two-ended-line` (the same idea with both ends, using a deque) and `drop-the-negatives` (removing from the middle of a list, which is the expensive case).

Interview follow-ups:

- **What if we also need `redo`?** Keep a second vector. `undo` moves the removed entry onto it, `redo` moves it back, and any new `add` clears it.
- **What if `last` should print the largest weight in the log?** Store pairs: the weight and the largest weight up to it. The end of the list then holds the answer, still in O(1).

**Revision card:** a log changed only at its end is a stack; use `vector` (`push_back`, `pop_back`, `back`) or `ArrayList` (`add`, `remove(size() - 1)`, `get(size() - 1)`), and check for empty before you remove or read.

**Pick the container by the end that changes, and always guard the empty case.**
