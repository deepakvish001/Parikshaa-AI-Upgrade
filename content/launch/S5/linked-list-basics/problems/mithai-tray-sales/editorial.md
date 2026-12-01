## Problem

**A row of boxes is a linked list. Each sale removes the box at position `p` of the current row. Use a dummy node to delete by position, and print the boxes left, or `EMPTY`.**

```text
Input              Output
1                  70 20
5 3
40 10 70 20 50
2 1 3
```

Position 2 removes 10. Position 1 then removes 40, the new first box. Position 3 then removes 50, now the last box.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask "do the positions count the boxes left now, or the boxes at the start?" The answer, **now**, changes every sale after the first.

Let's break the statement into its **key parts**:

- The row is a **singly linked list**; the head is the leftmost box.
- A sale names a **position**, not a code. Positions count from **1**.
- The positions count the boxes **left at that moment**.
- Position 1 removes the **head**. This is important: the head can change.
- If nothing is left we print **`EMPTY`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int deleteAt(vector<int>& nxt, int head, int p) {
    // find the node just before position p
    // unlink the node after it
    // return the head after the removal
}
```

We don't know every line yet. But we know it changes links in `nxt` and returns the head, which may be a new one.

### Questions about the input

- Can `p` be 1? **Yes.**
- Can `p` be the last position? **Yes.**
- Can `p` be past the end? **No**, the statement promises it.
- Can every box be sold? **Yes**, when `q = n`.

### Questions about the output

- Do we print codes or positions? **Codes.**
- What if the tray is empty? **`EMPTY`.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
3 4, sell 2      ->  3
```

**Why this example?** Selling the last box. The node before it must get `next = null`.

```text
3 4, sell 1      ->  4
```

**Why this example?** Selling the first box. There is no box before it, so the head itself moves.

```text
7, sell 1        ->  EMPTY
```

**Why this example?** The only box goes. The head becomes null and we must print the word.

We will use the first sample for the hand run: it sells from the middle, the front and the end.

Some observations:

- To unlink a node we change the `next` of the node **before** it. A node cannot unlink itself.
- The node before position `p` is at position `p - 1`, which is `p - 2` steps from the head.
- Position 1 has no node before it. That one case is what the dummy fixes.

### Brute force

The simplest idea keeps the codes in an array and deletes index `p - 1`:

```python
del a[p - 1]
```

It is correct. Each delete shifts the boxes on the right, O(n), and with `n ≤ 2000` that is fast. We use it as a **checker**. But it is the array way, and this chapter is about the list way.

### Optimal

Put a **dummy** node in front of the head: `nxt[dummy] = head`. Now every real node has a node before it, and the node before position `p` is exactly `p - 1` steps from the dummy.

```python
def delete_at(nxt, head, p):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    for _ in range(p - 1):
        prev = nxt[prev]
    gone = nxt[prev]
    nxt[prev] = nxt[gone]
    return nxt[dummy]
```

For `p = 1` the loop does not run, `prev` is the dummy, and `nxt[dummy]` becomes the second node: the new head. No special case.

Let's run the first sample by hand. Nodes 1 to 5 hold `40 10 70 20 50`:

```text
start:   D -> 1 -> 2 -> 3 -> 4 -> 5          40 10 70 20 50
p = 2:   1 step, prev = 1, gone = 2          40 70 20 50
p = 1:   0 steps, prev = D, gone = 1         70 20 50     (head is now 3)
p = 3:   2 steps, prev = 4, gone = 5         70 20        (nxt[4] = 0)
```

> **Note:** Count steps from the dummy, not from the head. From the dummy, `p - 1` steps reach position `p - 1`. Writing the loop as `for _ in range(p)` lands **on** position `p`, one node too far.

A wrong turn worth seeing: no dummy, `prev = head`, and `p - 2` steps. It works for every `p ≥ 2`. For `p = 1` the loop runs zero times and the code still removes the node after the head. The first box can never be sold. **Lesson: when the head can be deleted, put a dummy in front, or handle position 1 first.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `prev` start at the **dummy**? Yes.
- Does the walk take **`p - 1`** steps? Yes.
- Is the head read back from `nxt[dummy]` after each sale? Yes.
- Is **`EMPTY`** printed when the head is 0? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: `prev` walks from the dummy to the node before each position, then one link skips the sold box.

[[visual:mithai-tray-dry-run]]

### What is the time complexity?

A sale at position `p` walks `p - 1` steps, O(n). All sales: O(n · q). The time complexity is at most about `2000 · 2000 / 2 = 2 · 10^6` steps for our limits.

### What is the space complexity?

The nodes take O(n). The dummy is one extra slot: O(1) extra.

### Interesting observations

- The dummy is never printed and never sold. It only gives position 1 a "node before".
- The unlink itself is O(1). The walk is the cost. An array has the opposite cost: finding index `p - 1` is O(1), the shift is O(n).
- The sold node is still in the pool after the unlink; it is just no longer reachable from the head. With real nodes in C++ you would `delete` it at this point, or the memory leaks.
- The same position sold twice removes two different boxes, because the row closes up after every sale.

### Common mistakes

- Walking `p` steps instead of `p - 1`: the wrong box goes.
- No dummy and no special case: position 1 is never removed.
- Printing an empty line instead of `EMPTY`.

### Edge cases our tests check

Always position 1, always the last position, every box sold, one box left, the same position twice, and equal codes.

### Interview follow-ups

- "Delete the k-th node from the end." Find the length first, then it is position `length - k + 1`.
- "Make deletes at the front O(1) without a dummy." Check `p == 1` first and return `nxt[head]`.

**Reflection: a dummy node gives the head a node before it, so deleting at position 1 is the same two lines as deleting anywhere else.**
