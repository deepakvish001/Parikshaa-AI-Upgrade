## Problem

**A book of `n` orders is a chain: `h` is the first order and `next[i]` is the order after `i` (`0` = none). Remove the `k`-th order from the end (`1 ≤ k ≤ n`) by changing links, in one walk with `O(1)` extra memory, and print the amounts that are left, or `empty`.**

```text
Input                       Output
2                           300 250 120 45
5 3 2                       60 15
120 45 300 80 250
4 0 5 2 1
3 2 3
60 90 15
3 1 0
```

The first book is `3 5 1 4 2`, with amounts `300 250 120 80 45`. The 2nd from the end is order `4`, amount `80`, and it goes. The second book is `2 1 3`, with amounts `90 60 15`, and `k = 3` is its length, so the **first** order goes.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This problem is the last one plus one rule. Finding the `k`-th from the end needs a gap of `k`. Removing it needs the order **in front of** it, and the order in front of the first order does not exist. A dummy fixes both at once, and the whole problem is about getting the gap and the stop condition right around that dummy.

Let's break the statement into its **key parts**:

- Each book is a **chain of links**: `h` is the first order, `next[i]` is the order after `i`.
- The `k`-th from the end is at place `n - k + 1`. The order in front of it is at place `n - k`.
- `k` is always valid: `1 ≤ k ≤ n`. But `k = n` removes the **first** order, so the book can start somewhere new, or become empty.
- We **relink**: one `next` changes, and every other order keeps its place.
- One walk, no counting first, `O(1)` extra memory.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int removeKthFromEnd(vector<int>& nxt, int head, int k) {
    // dummy in front of the first order
    // gap of k, then walk until lead is on the last order
    // trail is just before the target: skip it; return dummy's next
}
```

We don't know every line yet. But we know what goes in (the links, the first order, `k`) and what comes out (the first order after the removal, or `0`).

### Questions about the input

- Can `k` be bigger than `n`? **No.** The statement promises `1 ≤ k ≤ n`.
- Can `k = n`? **Yes.** Then the first order is cancelled.
- Can a book have one order? **Yes.** Then `k = 1`, and nothing is left.
- Is the book stored as `1, 2, 3, …`? **Not always.** The chain decides the order.
- How big? **Up to `10^4` books, at most `5 · 10^4` orders in total.**

### Questions about the output

- What do we print? The **amounts** left, in order, or the word `empty`.
- Can two outputs be right? **No.** The order to cancel is fixed.

### Choosing what to store

The input gives an **array pool**: order `i` is node `i`, `amount[i]` is its value and `nxt[i]` is its `next`, with `0` as null. We add one spare slot, `n + 1`, as a **dummy** in front of the first order. With real nodes it is one local `Node`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each book by amount, in order, and put brackets on the order that goes.

```text
300 250 120 [80] 45          k = 2
```

**Why this example?** It is the plain case. The order to cancel is in the middle of the book, and the order in front of it, `120`, is the one whose link we change. So the marker we want ends on `120`, which is `k` orders **before** the last order.

```text
[90] 60 15                   k = 3 = n
```

**Why this example?** The first order goes. There is no order in front of it, so without a dummy we would need a special case. With a dummy, "the order in front" is the dummy, and the new first order is `nxt[dummy]`.

```text
10 20 30 [40]                k = 1
```

**Why this example?** The last order goes. The order in front of it becomes the new last order, and its `next` becomes `0`. A gap that is one too small removes nothing here, because there is nothing after the last order to skip.

We will use the first sample for the hand run. It has a cancel in the middle and a cancel of the first order.

Some observations:

- In the last problem, `lead` started on the first order, opened a gap of `k`, and both walked until `lead` was **past** the end. Then `trail` was **on** the `k`-th from the end.
- We need `trail` one place earlier. The change that does it is the stop: stop when `lead` is **on** the last order instead of past it, one round earlier. Starting both on a dummy does **not** move the answer by itself, because the walk then just takes one more round. The dummy is there so that "one place earlier" still exists when the target is the first order.
- With the dummy at place 0: after `k` moves, `lead` is at place `k`. We walk while `lead` has someone after it, so `lead` stops at place `n` after `n - k` rounds. `trail`, which started at place 0, is then at place `n - k`. That is the order in front of the target. Good.

### Brute force

The most direct idea copies the book into a list. Walk from `h`, append each amount, delete index `n - k` (0-based), and print what is left.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
del order[n - k]
print(" ".join(map(str, order)) if order else "empty")
```

For `n = 5, k = 2` the index is `3`, place 4; for `k = n` it is `0`, the first order. It is correct and it is the **checker** for small tests. But it copies the book instead of changing it.

The two-pass relink is also correct: count `n`, then walk `n - k` steps from the dummy, and skip the next order. It uses `O(1)` extra memory, but it walks the book twice. The one-pass gap method is what interviews ask for.

Write the two-pass version once anyway, because it checks the arithmetic. From the dummy at place 0, `n - k` steps reach place `n - k`, the order in front of the target. For `k = n` that is 0 steps: we stay on the dummy and cut the first order. For `k = 1` it is `n - 1` steps: we stop on the second-last order and cut the last one. The one-pass method must land on the same order.

### Optimal

Set `nxt[dummy] = head`, and start both `lead` and `trail` on the dummy.

**Step 1: open the gap.** Move `lead` `k` times. No null check is needed here, because `k ≤ n`: the farthest `lead` can go is place `n`, the last order.

```python
for _ in range(k):
    lead = nxt[lead]
```

**Step 2: walk until `lead` is on the last order.**

```python
while nxt[lead] != 0:
    trail = nxt[trail]
    lead = nxt[lead]
```

The stop test is `nxt[lead] != 0`, not `lead != 0`. We want `lead` to **stand on** the last order, so `trail` stands on the order in front of the target.

**Step 3: skip the target.**

```python
nxt[trail] = nxt[nxt[trail]]
return nxt[dummy]
```

`nxt[trail]` is the target. Its own `next` is the order after it, or `0` if the target was the last order. The return is `nxt[dummy]`, which is the old first order unless the first order was the one removed.

```python
def remove_kth_from_end(nxt, head, k):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    lead = dummy
    trail = dummy
    for _ in range(k):
        lead = nxt[lead]
    while nxt[lead] != 0:
        trail = nxt[trail]
        lead = nxt[lead]
    nxt[trail] = nxt[nxt[trail]]
    return nxt[dummy]
```

Let's run the first sample by hand. Book 1 is `3 5 1 4 2`: `nxt[3] = 5`, `nxt[5] = 1`, `nxt[1] = 4`, `nxt[4] = 2`, `nxt[2] = 0`. The dummy is slot 6, and `k = 2`.

```text
book 1: 3 5 1 4 2, k = 2   (dummy = 6)
phase  move  lead  trail  nxt[lead]
gap    1     3     6      5
gap    2     5     6      1
walk   1     1     3      4
walk   2     4     5      2
walk   3     2     1      0      -> stop: lead is on the last order
cut: nxt[1] = nxt[4] = 2         book: 3 5 1 2 -> 300 250 120 45
```

Book 2 is `2 1 3`, the dummy is slot 4, and `k = 3`.

```text
book 2: 2 1 3, k = 3   (dummy = 4)
phase  move  lead  trail  nxt[lead]
gap    1     2     4      1
gap    2     1     4      3
gap    3     3     4      0      -> no walk: lead is already on the last order
cut: nxt[4] = nxt[2] = 1         book: 1 3 -> 60 15
```

Both match. In book 2 the walk never ran, so `trail` stayed on the dummy, and the cut changed the dummy's link. That is exactly "remove the first order", and no line of code had to know it.

Now the second sample. One order with `k = 1`: `lead` moves from the dummy to order 1, whose `next` is `0`, so there is no walk; the cut sets `nxt[dummy] = nxt[1] = 0`, and we print `empty`. The book `10 20 30 40` with `k = 1`: `lead` goes to order 1, then both walk 3 rounds until `lead` is on order 4 and `trail` is on order 3; the cut sets `nxt[3] = 0`. The last book `2 1` with `k = 1`: `trail` ends on order 2, and the cut sets `nxt[2] = nxt[1] = 0`, leaving `8`.

> **Note:** Compare the two problems side by side. **Find** the `k`-th from the end: start on the first order, stop when `lead` is past the end, and `trail` is on it. **Remove** it: start on a dummy, stop when `lead` is on the last order, and `trail` is in front of it. The earlier stop puts `trail` one place in front of the target; the dummy makes sure that place exists even for the first order.

Why is this always right? Keep this true during step 2: **"`lead` is exactly `k` places ahead of `trail`, counting the dummy as place 0."** It is true after step 1 and each round keeps it. Step 2 ends with `lead` at place `n`, so `trail` is at place `n - k`, and `nxt[trail]` is at place `n - k + 1`, the `k`-th from the end. One link change removes exactly that order.

Now three wrong turns worth seeing.

**Wrong turn 1: a gap of `k - 1`.**

```python
for _ in range(k - 1):
    lead = nxt[lead]
```

It is tempting to think "the `k` orders include `trail` itself". With a gap of `k - 1`, `trail` stops **on** the target, and the cut removes the order after it. On book 1 it removes `45` instead of `80`. For `k = 1`, `trail` stops on the last order, and the cut "removes" the nothing after it: the book does not change. **Lesson: work out the gap with a tiny case. For `k = 1` the target is the last order, and `trail` must end on the order before it.**

**Wrong turn 2: no dummy.**

```java
Node lead = head, trail = head;
for (int i = 0; i < k; i++) lead = lead.next;
while (lead.next != null) { ... }
```

Starting at the first order with a gap of `k` and stopping on the last order also puts `trail` in front of the target, for `k < n`. But when `k = n`, the gap puts `lead` past the end, `lead` is `null`, and `lead.next` throws a `NullPointerException`. That is the "cancel the first order" case, and it is in the first sample. **Lesson: if the head can be the node removed, start from a dummy.**

**Wrong turn 3: returning the old head.**

```cpp
nxt[trail] = nxt[nxt[trail]];
return head;
```

Everything is right except the last line. When `k = n` the dummy's link was changed, not the old first order's. The old first order still points to the second, so printing from `head` prints the **whole** book. And a book of one order prints that order instead of `empty`. **Lesson: when you use a dummy, the answer is always `dummy.next`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the arrays `n + 2` long, with the dummy in slot `n + 1`? Yes.
- Is `nxt[dummy] = head` set before anything moves? Yes.
- Do `lead` and `trail` both start on the dummy? Yes.
- Does step 2 stop when `nxt[lead]` is `0`? Yes.
- Is the cut `nxt[trail] = nxt[nxt[trail]]`, and is the return `nxt[dummy]`? Yes.
- Is `empty` printed for an answer of `0`? Yes.

[[code-tabs]]

The C version gets `n` to find the dummy slot. The other versions use the length of the array, which is `n + 2`, so the dummy is the last slot.

## Testing / Reflection

Let's watch the code on the first sample: the first frames open the gap from the dummy, the next ones walk both markers, and the last frame of each book shows the cut.

[[visual:cancel-order-dry-run]]

### What is the time complexity?

Step 1 makes `k` moves and step 2 makes `n - k` rounds, so `lead` walks the book exactly once, `n` moves, and `trail` walks `n - k` moves. The cut is one step. So the time complexity is `O(n)` per book and `O(sum of n)`, at most `5 · 10^4`, for the whole input.

### What is the space complexity?

Apart from the input arrays we use one dummy slot and two markers. That is `O(1)` extra space.

### Interesting observations

- No null check is needed in step 1 here, because `k ≤ n` is promised. If it were not, the check from the last problem (`if lead == 0`) would come back, and `k > n` would mean "nothing to cancel".
- The dummy is the same trick as in the middle-deletion problem: when a two-pointer method must stop **in front of** a node that may be the head, start the slow pointer on a dummy.
- The cut works for every target: the first order (the dummy's link changes), the last order (the new last order gets `0`), and anything in between.
- The removed order still has its old `next` in the pool. Nobody reads it, so it does no harm; with real C++ nodes made with `new`, you would `delete` it after the cut.
- The two markers never need to know `n`. If the orders arrived one by one on a phone line and could be read only once, counting first would be impossible, but the gap would still work.
- Interviewers ask for one pass, but the two-pass method has the same `O(n)` time. The real lesson is keeping a fixed gap and choosing the stop condition, which shows up again when you look for the start of a cycle.

### Common mistakes

- A gap of `k - 1` or `k + 1`, removing a neighbour of the target.
- Stopping when `lead` is `0` (past the end) instead of on the last order, which puts `trail` on the target.
- No dummy, so `k = n` crashes or needs a special case.
- Returning `head` instead of `nxt[dummy]`.
- Forgetting `nxt[dummy] = head` before the gap, so the first move of `lead` goes to `0`.
- Printing an empty line instead of `empty`.

### Testing against the brute force

The list brute force is the partner for a stress test. For each random book, try every `k` from 1 to `n`. `k = 1` catches the `k - 1` gap, `k = n` catches the missing dummy and the old-head return, and the middle values catch a gap that is off by one the other way. Our `anti` tests have `10^4` short books with `k = n`, `10^4` with `k = 1`, and `5000` with `k` inside.

Before any stress test, try the smallest book that can show every case: three orders and `k = 1, 2, 3`. By hand that is three short runs, and the expected books are easy to write down: drop the last, drop the middle, drop the first. A wrong gap or a missing dummy fails one of the three.

### Edge cases our tests check

One order (`empty`), three one-order books in a row, two orders with `k = 1` and `k = 2`, `k = n`, `k = 1` and `k = n - 1` on the same shuffled book, a book stored in reverse, repeated amounts, the smallest and largest amounts, and single books of `5 · 10^4` orders with `k = n` and `k = 1`.

### Interview follow-ups

- "What if `k` can be larger than `n`?" Check `lead` while opening the gap and return the book unchanged when it runs out.
- "Remove the `k`-th from the end and return its value." Read `nxt[trail]` before the cut and return its amount with the new head.
- "Rotate the list right by `k`." The same gap finds the new last node: cut after it and join the old tail to the old head.

**Reflection: to remove the `k`-th node from the end in one pass, start both pointers on a dummy, open a gap of `k`, stop when the lead is on the last node, skip the node after the trail, and return `dummy.next`.**
