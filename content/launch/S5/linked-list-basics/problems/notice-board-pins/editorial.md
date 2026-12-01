## Problem

**Notices are pinned one by one, each new one at the top. Build the board as a linked list by inserting every notice at the head, and print it from the top.**

```text
Input          Output
1              5 30 7 12
4
12 7 30 5
```

12 is pinned first, so it ends at the bottom. 5 is pinned last, so it is on top.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "which end of the list does a new notice go to?" The answer is: the front.

Let's break the statement into its **key parts**:

- Each board is a **singly linked list**. The **head** is the top notice.
- A new notice goes **in front of the head**. It becomes the new head.
- We print from the head to the end. That is the pinned order **reversed**.
- Every board starts **empty** (head is null). This is important: the first insert happens on an empty list.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int pushFront(int head, int v) {
    // make a new node with value v
    // link it in front of head
    // return the new head
}
```

We don't know every line yet. But we know what goes in (the old head and a value) and what comes out (the new head).

### Questions about the input

- Can a board have one notice? **Yes.**
- Can two notices have the same number? **Yes.** They are still two nodes.
- How many notices in all? **Up to 5 · 10^4.**

### Questions about the output

- Do we print node numbers or notice numbers? **Notice numbers**, the values.
- Can a line be empty? **No**, because `n ≥ 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
42          ->  42
```

**Why this example?** One notice. The very first insert happens on an empty list, and the new node must point to null.

```text
1 2         ->  2 1
```

**Why this example?** The smallest board where the order changes. It shows the reversal in its simplest form.

```text
8 8 3       ->  3 8 8
```

**Why this example?** Equal numbers. Each 8 is its own node, so both are printed.

We will use the first sample for the hand run: four pushes, then a walk.

Some observations:

- The newest notice is always on top. The top of the board is the head of the list.
- The head is the one place in a singly linked list that we can reach in one step. So adding there costs O(1).

### Brute force

The simplest idea does not build a list at all. Keep the numbers in an array in pinned order, and print the array backwards.

```python
a = [12, 7, 30, 5]
print(" ".join(str(x) for x in reversed(a)))
```

It is correct and O(n). We use it as a **checker** on small tests. But it skips the skill this problem is about: building a list by linking nodes at the front.

### Optimal

To put a new node `x` in front of the list, we need two link changes:

```text
before:   head -> [7] -> [12] -> null
step 1:   x = [30],  x.next = head        [30] -> [7] -> [12] -> null
step 2:   head = x                        head -> [30] -> [7] -> [12] -> null
```

The order of the two steps matters. If we first wrote `head = x`, we would lose the old list, because `head` was our only arrow to it.

With an empty list, `head` is null. Step 1 sets `x.next = null` and step 2 makes `x` the head. The same two lines work, with no special case.

In the array pool, a node is a slot: `val[node]` is its value and `nxt[node]` its next. Slot 0 is null.

```python
def push_front(val, nxt, head, v):
    node = len(val)
    val.append(v)
    nxt.append(head)
    return node
```

The caller must keep the result: `head = push_front(val, nxt, head, v)`.

Let's run the first sample by hand, from an empty board:

```text
push 12:  node 1, nxt[1] = 0, head = 1     12
push 7:   node 2, nxt[2] = 1, head = 2     7 -> 12
push 30:  node 3, nxt[3] = 2, head = 3     30 -> 7 -> 12
push 5:   node 4, nxt[4] = 3, head = 4     5 -> 30 -> 7 -> 12
walk:     4, 3, 2, 1, then 0 (stop)        prints 5 30 7 12
```

> **Note:** With real nodes the code is the same idea: `Node* x = new Node{v, head}; return x;`. The pool only replaces pointers by indices.

A wrong turn worth seeing: a `void pushFront(int head, int v)` that sets `head = node` inside. In C++ and Java, `head` is a copy, so the caller's head never changes and stays null. **Lesson: when a function changes the head, return the new head (or pass a reference to it).**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the new node point to the **old** head before the head moves? Yes.
- Does the caller store the returned head? Yes.
- Is every board started from an **empty** list? Yes.
- Does the print loop stop when `cur` is null, not when `cur.next` is null? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: four pushes move the head forward, then the walk reads the board from the top.

[[visual:notice-board-dry-run]]

### What is the time complexity?

Each push is O(1) and the walk is O(n), so the time complexity is O(n) per board and O(5 · 10^4) in all.

### What is the space complexity?

One node per notice: O(n).

### Interesting observations

- Inserting at the head always reverses the order. This is how a stack works.
- The head moved with every push, but no old node changed. Each push touched only the new node.
- Node numbers in the pool grow in pinned order (1, 2, 3, 4), while the walk visits them in the opposite order (4, 3, 2, 1). The links, not the slot numbers, decide the order of a list.

### Common mistakes

- Linking the new node at the **end**: the board comes out in pinned order.
- Changing a copy of `head` and not returning it: every line is empty.
- Looping `while (cur.next != null)`: the last node, the first notice, is never printed.

### Edge cases our tests check

Boards of one notice, many boards in a row, equal numbers, the number `10^9`, and one board of `5 · 10^4` notices.

### Interview follow-ups

- "Print the board bottom to top without building a second list." Insert at the tail with a tail pointer; that is the next problem's idea.
- "Make `pushFront` work without returning anything." Pass the head by reference (`int& head` in C++), or keep it in an object.
- "Undo the last notice." Move the head one node forward: `head = nxt[head]`. That is O(1) too.

**Reflection: the head is the cheapest place to change a linked list, and every function that changes it must hand the new head back.**
