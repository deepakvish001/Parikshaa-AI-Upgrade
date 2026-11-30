## Problem

**Tokens with whole numbers on them go into a box: `push x` adds a token with value `x`, where `|x| ≤ 2 · 10^9`. `pop` takes out the token with the smallest value and prints it, or prints `EMPTY` if the box has none. Run `q` commands in order.**

```
Input:
9
push 40
push -15
push 7
pop
push 7
pop
pop
pop
pop

Output:
-15
7
7
40
EMPTY
```

The first `pop` finds -15, 7 and 40 in the box, and -15 is the smallest. The 2 tokens worth 7 come out one after the other. The last `pop` finds the box empty.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The order in which tokens went in does not matter here. Only their values do. A container that always hands out the smallest (or the largest) item first is a **priority queue**, and it is usually built as a **heap**.

Break the statement into parts:

- **`push x`** adds 1 token. Values can repeat and can be negative.
- **`pop`** removes the smallest token and prints its value. On an empty box it prints `EMPTY` and changes nothing.

The shape of the solution:

```
heap = empty min-heap
push x -> add x
pop    -> if empty: EMPTY, else print the smallest and remove it
```

### Questions about the input

- How many commands? **1 to 10^5.**
- How big are the values? **From -2 · 10^9 to 2 · 10^9.** Each value fits in a 32-bit `int`, whose limit is 2147483647. But the **difference** of 2 values can reach 4 · 10^9, and that does **not** fit. Remember this.
- Is there always something to print? **Yes.** There is at least 1 `pop`.

### Questions about the output

- One line per `pop`, in order: a value, or `EMPTY`.

## Coming Up With The Solution

Let's run some commands by hand.

**Example 1:** the sample above → `-15`, `7`, `7`, `40`, `EMPTY`.

**Why this example?** The smallest value is not the first or the last one pushed. 2 tokens share the value 7. And the box runs empty.

**Example 2:** `push 2000000000`, `push -2000000000`, `pop`, `pop` → `-2000000000`, `2000000000`.

**Why this example?** These are the 2 extreme values. Their difference, 4 · 10^9, does not fit in an `int`. It breaks one popular comparator, as we will see.

**Example 3:** `pop`, `push -1`, `push -1`, `pop`, `pop` → `EMPTY`, `-1`, `-1`.

**Why this example?** The first command is a `pop` on an empty box. The same negative value is pushed 2 times.

Observations:

- We need "the smallest so far", again and again, while new values keep coming in.
- Sorting once is not enough, because pushes and pops are mixed.

### Brute force

Keep every value in a list. On each `pop`, scan the list for the smallest value and remove it.

```
pop -> m = smallest in the list; remove m; print m
```

This is correct, but each `pop` costs O(n). With 5 · 10^4 values waiting and 5 · 10^4 pops, that is about 2.5 · 10^9 steps. Sorting the whole list on every `pop` is even worse: O(n log n) per pop.

### Optimal

Use a min-heap. `push` and `pop` are both O(log n), and reading the smallest is O(1).

Here the 2 main languages are opposite by default. That is the main lesson of this problem.

- **C++:** `priority_queue<int>` is a **max-heap**: `top()` is the **largest** value. For the smallest, write `priority_queue<int, vector<int>, greater<int>>`. `push(x)` adds, `top()` reads, and `pop()` removes and returns `void`. So read `top()` first, after checking `empty()`.
- **Java:** `PriorityQueue<Integer>` is a **min-heap** by default: `poll()` returns the **smallest** value. `offer(x)` adds, `peek()` reads, and `poll()` removes and returns it, or `null` if the queue is empty. For a max-heap in Java you would pass `Collections.reverseOrder()`.

> **Note:** C++ max by default, Java min by default. If you switch between the 2 languages, check this every time. Writing `priority_queue<int>` here is the most common mistake: on the first sample the first `pop` prints 40 instead of -15.

Now the tempting wrong turn in Java. A student wants to "be safe" and writes the comparator by hand: `new PriorityQueue<>((a, b) -> a - b)`. On small numbers it works. **But this gives the wrong answer!** Take a = -2000000000 and b = 2000000000. The true difference is -4000000000. That is below the smallest `int`, so it wraps around to 294967296, a positive number. The heap now believes -2000000000 is **bigger** than 2000000000, and on the second sample it pops 2000000000 first.

> **Note:** Never compare with `a - b` unless you are sure the difference fits. Use `Integer.compare(a, b)`, or simply rely on the natural order. In C++, `greater<int>` only uses `>`, so it cannot overflow.

There is a C++ trick you may see: push `-x` into a max-heap and negate it back when you pop. Here it works, because -2 · 10^9 negates to 2 · 10^9, which fits. It would break for -2147483648, whose negative does not fit in an `int`. `greater<int>` is clearer and always safe.

## Writing The Solution

Sanity checks first:

- Does the first `pop` of the sample print -15, the smallest value, and not 40?
- Do -2000000000 and 2000000000 come out in the right order?
- Does a `pop` on an empty box print `EMPTY`, with no crash and no `null`?

[[code-tabs]]

C++ uses `priority_queue<int, vector<int>, greater<int>>` and reads `top()` before `pop()`. Java uses `PriorityQueue<Integer>` with its natural order, `offer` and `poll`, and a `null` check. Python's `heapq` is a min-heap on a plain list, like Java's default. JavaScript and C have no priority queue, so they write a small binary heap: the children of index `i` are `2i + 1` and `2i + 2`.

## Testing / Reflection

Let's run the code on the first sample.

[[visual:smallest-token-dry-run]]

**Time complexity:** O(q log q): each `push` and `pop` is O(log n) on a heap of at most q values. The scan per `pop` was O(q^2).

**Space complexity:** O(q) for the heap.

Interesting observations:

- **A heap is not sorted.** Only its root is guaranteed to be the smallest. That is why it is faster than keeping a sorted list.
- **The default order differs between languages.** C++ `priority_queue` gives the largest, Java `PriorityQueue` and Python `heapq` give the smallest.
- **A comparator is code, and code can overflow.** `a - b` looks harmless and is wrong near the limits of `int`.

Common mistakes:

- Using `priority_queue<int>` (a max-heap) when the smallest is wanted.
- Writing the comparator as `(a, b) -> a - b` with values near ±2 · 10^9.
- Calling `top()` on an empty C++ heap, or printing the `null` from Java's `poll()`.
- Sorting the whole list on every `pop`: correct, but far too slow.

Related problems in this chapter: `kth-largest-stream` (a small min-heap that keeps the k largest values) and `last-stone-heap` (a max-heap, the other default).

Interview follow-ups:

- **What if `pop` should take the largest token?** C++ `priority_queue<int>` as it is. Java `new PriorityQueue<>(Collections.reverseOrder())`.
- **What if values could reach 10^18?** Use `long long` / `long`, `greater<long long>` in C++, and `Long.compare` in Java, never `a - b`.

**Revision card:** the smallest first is a min-heap. C++ `priority_queue<int, vector<int>, greater<int>>`: check `empty()`, read `top()`, then `pop()`. Java `PriorityQueue<Integer>` is already a min-heap; `poll()` gives `null` when empty. `priority_queue<int>` is a max-heap (WA), `(a, b) -> a - b` overflows near 2 · 10^9 (WA), and sorting on every `pop` is TLE.

**C++ gives the largest by default, Java the smallest, and a comparator must compare, not subtract.**
