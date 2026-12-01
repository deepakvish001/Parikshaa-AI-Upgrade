## Problem

**Students register one by one and each roll number goes at the end of a linked list. Keep a tail pointer so every append is O(1), then print the length and the list.**

```text
Input              Output
1                  5
5                  31 4 15 9 26
31 4 15 9 26
```

Each new student is linked after the last one, so the list keeps the order of registration.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the question that decides the whole design is "how big can one list get?" The answer, `10^5`, rules out any append that walks the list.

Let's break the statement into its **key parts**:

- Each event is a **singly linked list** with a **head** and a **tail**.
- A new node goes **after the tail**, and becomes the new tail.
- The first node of an event goes into an **empty** list. This is important: then it is the head and the tail at once.
- We print the **length**, then the values from head to tail.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void pushBack(int& head, int& tail, int v) {
    // make a new node with value v; its next is null
    // empty list: it becomes the head
    // otherwise: link it after the tail
    // the tail moves to it
}
```

We don't know every line yet. But we know that both `head` and `tail` may change, so the function gets them by reference.

### Questions about the input

- Can an event have one student? **Yes.**
- Can a roll number come twice? **Yes.** Two nodes, counted twice.
- How long can one list be? **Up to 10^5.**

### Questions about the output

- What is the length? **The number of nodes**, which is `n`.
- In what order do we print? **Head to tail**, the order of registration.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
7           ->  1 / 7
```

**Why this example?** One student. The append happens on an empty list, so the new node must become the head **and** the tail.

```text
2 1         ->  2 / 2 1
```

**Why this example?** The second append is the first one that uses the tail. If the tail was not set on the first append, this is where it breaks.

```text
12 12 5     ->  3 / 12 12 5
```

**Why this example?** A repeated roll number. Each registration is its own node.

We will use the first sample for the hand run: one first append, four linked appends, then a walk.

Some observations:

- In a singly linked list the head is easy to reach and the end is not. Without help, reaching the end costs a full walk.
- The end only ever changes by our own appends. So we can **remember** it.

### Brute force

The first idea most people write keeps only the head. To append, walk to the last node and link after it.

```python
last = head
while nxt[last] != 0:
    last = nxt[last]
nxt[last] = node
```

It is correct. But the k-th append walks k nodes, so n appends cost about `n · n / 2` steps. For `n = 10^5` that is `5 · 10^9` steps: many seconds, even in C++. Our tests have such a list, and this idea gets **TLE**.

### Optimal

We keep one more arrow, `tail`, that always points at the last node. Then an append needs no walk:

```text
before:   head -> [31] -> [4] -> null        tail = [4]
step 1:   x = [15],  x.next = null
step 2:   tail.next = x                      [31] -> [4] -> [15] -> null
step 3:   tail = x                           tail = [15]
```

If the list is empty, there is no tail to link from. Then `x` becomes the head, and step 3 still makes it the tail.

```python
def push_back(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(0)
    if head == 0:
        head = node
    else:
        nxt[tail] = node
    tail = node
    return head, tail
```

Let's run the first sample by hand:

```text
31:  node 1, list empty, head = 1, tail = 1     31
4:   node 2, nxt[1] = 2, tail = 2               31 -> 4
15:  node 3, nxt[2] = 3, tail = 3               31 -> 4 -> 15
9:   node 4, nxt[3] = 4, tail = 4               31 -> 4 -> 15 -> 9
26:  node 5, nxt[4] = 5, tail = 5               31 -> 4 -> 15 -> 9 -> 26
walk: 1, 2, 3, 4, 5, then 0: length 5
```

> **Note:** `tail = node` is outside the `if`. It must run on **every** append, the first one included. Most tail bugs come from putting it in only one branch.

A wrong turn worth seeing: setting `tail` only when the list is empty. Then the tail stays on the first node forever. Every new node is linked after the first node and replaces the one linked before it. The list ends as just the first and the last student. **Lesson: after every append, ask "where is the last node now?" The tail must say the same.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the new node's next **null**? Yes, it is the last node.
- Does the first append set **both** head and tail? Yes.
- Does every append move the tail? Yes.
- Are head and tail reset for each event? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the first append sets the head, every later append links after the tail, and the walk counts the nodes.

[[visual:fest-registration-dry-run]]

### What is the time complexity?

Each append is O(1) and the walk is O(n). So the time complexity is O(n) per event, O(10^5) in all. The brute force was O(n^2).

### What is the space complexity?

One node per student: O(n). The tail costs one extra variable.

### Interesting observations

- The tail is **extra information**: we could always find the last node by walking. We store it because it is cheap to keep correct and expensive to find.
- The tail helps only at the end. Removing the last node would still need the node before it, which a singly linked list cannot reach in O(1).
- The output looks like the input, and a program could just copy it. The point here is the list: the same append is what a queue uses, and a later problem in this chapter needs exactly that.

### Common mistakes

- No tail: each append walks the list, O(n^2) in all.
- A tail that never moves: only the first and the last students stay.
- A tail left null after the first append: the second append crashes on `tail.next`.

### Edge cases our tests check

One-student events, many events in a row, repeated roll numbers, the largest roll number, and a single list of `10^5` students.

### Interview follow-ups

- "Keep the length too, without a walk." Add 1 in every append; then the length is O(1) to read.
- "Join two lists in O(1)." Link the first list's tail to the second list's head; the new tail is the second list's tail.

**Reflection: a pointer to the last node turns an O(n) walk into an O(1) link, as long as every change to the list also keeps that pointer true.**
