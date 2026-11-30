## Problem

**People join a line at a ticket counter, and the clerk serves them in the order they came. Run `q` commands: `join name` adds a person at the back, `serve` prints the person at the front and removes them (or `NOBODY` if the line is empty), and `size` prints how many people are waiting.**

```
Input:
9
join asha
join bilal
join chetan
serve
size
join divya
serve
serve
size

Output:
asha
2
bilal
chetan
1
```

Asha came first, so she is served first. When `divya` joins, she goes behind `chetan`, so she is still waiting at the end.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** The person who joined **first** is served first. That rule is first in, first out, or **FIFO**. A container that works this way is a **queue**. New items go in at the back, and old items leave from the front.

Break the statement into parts:

- **`join name`** adds 1 person at the back of the line.
- **`serve`** looks at the front. If someone is there, print the name and remove that person. If the line is empty, print `NOBODY` and change nothing.
- **`size`** prints the number of people in the line. It changes nothing.

The shape of the solution:

```
line = empty queue
join x -> add x at the back
serve  -> if empty: NOBODY, else print the front and remove it
size   -> print the count
```

### Questions about the input

- How many commands? **1 to 10^5.**
- What is a name? **1 to 8 lowercase letters.** 2 people can have the same name, and that is fine: we print whoever is at the front.
- Is there always something to print? **Yes.** There is at least 1 `serve` or `size`.

### Questions about the output

- One line per `serve` and per `size`, in order. `join` prints nothing.

## Coming Up With The Solution

Let's run some commands by hand.

**Example 1:** the sample above → `asha`, `2`, `bilal`, `chetan`, `1`.

**Why this example?** 3 people wait at once, so we see who leaves first. A new person joins in the middle of the serving.

**Example 2:** `serve`, `join om`, `serve`, `serve` → `NOBODY`, `om`, `NOBODY`.

**Why this example?** It starts and ends with a `serve` on an empty line. That is where most programs break.

**Example 3:** `size`, `join ravi`, `join ravi`, `size`, `serve`, `size` → `0`, `2`, `ravi`, `1`.

**Why this example?** `size` on an empty line is `0`, not `NOBODY`. 2 people share 1 name, and serving one of them leaves the other.

Observations:

- People enter at one end and leave from the other. That is exactly a queue.
- We never look inside the line. We only need the front, the back and the count.

### Brute force

Keep the names in a plain array or list. Add at the end. To serve, take element 0 and move every other name 1 place to the left.

```
line = []
join x -> line.append(x)
serve  -> print line[0], then shift everyone left by 1
```

This is correct, but each serve moves every waiting name. With 5 · 10^4 people waiting and 5 · 10^4 serves, that is about 1.25 · 10^9 moves. In C++, `vector::erase(begin())` does exactly this, and it takes several seconds on our large tests.

### Optimal

Use a real queue. Adding at the back and removing from the front are both O(1). Nothing moves.

The 2 main languages spell it differently.

- **C++:** `std::queue<string>`. `push(x)` adds at the back. `front()` reads the oldest name. `pop()` removes it. `size()` and `empty()` do what they say. Note that `pop()` returns `void`: it does not give you the name. So you read `front()` first, then call `pop()`.
- **Java:** declare `Queue<String> line = new ArrayDeque<>();`. `offer(x)` adds at the back (the tail). `poll()` removes the front (the head) and returns it. `peek()` reads the front without removing it. `size()` counts.

> **Note:** In C++, `front()` on an empty queue is undefined behaviour. It does not throw, and it may print rubbish or crash. Always check `empty()` before you call `front()` or `pop()`.

Now the Java trap. `poll()` on an empty queue does not throw. It returns `null`. A student writes `out.append(line.poll())`. **But this gives the wrong answer!** `StringBuilder.append(null)` writes the 4 letters `null`. On the second sample, the first line becomes `null` instead of `NOBODY`. The fix: keep the result in a `String`, compare it with `null`, and print `NOBODY` yourself.

> **Note:** Java's `Queue` has 2 sets of calls. `offer`, `poll` and `peek` return `false` or `null` when they fail. `add`, `remove` and `element` throw an exception instead. Pick 1 set and handle its failure case.

There is a second Java trap, and it is easy to miss. `ArrayDeque` also has `push(x)`, which adds at the **head**, the same end that `poll()` takes from. A student writes `line.push(name)` to join and `line.poll()` to serve. Both work on the head, so the line becomes a stack: the newest person is served first. On the first sample it prints `chetan` first. Use `offer` (or `addLast`) to join a queue.

## Writing The Solution

Sanity checks first:

- Does the first person to join get served first?
- Does a `serve` on an empty line print `NOBODY`, with no crash and no `null`?
- Does `size` print `0` for an empty line?

[[code-tabs]]

C++ uses `std::queue<string>`: it checks `empty()`, reads `front()`, then calls `pop()`. Java uses `Queue<String>` backed by `ArrayDeque`, with `offer` and `poll` and a `null` check. Python uses `collections.deque` with `append` and `popleft`, both O(1). A list's `pop(0)` would shift every name. JavaScript keeps an array and a head index, because `shift()` also moves every element. C does the same with an array of names.

## Testing / Reflection

Let's run the code on the first sample.

[[visual:ticket-queue-dry-run]]

**Time complexity:** O(q · m), where m ≤ 8 is the length of a name: each command is O(1) queue work plus reading or printing 1 name. The brute force was O(q^2) moves in the worst case.

**Space complexity:** O(q · m) for the names in the line.

Interesting observations:

- **A queue is the right tool when items leave in the order they came.** Counters, printers, and the order of jobs on a server all work this way.
- **The same Java class can be a stack or a queue.** `ArrayDeque` with `push` and `pop` is a stack. With `offer` and `poll` it is a queue. The names of the calls decide which end you use.
- **C++ splits "read" and "remove".** `front()` reads, `pop()` removes and returns nothing. Java's `poll()` does both at once.

Common mistakes:

- Printing the `null` from `poll()` (Java) or calling `front()` on an empty queue (C++).
- Joining with `push` and serving with `poll` on an `ArrayDeque`, which serves the newest person first.
- Serving with `erase(begin())` on a vector, `pop(0)` on a Python list or `shift()` in JavaScript: correct, but O(n) per serve.

Related problems in this chapter: `undo-typing-stack` (the same kind of commands, but last in, first out) and `rotate-queue-k` (moving people from the front of a queue to the back).

Interview follow-ups:

- **What if the clerk wants to know who is next without serving them?** Java `peek()`, C++ `front()`, both after an empty check.
- **What if a person can leave from the back of the line too?** Then you need both ends: a deque. `ArrayDeque.pollLast()` or C++ `deque::pop_back()`.

**Revision card:** first in, first out is a queue. C++ `std::queue`: check `empty()`, read `front()`, then `pop()` (which returns `void`). Java `Queue<String> q = new ArrayDeque<>()`: `offer` and `poll`, and test `poll()` for `null`. Printing that `null` is WA, `push` + `poll` is a stack (WA), and `vector::erase(begin())` per serve is TLE.

**The first to join is the first to leave: that is a queue, and an empty queue answers `null` in Java.**
