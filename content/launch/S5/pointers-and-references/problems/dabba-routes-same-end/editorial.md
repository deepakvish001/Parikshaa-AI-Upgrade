## Problem

**Walk from `x` and from `y` along the arrows `nxt` to their last stops (the nodes whose arrow is `0`). Print `YES` if it is the same node, `NO` if not. Compare node numbers, never values.**

```text
Input                Output
3                    YES
6 1 4                NO
30 40 50 30 60 50    YES
2 3 0 5 3 0
4 1 3
7 8 5 8
2 0 4 0
5 2 5
10 20 30 40 50
0 1 0 1 4
```

Test 1: `1 → 2 → 3` and `4 → 5 → 3` both stop at point 3. Test 2: the stops are points 2 and 4; both have area code 8, but they are different points. Test 3: `2 → 1` and `5 → 4 → 1` have different lengths and still meet at point 1.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The key question here is: "what does *same* mean: the same node, or nodes with the same value?"

Let's break the statement into its **key parts**:

- Each point is a **node**; `nxt[i]` is its **arrow**; `0` is **null**.
- A **last stop** is a node whose arrow is null. We must **stop on it**, not walk past it.
- We compare **identities** (point numbers), not values (area codes).
- The two routes can have **different lengths**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int lastNode(int start, const vector<int>& nxt) {
    // follow arrows while the current node has a next node
    // return the node we stopped on
}
```

We don't know every line yet, but we know we need it twice, once for `x` and once for `y`, and then one comparison.

### Questions about the input

- Can `x` equal `y`? **Yes**, then the answer is `YES`.
- Can `x` be a last stop already? **Yes**, then `lastNode(x)` is `x`.
- Can routes loop? **No.**
- Can two different points have the same area code? **Yes**, on purpose.
- How big? **Up to 50000 points over all tests.**

### Questions about the output

- One word per test: **`YES` or `NO`**.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
x = y = 1, one point with nxt = 0   ->  YES
```

**Why this example?** The smallest case. The start is already its own last stop, and both dabbas are the same.

```text
1 -> 2 -> null,  3 -> 4 -> null,  val[2] = val[4] = 8   ->  NO
```

**Why this example?** Two different last stops with equal values. Any solution that compares `val` says `YES` here. This is `==` versus `equals` in Java.

```text
2 -> 1 -> null,  5 -> 4 -> 1 -> null   ->  YES
```

**Why this example?** The routes have 2 and 3 points but join at point 1. Walking both "together" and stopping when the shorter one ends compares 1 with 4.

Some observations:

- Each route has exactly **one** last stop, because each node has one arrow and there is no loop.
- So the two dabbas meet at the end **if and only if** their last stops are the same node.
- We do not need to find where the routes join. Only the ends matter.

### Brute force

The most literal way: build real objects. Make a `Station` object per point with a `next` reference. Walk each route to the object whose `next` is `None`. Then compare the two objects by **identity** (`is` in Python, `==` on references in Java).

```python
def last(s):
    while s.next is not None:
        s = s.next
    return s
print("YES" if last(st[x]) is last(st[y]) else "NO")
```

It is correct and it is our `brute.py`. It also shows why identity is the right question: `is` asks "same object?", not "equal contents?".

### Optimal

In the array pool, a node's identity **is** its index. So the "same object?" question becomes "same index?".

```python
def last_node(start, nxt):
    cur = start
    while nxt[cur] != 0:
        cur = nxt[cur]
    return cur
```

Then `YES` if `last_node(x, nxt) == last_node(y, nxt)`.

Look at the loop condition. In a "visit every node" walk we loop `while cur != 0`. Here we want to **stop on** the last node, so we loop `while nxt[cur] != 0`. This is safe because `cur` is never 0: `start ≥ 1`, and we only move to `nxt[cur]` when it is not 0.

Let's run it by hand on the first sample, from test 1:

```text
test 1: from 1: 1 -> 2 -> 3, nxt[3] = 0, stop at 3
        from 4: 4 -> 5 -> 3, nxt[3] = 0, stop at 3
        3 == 3  ->  YES
test 2: from 1: 1 -> 2, stop at 2      from 3: 3 -> 4, stop at 4
        2 != 4  ->  NO   (val[2] = val[4] = 8 does not matter)
test 3: from 2: 2 -> 1, stop at 1      from 5: 5 -> 4 -> 1, stop at 1
        1 == 1  ->  YES
```

> **Note:** With real nodes, the C++ answer is `lastNode(a) == lastNode(b)` on two `Node*` values: comparing addresses. Comparing `lastNode(a)->val == lastNode(b)->val` is the bug from test 2.

A wrong turn worth seeing: reuse the usual walk, `while (cur != 0) cur = nxt[cur];`. It does not stop on the last node; it steps past it to `0`. Both walks then end at `0`, and `0 == 0` makes every answer `YES`. With pointers it is `nullptr == nullptr`, always true. **Lesson: decide whether your loop must end on the last node or after it, and write the condition for that.**

A second wrong turn: walk both routes one step at a time together and stop when either reaches its end. On test 3 it stops with `x` at 1 and `y` at 4. **Lesson: two chains of different lengths must each be walked to their own end.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop stop **on** the node whose `nxt` is 0? Yes.
- Can `cur` ever be 0 inside the loop? No, so `nxt[cur]` is safe.
- Do we compare indices, not `val`? Yes; `val` is read and never used.
- Does `x == y` give `YES`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each route ends on its own last stop, and the comparison looks at point numbers only.

[[visual:dabba-dry-run]]

### What is the time complexity?

Each route is walked once, at most `n` steps, so a test costs `O(n)`, and the time complexity is `O(sum of n)`.

### What is the space complexity?

`O(n)` for the arrays; each walk needs one variable.

### Interesting observations

- The values are in the input only to tempt you. A correct solution never reads them.
- Many list problems ask "same node?": do two lists intersect, does a pointer come back to the head. The answer is always an identity check.
- If two routes share their last stop, they share every node from the join point to the end, because each node has one arrow.

### Common mistakes

- Comparing values instead of nodes.
- Walking past the last node to null, so every answer is `YES`.
- Walking both routes in lock-step.
- Starting the walk at `nxt[x]`, which is `0` when `x` is already a last stop.

### Edge cases our tests check

`x == y`, starts that are already last stops, different last stops with the same area code, routes of very different lengths that join, one long route through 50000 points, and 10000 tiny tests.

### Interview follow-ups

- "Find the first point where the two routes join." Get both lengths, move the longer one ahead by the difference, then walk both together until they meet.
- "Lists given as real nodes in Java: is `a == b` or `a.equals(b)` right here?" `==`, because we want the same object.

**Reflection: "same" has two meanings in code, the same thing or an equal thing. Pointers and references force you to choose, and the right choice here is the node itself.**
