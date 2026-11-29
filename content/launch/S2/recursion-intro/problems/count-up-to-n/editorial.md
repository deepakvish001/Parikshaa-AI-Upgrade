## Problem

**Print the numbers from 1 to `n` on one line, using a recursive function `countUp(n)` and no loop.**

```text
Input    Output
5        1 2 3 4 5
```

The first child says 1 and the last child says `5`. Our function must produce exactly this order, with single spaces between the numbers.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the main question is not "what to print" but "in which order", because recursion makes the order easy to get backwards.

Let's break the statement into its **key parts**:

- We get **one number** `n`.
- We print **1, 2, ..., `n` in increasing order**. This is important: the smallest number comes first.
- Everything goes on **one line**, with single spaces and no space at the end.
- We must use **recursion**: the function `countUp` calls itself, and there is no loop.

Before any logic, let's write the shape of the code:

```cpp
void countUp(int n) {
    // base case: n == 0
    // recursive case: a call on n - 1, and adding n
}
```

We don't know the order of the two lines in the recursive case yet. That is exactly what we will work out.

### Questions about the input

- Can `n` be 0? **No**. There is at least one child, so `n ≥ 1`.
- How big can `n` be? **5000.**
- Does a big `n` make the recursion deep? **Yes**. `countUp(5000)` waits for `countUp(4999)`, which waits for `countUp(4998)`, and so on. That is 5001 frames at the deepest point, safe in C++, Java, Python (with a raised limit) and JavaScript.

> **Note:** Always ask "how deep can my recursion go?" The depth is the number of frames waiting at the same time. Java is safe up to about 10^4 frames, C++ up to about 10^5.

### Questions about the output

- One line, numbers in increasing order, single spaces.
- The output is never empty, because `n ≥ 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
1   ->  1
```

**Why this example?** It is the smallest input. `countUp(1)` must call `countUp(0)`, which says nothing, and then say 1. It checks that the base case adds nothing.

```text
3   ->  1 2 3
```

**Why this example?** It is small enough to follow every call in our head, and the order matters: `1 2 3` is right, `3 2 1` is wrong.

```text
10  ->  1 2 3 4 5 6 7 8 9 10
```

**Why this example?** Ten is the first two-digit number. It reminds us that we print numbers, not single characters.

We will use `n = 3` for our hand run. It shows the order clearly and has only four calls.

Some observations:

- `countUp(n)` must say **every** number from 1 to `n`, and `n` is the **last** one.
- So `countUp(n)` = (everything `countUp(n - 1)` says) followed by `n`.
- The input gets smaller by 1 in each call, so we always reach 0.

### Brute force

The most direct idea is a loop:

```python
for k in range(1, n + 1):
    out.append(k)
```

This is correct, and in real code it is the better choice. But the problem asks for recursion, and the loop does not teach us how the call stack orders our work. So let's think recursively.

### Optimal

Let's use the **leap of faith**. Suppose `countUp(n - 1)` already works: it says `1 2 ... n - 1`. What is left for `countUp(n)`? Only `n`. And `n` must come **after** the smaller numbers. So:

```python
def count_up(n):
    if n == 0:
        return
    count_up(n - 1)
    out.append(n)
```

The **base case** is `n == 0`: counting up to 0 says nothing, so we return at once. The **recursive case** calls the same function on a smaller input, `n - 1`, and then adds `n`.

Let's run it by hand on `n = 3`, starting from the first call. Each box is a frame, with its own `n`:

```text
going down                     coming back up
countUp(3) calls countUp(2)    countUp(3) adds 3   -> 1 2 3
  countUp(2) calls countUp(1)    countUp(2) adds 2 -> 1 2
    countUp(1) calls countUp(0)    countUp(1) adds 1 -> 1
      countUp(0): base case, returns
```

- `countUp(3)` does not add anything yet. It calls `countUp(2)` and waits.
- `countUp(2)` waits for `countUp(1)`, which waits for `countUp(0)`.
- `countUp(0)` is the base case. It returns at once.
- Now the stack unwinds. `countUp(1)` continues **after** its call and adds 1. Then `countUp(2)` adds 2, and `countUp(3)` adds 3.

> **Note:** Code **before** the recursive call runs on the way down. Code **after** it runs on the way back up. Here the add is after the call, so the deepest frame, `n = 1`, adds first.

A wrong turn worth seeing: many people first write the add before the call.

```python
def count_up(n):
    if n == 0:
        return
    out.append(n)
    count_up(n - 1)
```

On `n = 3` this adds 3, then 2, then 1: it prints `3 2 1`. **Lesson: in recursion, the position of a line relative to the call decides the order. Before the call means top-down, after the call means bottom-up.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every call move towards the base case? Yes, `n - 1` each time, and `n ≥ 1`.
- Does the base case add nothing? Yes, otherwise a 0 appears.
- Is the add **after** the call? Yes.
- Do we join with single spaces and end with a newline? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the order.

## Testing / Reflection

Let's watch the code on the first sample, `n = 5`: the calls go down, the base case returns, and each frame adds its number on the way back.

[[visual:count-up-dry-run]]

### What is the time complexity?

There are `n + 1` calls, and each does `O(1)` work, so the time complexity is `O(n)`.

### What is the space complexity?

The call stack holds up to `n + 1` frames at once, so it is `O(n)`. The output list is also `O(n)`. A loop would need only `O(1)` extra space; this is the price of recursion.

### Interesting observations

- Moving one line across the recursive call reverses the output. Order is the first thing to check in any recursion.
- The base case is the "do nothing" case. Not every base case returns a value; here it simply stops.
- Each frame remembers its own `n`. When `countUp(2)` continues, its `n` is still 2, even though deeper calls had `n = 1` and `n = 0`.

### Common mistakes

- Adding `n` before the call, which prints `n` down to 1.
- A base case that adds its own number, which prints an extra 0 at the start.
- Forgetting the base case completely: the calls go to -1, -2, ... until the stack overflows.
- Printing a space after every number, which leaves a trailing space.

### Edge cases our tests check

`n = 1`, small values like 2 and 3, the switch from one to two digits (9, 10, 11), and `n = 5000`, the longest line and the deepest recursion.

### Interview follow-ups

- "Print `n` down to 1 instead." Move the add before the call.
- "Print only the even numbers from 1 to `n`." Keep the same recursion and add `n` only when it is even.

**Reflection links a new idea to an old one: a loop from 1 to `n` and `countUp(n)` do the same work, but in the recursion the order comes from the call stack, not from a counter.**
