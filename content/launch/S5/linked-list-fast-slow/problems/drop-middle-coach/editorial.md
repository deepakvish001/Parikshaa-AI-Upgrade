## Problem

**A rake of `n` coaches is a chain: `h` is next to the engine and `next[i]` is the coach behind `i` (`0` = none). Remove the middle coach, the first middle when `n` is even, by changing links, in one walk and with `O(1)` extra memory. Print the codes that are left, or `empty`.**

```text
Input                       Output
2                           42 63 25 8
5 2                         10 50 30 70 90
17 42 8 63 25
5 4 0 1 3
6 5
30 90 50 70 10 60
4 0 6 2 3 1
```

The first rake is `2 4 1 5 3`, with codes `42 63 17 25 8`. The middle is place 3, coach `1` with code `17`, and it goes. The second rake is `5 3 6 1 4 2`, with codes `10 50 60 30 70 90`. Its two middles are places 3 and 4, and the first one, coach `6` with code `60`, goes.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** This problem joins two ideas from the chapter: the two speeds that find a middle, and the rule from the last chapter that to delete a node you must stand on the node **before** it. The trick is to make the slow marker stop one place early, and the loop condition plus the starting places decide exactly where it stops.

Let's break the statement into its **key parts**:

- Each rake is a **chain of links**: `h` is next to the engine, `next[i]` is the coach behind `i`.
- A **place** is counted from the engine, starting at 1. The coach number is only a label.
- The coach to remove is at place `(n + 1) / 2` with integer division: the only middle for odd `n`, the **first** middle for even `n`.
- We **relink**: the coach in front of the middle now points to the coach behind it.
- The first coach can be the one removed (when `n` is 1 or 2), so the answer can start somewhere new, or be empty.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int deleteMiddle(vector<int>& nxt, int head) {
    // find the coach just before the middle
    // link it past the middle
    // return the (maybe new) first coach, or 0
}
```

We don't know every line yet. But we know what goes in (the links and the first coach) and what comes out (the first coach after the removal). The new order lives inside `nxt`.

### Questions about the input

- Can a rake have one coach? **Yes.** It is its own middle, and nothing is left.
- Can a rake have two coaches? **Yes.** The middles are places 1 and 2; place 1 goes, so the first coach changes.
- Is the rake stored as `1, 2, 3, …`? **Not always.** The chain decides the order.
- Can codes repeat? **Yes.** We remove a coach, not a code.
- How big? **Up to `10^4` rakes, with at most `5 · 10^4` coaches in total.**

### Questions about the output

- What do we print? The **codes** that are left, in order, one line per rake, or the word `empty`.
- Can two outputs be right? **No.** The place to remove is fixed.

### Choosing what to store

The input gives an **array pool**: coach `i` is node `i`, `code[i]` is its value and `nxt[i]` is its `next`, with `0` as null. We add one spare slot, `n + 1`, as a **dummy** coach in front of the first one. With real nodes the dummy is one local `Node` whose value does not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each rake by code, in order, and put brackets on the coach that goes.

```text
42 63 [17] 25 8          ->  42 63 25 8
```

**Why this example?** It is the plain odd case: one middle, two coaches on each side. To remove `17` we must change the link of `63`, the coach **before** it. So the marker we need stops on `63`, not on `17`.

```text
10 50 [60] 30 70 90      ->  10 50 30 70 90
```

**Why this example?** The length is even. The middles are `60` and `30`, and the yard wants the first, `60`. So here the marker must stop on `50`, which is place 2. A method tuned for the second middle would stop on `60` and remove `30` instead.

```text
[5] 6                    ->  6
```

**Why this example?** With two coaches the first middle is the **first coach**. There is no coach in front of it to relink. This is the case that breaks code without a dummy, and the case where the function must return a new first coach.

We will use the first sample for the hand run. It has one odd and one even rake, and the coach numbers are shuffled.

Some observations:

- The coach before the middle is at place `(n + 1) / 2 - 1`, which equals `(n - 1) / 2`. For `n = 1` and `n = 2` that is place 0, which does not exist; the dummy gives it a home.
- So we want a slow marker that ends at place `(n - 1) / 2`, counting the dummy as place 0.
- In the last problem, slow and fast both started at place 1 and slow ended at `n / 2 + 1`. We need to end lower. Two knobs move the answer: where slow starts, and which loop condition we use.

### Brute force

The most direct idea copies the rake into a list. Walk from `h`, append each code, delete index `(n - 1) / 2` (0-based), and print what is left.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
del order[(len(order) - 1) // 2]
print(" ".join(map(str, order)) if order else "empty")
```

Check the index: for `n = 5`, index `2` is place 3; for `n = 6`, index `2` is place 3; for `n = 2`, index `0` is place 1. All correct.

It is `O(n)` and it is the **checker** for small tests. But it copies the rake, and the task is to change the rake itself. A two-pass relink also works: count `n`, then walk to place `(n - 1) / 2` from a dummy and relink. That is correct and `O(1)` extra, but it walks the rake twice. The one-pass method uses the two speeds.

### Optimal

Put a dummy at slot `n + 1` and set `nxt[dummy] = head`. Start `slow` on the dummy, at place 0, and `fast` on the first coach, at place 1. Each round, `slow` moves one coach and `fast` moves two. We use the **first-middle** loop:

```python
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

Here `fast` is never `0`: it starts on a real coach, and it only jumps when the coach two places ahead exists. So the two checks are `fast.next` and then `fast.next.next`, in that order.

**Where does slow stop?** After `r` rounds, `slow` is at place `r` and `fast` at place `1 + 2r`. The loop goes on while places `2 + 2r` and `3 + 2r` exist, that is, while `3 + 2r ≤ n`. It stops at the first `r` with `3 + 2r > n`, which is `r = (n - 1) / 2`. That is exactly the place just before the middle. Let's list it:

```text
n   slow stops at place   coach removed (place)
1   0 (dummy)             1
2   0 (dummy)             1
3   1                     2
4   1                     2
5   2                     3
6   2                     3
```

Compare the table with the brute-force index `(n - 1) / 2`: the slow column is that index exactly, because the dummy shifts every place down by one. A table like this, for `n` from 1 to 6, is the fastest way to check any fast-slow loop. It takes two minutes on paper and catches nearly every off-by-one before you run anything.

After the loop, two lines finish the job:

```python
mid = nxt[slow]
nxt[slow] = nxt[mid]
return nxt[dummy]
```

`mid` is the coach that goes. `slow` now points past it. And `nxt[dummy]` is the first coach of the new rake: the old first coach, or the second one if the first was removed, or `0` if nothing is left.

```python
def delete_middle(nxt, head):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    slow = dummy
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    mid = nxt[slow]
    nxt[slow] = nxt[mid]
    return nxt[dummy]
```

Let's run the first sample by hand. Rake 1 is `2 4 1 5 3`: `nxt[2] = 4`, `nxt[4] = 1`, `nxt[1] = 5`, `nxt[5] = 3`, `nxt[3] = 0`. The dummy is slot 6.

```text
rake 1: 2 4 1 5 3     (dummy = 6)
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  6     2     4          1               yes
1      2     1     5          3               yes
2      4     3     0          -               no
mid = nxt[4] = 1 (code 17);  nxt[4] = nxt[1] = 5
rake: 2 4 5 3  -> 42 63 25 8
```

Rake 2 is `5 3 6 1 4 2`, and the dummy is slot 7.

```text
rake 2: 5 3 6 1 4 2   (dummy = 7)
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  7     5     3          6               yes
1      5     6     1          4               yes
2      3     4     2          0               no
mid = nxt[3] = 6 (code 60);  nxt[3] = nxt[6] = 1
rake: 5 3 1 4 2  -> 10 50 30 70 90
```

Both match. Notice that in rake 2 the loop stopped because the coach **two** places ahead of `fast` was missing, even though the one right behind it existed. That one extra test is what keeps `slow` on the first middle's front.

Now the second sample. One coach: the dummy is slot 2, `slow = 2`, `fast = 1`, and `nxt[1] = 0`, so the loop does not run. `mid = nxt[2] = 1`, then `nxt[2] = nxt[1] = 0`, and we return `0`: print `empty`. Two coaches `1 → 2`: `nxt[1] = 2` but `nxt[2] = 0`, so again no round. `mid = 1`, `nxt[dummy] = 2`, and the rake is just coach 2 with code `6`. The dummy made both cases ordinary.

> **Note:** "Start `slow` one place behind" is the general way to get the node **before** a target found by two pointers. You will use it again in the next problem but one, to remove the k-th coach from the end: open the gap from a dummy, and the trailing marker stops in front of the target.

Why is this always right? Keep this true at the top of every round: **"`slow` is at place `r` and `fast` at place `1 + 2r`, counting the dummy as place 0."** It starts true with `r = 0`, and each round adds 1 and 2. We showed the loop ends at `r = (n - 1) / 2`, so `nxt[slow]` is the coach at place `(n + 1) / 2`, the one to remove. Changing one link removes exactly that coach and keeps every other coach in order.

Now three wrong turns worth seeing.

**Wrong turn 1: the second-middle loop.**

```python
while fast != 0 and nxt[fast] != 0:
    prev = slow
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
nxt[prev] = nxt[slow]
```

This is the loop from the last problem, with a `prev` that trails `slow`. It removes the **second** middle. On rake 2 it removes code `30`, and on two coaches it removes the last coach and prints `5`. On odd rakes it is right, so a test of odd lengths will not catch it. **Lesson: copy a middle-finding loop only after you check which middle it gives on `n = 2` and `n = 4`.**

**Wrong turn 2: no dummy.**

```java
Node prev = null, slow = head, fast = head;
...
prev.next = slow.next;
```

For `n ≥ 3` this works: `prev` trails `slow`. For `n = 1` or `n = 2` the loop never runs, `prev` is still `null`, and `prev.next` throws a `NullPointerException`. **Lesson: when the head itself can be deleted, put a dummy in front of it; then "the node before" always exists.**

**Wrong turn 3: skipping the first check.**

```cpp
while (fast->nextNode->nextNode != nullptr) { ... }
```

This tests the coach two places ahead without first checking the coach one place ahead. When `fast` stands on the last coach (at the start for `n = 1`, or at the end of any odd rake), `fast->nextNode` is `nullptr`, and reading through it is undefined behaviour. In practice the program crashes. **Lesson: every `.next` you read must be on something you already know exists. Check from near to far.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the arrays `n + 2` long (slot 0 for null, slot `n + 1` for the dummy)? Yes.
- Is `nxt[dummy]` set to `head` before the walk? Yes.
- Does `slow` start on the dummy and `fast` on `head`? Yes.
- Is the loop the first-middle one, with the near check first? Yes.
- Do we return `nxt[dummy]`, not `head`? Yes.
- Do we print `empty` when the answer is `0`? Yes.

[[code-tabs]]

The C version gets `n` as a parameter to find the dummy slot. The JavaScript version uses `Int32Array`, which starts filled with zeros, so the dummy slot is clean before we set it.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one round, and the last frame of each rake shows the link that skips the middle.

[[visual:middle-coach-dry-run]]

### What is the time complexity?

Each round moves `fast` two coaches, so there are at most about `n / 2` rounds, each with constant work, plus two steps for the removal. So the time complexity is `O(n)` per rake and `O(sum of n)`, at most `5 · 10^4`, for the whole input. Printing is one more walk of the rake.

### What is the space complexity?

Apart from the input arrays we use one dummy slot and three variables: `slow`, `fast` and `mid`. That is `O(1)` extra space.

### Interesting observations

- Compared with the last problem, two things changed: `slow` starts one place earlier (on the dummy), and the loop is the first-middle one. Each change moves the stopping place down. Together they move it from `n / 2 + 1` to `(n - 1) / 2`.
- Another pair also works: start both on the dummy and use the first-middle loop. Then `slow` ends at place `n / 2`, which is the node before the **second** middle. Try it on `n = 4`: it removes place 3. Small changes in the start or the condition move the answer by one.
- In the array pool, the removed coach still has its old `nxt`. Nothing reads it again, so it does no harm. With real nodes in C++ you would `delete` it if it was allocated with `new`; in our C++ reference the pool is a `vector`, so there is nothing to free.
- The loop never needs `n`. If the rake came from a stream that you could read only once, the count-first method would not even be possible, but this one would still work.
- Because the dummy's `next` is updated by the same line that relinks any coach, the "remove the first coach" case is not special anywhere in the code.

### Common mistakes

- Using the second-middle loop, so even rakes lose the wrong coach.
- Stopping `slow` on the middle itself and then having no way to reach the coach before it.
- No dummy, so `n = 1` and `n = 2` crash or need special code.
- Returning `head` instead of `nxt[dummy]`; when the first coach is removed, the old `head` still prints.
- Checking `fast.next.next` before `fast.next`.
- Forgetting `nxt[dummy] = head` before the walk, so the dummy points to `0` and the first round moves `slow` onto null.
- Printing nothing, instead of `empty`, for a rake that became empty.

### Testing against the brute force

The list brute force with `del order[(n - 1) // 2]` is the partner for a stress test. Generate many short rakes with lengths 1 to 8 and shuffled numbers. The second-middle bug needs an even length, the no-dummy bug needs `n ≤ 2`, and the skipped check needs an odd length. Our `anti` tests include `10^4` rakes of 1 or 2 coaches, and many short even rakes.

### Edge cases our tests check

One coach (the output is `empty`), several one-coach rakes in a row, two coaches (the first coach goes), three coaches stored in reverse, rakes of length 1 to 6 in one input, rakes stored in order and in reverse, repeated codes, the smallest and largest codes, and single rakes of `49999` and `5 · 10^4` coaches.

### Interview follow-ups

- "Delete the second middle instead." Start `slow` on the dummy and `fast` on the dummy too, and use `fast.next != null && fast.next.next != null`; or keep a `prev` behind the usual second-middle loop.
- "Return the removed node, not the list." Keep `mid` and set `mid.next = null` before you return it, so it does not drag the rest of the list along.
- "What if the rake can be empty?" Then `head` is `0` and `fast` starts on null. Check for an empty list first and return it as it is.
- "Delete the middle of a doubly linked list." You can stop **on** the middle, because the middle knows its own `prev`; but you must fix two links on each side.

**Reflection: to delete a node that two pointers find, make the slow pointer stop one place early, from a dummy, and check which middle the loop gives on the smallest even case before you trust it.**
